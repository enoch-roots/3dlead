import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getGoHighLevelClient, getContactCustomFieldValue } from '@/lib/gohighlevel';
import { getGhlFieldId } from '@/lib/ghl-bootstrap';
import { 
  LIFECYCLE_STAGES, 
  type LifecycleStage,
  GHL_FIELD_KEYS,
} from '@/lib/ghl-schema';

interface BackfillResult {
  contactId: string;
  email: string | null;
  previousStage: string | null;
  newStage: LifecycleStage;
  reason: string;
  updated: boolean;
  error?: string;
}

/**
 * POST /api/admin/lifecycle/backfill
 * 
 * Smart backfill of lifecycle stages for GHL contacts.
 * Reads contacts from GHL, infers stages based on local booking data, updates GHL.
 * 
 * Body:
 * - mode: 'preview' | 'execute' (preview shows what would happen without making changes)
 * - onlyUnset: boolean (only update contacts without a lifecycle stage)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const mode = body.mode || 'preview';
    const onlyUnset = body.onlyUnset !== false;

    console.log(`[Backfill] Starting in ${mode} mode, onlyUnset=${onlyUnset}`);

    const ghlClient = getGoHighLevelClient();
    
    // Get GHL field IDs
    const lifecycleFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage);
    const lifecycleUpdatedAtFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage_updated_at);

    console.log(`[Backfill] lifecycle_stage field ID: ${lifecycleFieldId}`);
    console.log(`[Backfill] lifecycle_stage_updated_at field ID: ${lifecycleUpdatedAtFieldId}`);

    if (!lifecycleFieldId) {
      return NextResponse.json({
        success: false,
        message: 'Lifecycle stage field not set up in GHL. Run schema bootstrap first.',
      }, { status: 400 });
    }

    // Fetch all contacts from GHL (up to 1000)
    let allGhlContacts: Array<{
      id: string;
      email?: string;
      phone?: string;
      firstName?: string;
      lastName?: string;
      customField?: Record<string, unknown>;
      tags?: string[];
    }> = [];
    
    let offset = 0;
    const batchSize = 100;
    const maxContacts = 1000;
    let hasMore = true;

    while (hasMore && allGhlContacts.length < maxContacts) {
      const { contacts, total } = await ghlClient.listContacts({
        limit: batchSize,
        offset,
      });
      
      allGhlContacts = allGhlContacts.concat(contacts);
      offset += contacts.length;
      hasMore = offset < total && contacts.length === batchSize;
    }

    console.log(`[Backfill] Fetched ${allGhlContacts.length} contacts from GHL`);

    // Filter to only unset if requested
    let contactsToProcess = allGhlContacts;
    if (onlyUnset) {
      contactsToProcess = allGhlContacts.filter((c) => {
        const currentStage = getContactCustomFieldValue(c as Parameters<typeof getContactCustomFieldValue>[0], lifecycleFieldId);
        return !currentStage || !LIFECYCLE_STAGES.includes(currentStage as LifecycleStage);
      });
    }

    console.log(`[Backfill] Processing ${contactsToProcess.length} contacts`);

    // Get all local contacts with their booking data for inference
    const localContacts = await prisma.contact.findMany({
      where: {
        ghlContactId: { in: contactsToProcess.map((c) => c.id) },
      },
      include: {
        bookings: {
          include: {
            outcomes: true,
          },
        },
      },
    });

    // Create a map for quick lookup
    const localContactMap = new Map(
      localContacts.map((c) => [c.ghlContactId, c])
    );

    const results: BackfillResult[] = [];
    let updated = 0;
    let skipped = 0;
    let errors = 0;

    for (const ghlContact of contactsToProcess) {
      try {
        const currentStage = getContactCustomFieldValue(ghlContact as Parameters<typeof getContactCustomFieldValue>[0], lifecycleFieldId);
        const localContact = localContactMap.get(ghlContact.id);

        // Infer the appropriate lifecycle stage
        const { stage, reason } = inferLifecycleStage({
          email: ghlContact.email || null,
          phone: ghlContact.phone || null,
          tags: ghlContact.tags || [],
          localBookings: localContact?.bookings || [],
        });

        // Skip if already at this stage
        if (currentStage === stage) {
          skipped++;
          continue;
        }

        const result: BackfillResult = {
          contactId: ghlContact.id,
          email: ghlContact.email || null,
          previousStage: currentStage || null,
          newStage: stage,
          reason,
          updated: false,
        };

        if (mode === 'execute') {
          const now = new Date();
          
          // Update GHL custom field
          const updateFields: Record<string, string> = {
            [lifecycleFieldId]: stage,
          };

          if (lifecycleUpdatedAtFieldId) {
            updateFields[lifecycleUpdatedAtFieldId] = now.toISOString();
          }

          console.log(`[Backfill] Setting custom fields for ${ghlContact.id}:`, updateFields);
          
          try {
            await ghlClient.setCustomFields(ghlContact.id, updateFields);
            console.log(`[Backfill] Successfully updated ${ghlContact.email} -> ${stage}`);
            result.updated = true;
            updated++;
          } catch (updateError) {
            console.error(`[Backfill] Failed to update ${ghlContact.id}:`, updateError);
            result.error = updateError instanceof Error ? updateError.message : 'Update failed';
            errors++;
          }
        }

        results.push(result);
      } catch (err) {
        errors++;
        console.error(`[Backfill] Error processing contact ${ghlContact.id}:`, err);
        results.push({
          contactId: ghlContact.id,
          email: ghlContact.email || null,
          previousStage: null,
          newStage: 'lead',
          reason: 'Error during processing',
          updated: false,
          error: err instanceof Error ? err.message : 'Unknown error',
        });
      }
    }

    // Generate summary by stage
    const stageSummary: Record<string, number> = {};
    for (const stage of LIFECYCLE_STAGES) {
      stageSummary[stage] = 0;
    }
    for (const result of results) {
      stageSummary[result.newStage] = (stageSummary[result.newStage] || 0) + 1;
    }

    console.log(`[Backfill] Complete: ${updated} updated, ${skipped} skipped, ${errors} errors`);

    return NextResponse.json({
      success: true,
      data: {
        mode,
        totalGhlContacts: allGhlContacts.length,
        totalProcessed: contactsToProcess.length,
        updated: mode === 'execute' ? updated : results.length,
        skipped,
        errors,
        stageSummary,
        results: results.slice(0, 100),
        hasMore: results.length > 100,
      },
    });
  } catch (error) {
    console.error('[API] POST /api/admin/lifecycle/backfill error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

/**
 * Infer the lifecycle stage based on available data
 */
