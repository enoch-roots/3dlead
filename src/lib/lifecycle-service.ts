/**
 * Lifecycle Stage Service
 * 
 * Manages contact lifecycle stage transitions with forward-only enforcement.
 * 
 * Rules:
 * - Exactly one lifecycle state at a time
 * - Monotonic forward movement (mostly)
 * - Backward moves only for: inactive, explicit admin override
 * - Updates both local DB and GHL custom fields
 */

import { prisma } from '@/lib/prisma';
import { getGoHighLevelClient } from '@/lib/gohighlevel';
import { getGhlFieldId } from '@/lib/ghl-bootstrap';
import {
  type LifecycleStage,
  LIFECYCLE_STAGES,
  isValidLifecycleTransition,
  getValidNextStages,
  GHL_FIELD_KEYS,
} from '@/lib/ghl-schema';

// =============================================================================
// TYPES
// =============================================================================

export interface LifecycleTransitionResult {
  success: boolean;
  contactId: string;
  previousStage: LifecycleStage | null;
  newStage: LifecycleStage;
  updatedAt: Date;
  syncedToGhl: boolean;
  error?: string;
}

export interface LifecycleTransitionOptions {
  /** Allow backward transitions (admin override) */
  allowBackward?: boolean;
  /** Skip GHL sync (for batch operations) */
  skipGhlSync?: boolean;
  /** Reason for transition (for audit) */
  reason?: string;
}

// =============================================================================
// CORE FUNCTIONS
// =============================================================================

/**
 * Get the current lifecycle stage for a contact
 */
export async function getContactLifecycleStage(
  contactId: string
): Promise<LifecycleStage | null> {
  const contact = await prisma.contact.findUnique({
    where: { id: contactId },
  });

  if (!contact) return null;
  
  // Access lifecycle field (may not exist until migration runs)
  const lifecycleStage = (contact as Record<string, unknown>).lifecycleStage as string | null;
  
  if (!lifecycleStage) return null;
  
  // Validate it's a known stage
  if (LIFECYCLE_STAGES.includes(lifecycleStage as LifecycleStage)) {
    return lifecycleStage as LifecycleStage;
  }
  
  return null;
}

/**
 * Transition a contact to a new lifecycle stage.
 * 
 * Enforces forward-only movement unless allowBackward is true.
 * Updates both local DB and GHL (if contact has ghlContactId).
 */
export async function transitionLifecycleStage(
  contactId: string,
  newStage: LifecycleStage,
  options: LifecycleTransitionOptions = {}
): Promise<LifecycleTransitionResult> {
  const now = new Date();
  
  try {
    // Get current contact state
    const contact = await prisma.contact.findUnique({
      where: { id: contactId },
    });

    if (!contact) {
      return {
        success: false,
        contactId,
        previousStage: null,
        newStage,
        updatedAt: now,
        syncedToGhl: false,
        error: 'Contact not found',
      };
    }

    // Access lifecycle field (may not exist until migration runs)
    const contactData = contact as Record<string, unknown>;
    const currentStage = (contactData.lifecycleStage as string | null) as LifecycleStage | null;

    // Validate transition
    if (!isValidLifecycleTransition(currentStage, newStage, options)) {
      const validStages = getValidNextStages(currentStage);
      return {
        success: false,
        contactId,
        previousStage: currentStage,
        newStage,
        updatedAt: now,
        syncedToGhl: false,
        error: `Invalid transition from "${currentStage}" to "${newStage}". Valid next stages: ${validStages.join(', ')}`,
      };
    }

    // Skip if already at this stage
    if (currentStage === newStage) {
      return {
        success: true,
        contactId,
        previousStage: currentStage,
        newStage,
        updatedAt: now,
        syncedToGhl: false,
        error: 'Already at this stage (no change)',
      };
    }

    // Update local DB
    // Note: Uses raw update to support fields added after initial schema
    await prisma.$executeRaw`
      UPDATE contacts 
      SET lifecycle_stage = ${newStage}, 
          lifecycle_stage_updated_at = ${now},
          updated_at = ${now}
      WHERE id = ${contactId}::uuid
    `;

    // Sync to GHL if contact is linked and sync not skipped
    let syncedToGhl = false;
    if (contact.ghlContactId && !options.skipGhlSync) {
      try {
        await syncLifecycleToGhl(contact.ghlContactId, newStage, now);
        syncedToGhl = true;
      } catch (ghlError) {
        console.error('[Lifecycle] GHL sync failed:', ghlError);
        // Don't fail the whole operation if GHL sync fails
      }
    }

    console.log(`[Lifecycle] Transitioned contact ${contactId}: ${currentStage} → ${newStage}`);

    return {
      success: true,
      contactId,
      previousStage: currentStage,
      newStage,
      updatedAt: now,
      syncedToGhl,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('[Lifecycle] Transition error:', errorMessage);
    
    return {
      success: false,
      contactId,
      previousStage: null,
      newStage,
      updatedAt: now,
      syncedToGhl: false,
      error: errorMessage,
    };
  }
}

/**
 * Sync lifecycle stage to GHL custom fields
 */
async function syncLifecycleToGhl(
  ghlContactId: string,
  stage: LifecycleStage,
  updatedAt: Date
): Promise<void> {
  const ghlClient = getGoHighLevelClient();

  // Get field IDs from schema map
  const stageFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage);
  const updatedAtFieldId = await getGhlFieldId(GHL_FIELD_KEYS.lifecycle_stage_updated_at);

  if (!stageFieldId) {
    throw new Error('lifecycle_stage field not mapped. Run schema bootstrap first.');
  }

  const customFields: Record<string, string> = {
    [stageFieldId]: stage,
  };

  if (updatedAtFieldId) {
    customFields[updatedAtFieldId] = updatedAt.toISOString();
  }

  await ghlClient.setCustomFields(ghlContactId, customFields);
}

