import { NextRequest, NextResponse } from 'next/server';
import { getGoHighLevelClient, getContactCustomFieldValue } from '@/lib/gohighlevel';
import { getGhlFieldId } from '@/lib/ghl-bootstrap';
import { LIFECYCLE_STAGES, GHL_FIELD_KEYS, type LifecycleStage } from '@/lib/ghl-schema';

/**
 * GET /api/admin/lifecycle
 * 
 * Fetches contacts directly from GHL with their lifecycle stage.
 * 
 * Query params:
 * - stage: filter by lifecycle stage (from GHL custom field)
 * - search: search by email or name
 * - limit: number of results (default 50)
 * - offset: pagination offset
 * - view: 'stats' for summary only
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const stage = searchParams.get('stage') as LifecycleStage | 'unset' | null;
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit') || '50', 10);
    const offset = parseInt(searchParams.get('offset') || '0', 10);
    const view = searchParams.get('view');

    const ghlClient = getGoHighLevelClient();
    
    // Get the lifecycle_stage field ID to read custom field values
    const lifecycleFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage);

    // If requesting stats view, calculate stage counts
    if (view === 'stats') {
      const stats = await getLifecycleStatsFromGhl(ghlClient, lifecycleFieldId);
      return NextResponse.json({ success: true, data: stats });
    }

    // Fetch contacts from GHL
    let ghlContacts: Awaited<ReturnType<typeof ghlClient.listContacts>>['contacts'] = [];
    let total = 0;
    
    try {
      const result = await ghlClient.listContacts({
        limit: Math.min(limit, 100), // GHL max is usually 100
        offset,
        query: search || undefined,
      });
      ghlContacts = result.contacts;
      total = result.total;
      console.log(`[Lifecycle] Fetched ${ghlContacts.length} contacts from GHL (total: ${total})`);
    } catch (ghlError) {
      console.error('[Lifecycle] GHL listContacts error:', ghlError);
      return NextResponse.json({
        success: false,
        message: `Failed to fetch contacts from GHL: ${ghlError instanceof Error ? ghlError.message : 'Unknown error'}`,
      }, { status: 500 });
    }

    // Map contacts with lifecycle stage from custom field
    const contacts = ghlContacts.map((contact) => {
      const lifecycleStage = lifecycleFieldId 
        ? getContactCustomFieldValue(contact, lifecycleFieldId)
        : undefined;
      
      return {
        id: contact.id,
        email: contact.email || null,
        phone: contact.phone || null,
        firstName: contact.firstName || null,
        lastName: contact.lastName || null,
        lifecycleStage: lifecycleStage || null,
        tags: contact.tags || [],
        // Source is GHL
        source: 'ghl' as const,
      };
    });

    // Filter by stage if specified (client-side since GHL doesn't filter by custom field)
    let filteredContacts = contacts;
    if (stage) {
      if (stage === 'unset') {
        filteredContacts = contacts.filter((c) => !c.lifecycleStage);
      } else {
        filteredContacts = contacts.filter((c) => c.lifecycleStage === stage);
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        contacts: filteredContacts,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + ghlContacts.length < total,
        },
        lifecycleFieldId, // Include for reference
      },
    });
  } catch (error) {
    console.error('[API] GET /api/admin/lifecycle error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

/**
 * Get lifecycle stage statistics directly from GHL
 */
async function getLifecycleStatsFromGhl(
  ghlClient: ReturnType<typeof getGoHighLevelClient>,
  lifecycleFieldId: string | null
) {
  // Fetch all contacts (paginated) to count stages
  // Note: This could be slow for large contact lists. Consider caching.
  type GhlContact = Awaited<ReturnType<typeof ghlClient.listContacts>>['contacts'][number];
  let allContacts: GhlContact[] = [];
  let offset = 0;
  const batchSize = 100;
  let hasMore = true;

  // Limit to first 1000 contacts for performance
  const maxContacts = 1000;

  while (hasMore && allContacts.length < maxContacts) {
    const { contacts, total } = await ghlClient.listContacts({
      limit: batchSize,
      offset,
    });
    
    allContacts = allContacts.concat(contacts);
    offset += contacts.length;
    hasMore = offset < total && contacts.length === batchSize;
  }

  // Count stages and tags
  const stageCounts: Record<string, number> = {};
  for (const stage of LIFECYCLE_STAGES) {
    stageCounts[stage] = 0;
  }
  stageCounts['unset'] = 0;

  const tagCounts: Record<string, number> = {};
  let withStage = 0;
  let withoutStage = 0;

  for (const contact of allContacts) {
    const stage = lifecycleFieldId 
      ? getContactCustomFieldValue(contact, lifecycleFieldId)
      : undefined;

    if (stage && LIFECYCLE_STAGES.includes(stage as LifecycleStage)) {
      stageCounts[stage] = (stageCounts[stage] || 0) + 1;
      withStage++;
    } else {
      stageCounts['unset']++;
      withoutStage++;
    }

    // Count tags
    const tags = contact.tags || [];
    for (const tag of tags) {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    }
  }

  // Sort tags by count and get top 20
  const sortedTags = Object.entries(tagCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 20)
    .map(([tag, count]) => ({ tag, count }));

  return {
    stages: stageCounts,
    tags: sortedTags,
    total: allContacts.length,
    withStage,
    withoutStage,
    note: allContacts.length >= maxContacts 
      ? `Stats based on first ${maxContacts} contacts` 
      : undefined,
  };
}