function inferLifecycleStage(data: {
  email: string | null;
  phone: string | null;
  tags: string[];
  localBookings: Array<{
    status: string;
    outcomes: Array<{
      followups: string[];
    }>;
  }>;
}): { stage: LifecycleStage; reason: string } {
  const { tags, localBookings } = data;

  // Check GHL tags for hints
  if (tags.some((t) => t.toLowerCase().includes('backer') || t.toLowerCase().includes('kickstarter'))) {
    return { stage: 'kickstarter_backer', reason: 'Has backer tag' };
  }

  if (tags.some((t) => t.toLowerCase().includes('vip'))) {
    return { stage: 'vip', reason: 'Has VIP tag' };
  }

  // Check local booking data if available
  if (localBookings.length > 0) {
    // Check for outcomes with active followups
    for (const booking of localBookings) {
      for (const outcome of booking.outcomes || []) {
        if (outcome.followups && outcome.followups.length > 0) {
          return { 
            stage: 'post_demo_followup', 
            reason: `Has ${outcome.followups.length} active followup(s)` 
          };
        }
      }
    }

    // Check for attended bookings
    const attendedBooking = localBookings.find((b) => b.status === 'attended');
    if (attendedBooking) {
      return { stage: 'attended_demo', reason: 'Has attended a demo' };
    }

    // Check for confirmed/requested bookings
    const pendingBooking = localBookings.find((b) => 
      b.status === 'confirmed' || b.status === 'requested'
    );
    if (pendingBooking) {
      return { stage: 'booked_demo', reason: `Has ${pendingBooking.status} booking` };
    }
  }

  // Default: anyone in GHL is at least a lead
  return { stage: 'lead', reason: 'In GHL (default)' };
}