// =============================================================================
// AUTOMATIC LIFECYCLE TRIGGERS
// =============================================================================

/**
 * Auto-transition based on events.
 * Call these from your booking/outcome flows.
 */

export async function onLeadCaptured(contactId: string): Promise<LifecycleTransitionResult> {
  const current = await getContactLifecycleStage(contactId);
  // Only transition if anonymous or null
  if (!current || current === 'anonymous') {
    return transitionLifecycleStage(contactId, 'lead');
  }
  return {
    success: true,
    contactId,
    previousStage: current,
    newStage: current,
    updatedAt: new Date(),
    syncedToGhl: false,
    error: 'Already past lead stage',
  };
}

export async function onSurveyCompleted(contactId: string): Promise<LifecycleTransitionResult> {
  return transitionLifecycleStage(contactId, 'vip');
}

export async function onDemoBooked(contactId: string): Promise<LifecycleTransitionResult> {
  return transitionLifecycleStage(contactId, 'booked_demo');
}

export async function onDemoAttended(contactId: string): Promise<LifecycleTransitionResult> {
  return transitionLifecycleStage(contactId, 'attended_demo');
}

export async function onFollowupStarted(contactId: string): Promise<LifecycleTransitionResult> {
  return transitionLifecycleStage(contactId, 'post_demo_followup');
}

export async function onBecameBacker(contactId: string): Promise<LifecycleTransitionResult> {
  return transitionLifecycleStage(contactId, 'kickstarter_backer');
}

export async function onMarkedInactive(
  contactId: string,
  reason?: string
): Promise<LifecycleTransitionResult> {
  return transitionLifecycleStage(contactId, 'inactive', { reason });
}

// =============================================================================
// BATCH OPERATIONS
// =============================================================================

/**
 * Transition multiple contacts to a stage.
 * Useful for bulk admin operations.
 */
export async function batchTransitionLifecycle(
  contactIds: string[],
  newStage: LifecycleStage,
  options: LifecycleTransitionOptions = {}
): Promise<{
  successful: string[];
  failed: Array<{ contactId: string; error: string }>;
}> {
  const successful: string[] = [];
  const failed: Array<{ contactId: string; error: string }> = [];

  // Skip GHL sync for batch, do it separately for performance
  const batchOptions = { ...options, skipGhlSync: true };

  for (const contactId of contactIds) {
    const result = await transitionLifecycleStage(contactId, newStage, batchOptions);
    if (result.success) {
      successful.push(contactId);
    } else {
      failed.push({ contactId, error: result.error || 'Unknown error' });
    }
  }

  // TODO: Batch sync to GHL if needed (future optimization)

  return { successful, failed };
}
