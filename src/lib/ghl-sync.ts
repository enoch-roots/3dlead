/**
 * GHL Sync Service
 * 
 * Handles syncing outcomes to GoHighLevel:
 * 1. Upsert contact
 * 2. Apply tags (experience, reactions, followups)
 * 3. Set custom fields (last_* values)
 * 4. Create CRM note
 * 
 * All operations are logged to sync_audit_log for debugging and idempotency.
 */

import { prisma } from '@/lib/prisma';
import { getGoHighLevelClient } from '@/lib/gohighlevel';
import { getGhlFieldId } from '@/lib/ghl-bootstrap';
import {
  EXPERIENCE_TAGS,
  ALL_EXPERIENCE_TAGS,
  REACTION_TAGS,
  FOLLOWUP_TAGS,
  GHL_FIELD_KEYS,
  type ExperienceTagKey,
  type ReactionTagKey,
  type FollowupTagKey,
} from '@/lib/ghl-schema';
import { SyncAction, SyncStatus } from '@prisma/client';

// =============================================================================
// TYPES
// =============================================================================

export interface SyncResult {
  success: boolean;
  outcomeId: string;
  contactId: string;
  ghlContactId: string | null;
  steps: {
    upsertContact: StepResult;
    applyTags: StepResult;
    setFields: StepResult;
    createNote: StepResult;
  };
  errors: string[];
}

interface StepResult {
  success: boolean;
  skipped: boolean;
  error?: string;
  details?: Record<string, unknown>;
}

// =============================================================================
// AUDIT LOG HELPERS
// =============================================================================

async function writeAuditLog(params: {
  contactId: string;
  bookingId?: string;
  outcomeId?: string;
  action: SyncAction;
  payload: Record<string, unknown>;
  status: SyncStatus;
  errorMessage?: string;
}): Promise<void> {
  await prisma.syncAuditLog.create({
    data: {
      contactId: params.contactId,
      bookingId: params.bookingId,
      outcomeId: params.outcomeId,
      action: params.action,
      payloadJson: params.payload as Parameters<typeof prisma.syncAuditLog.create>[0]['data']['payloadJson'],
      status: params.status,
      errorMessage: params.errorMessage,
    },
  });
}

/**
 * Check if an action has already been completed for this outcome
 */
async function hasCompletedAction(
  outcomeId: string,
  action: SyncAction
): Promise<boolean> {
  const existing = await prisma.syncAuditLog.findFirst({
    where: {
      outcomeId,
      action,
      status: 'success',
    },
  });
  return !!existing;
}

// =============================================================================
// STEP A: UPSERT CONTACT
// =============================================================================

async function stepUpsertContact(
  contactId: string,
  bookingId: string,
  outcomeId: string
): Promise<{ success: boolean; ghlContactId: string | null; error?: string }> {
  const ghlClient = getGoHighLevelClient();

  // Load contact from our DB
  const contact = await prisma.contact.findUnique({
    where: { id: contactId },
  });

  if (!contact) {
    return { success: false, ghlContactId: null, error: 'Contact not found in local DB' };
  }

  try {
    let ghlContactId = contact.ghlContactId;

    if (ghlContactId) {
      // Update existing GHL contact
      await ghlClient.updateContact(ghlContactId, {
        firstName: contact.firstName || undefined,
        lastName: contact.lastName || undefined,
        email: contact.email || undefined,
        phone: contact.phone || undefined,
      });

      await writeAuditLog({
        contactId,
        bookingId,
        outcomeId,
        action: 'upsert_contact',
        payload: { type: 'update', ghlContactId },
        status: 'success',
      });
    } else {
      // Search by email first, then phone
      let existingGhlContact = contact.email
        ? await ghlClient.findContactByEmail(contact.email)
        : null;

      if (!existingGhlContact && contact.phone) {
        existingGhlContact = await ghlClient.findContactByPhone(contact.phone);
      }

      if (existingGhlContact) {
        // Found existing - link and update
        ghlContactId = existingGhlContact.id;

        await ghlClient.updateContact(ghlContactId, {
          firstName: contact.firstName || undefined,
          lastName: contact.lastName || undefined,
        });

        // Store GHL ID in our DB
        await prisma.contact.update({
          where: { id: contactId },
          data: { ghlContactId },
        });

        await writeAuditLog({
          contactId,
          bookingId,
          outcomeId,
          action: 'upsert_contact',
          payload: { type: 'found_existing', ghlContactId },
          status: 'success',
        });
      } else {
        // Create new contact in GHL
        const newGhlContact = await ghlClient.createContact({
          firstName: contact.firstName || '',
          lastName: contact.lastName || '',
          email: contact.email || '',
          phone: contact.phone || '',
          source: 'Sound Blanket Demo',
          tags: ['demo-attendee'],
        });

        ghlContactId = newGhlContact.id;

        // Store GHL ID in our DB
        await prisma.contact.update({
          where: { id: contactId },
          data: { ghlContactId },
        });

        await writeAuditLog({
          contactId,
          bookingId,
          outcomeId,
          action: 'upsert_contact',
          payload: { type: 'created', ghlContactId },
          status: 'success',
        });
      }
    }

    return { success: true, ghlContactId };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    await writeAuditLog({
      contactId,
      bookingId,
      outcomeId,
      action: 'upsert_contact',
      payload: { error: errorMessage },
      status: 'error',
      errorMessage,
    });

    return { success: false, ghlContactId: null, error: errorMessage };
  }
}

// =============================================================================
// STEP B: APPLY TAGS
// =============================================================================

async function stepApplyTags(
  contactId: string,
  bookingId: string,
  outcomeId: string,
  ghlContactId: string,
  outcome: {
    experience: string;
    reactions: string[];
    followups: string[];
  }
): Promise<StepResult> {
  const ghlClient = getGoHighLevelClient();

  try {
    // Get current contact to see existing tags
    const currentContact = await ghlClient.getContact(ghlContactId);
    const existingTags = currentContact?.tags || [];

    // === Experience tag (mutually exclusive) ===
    const newExperienceTag = EXPERIENCE_TAGS[outcome.experience as ExperienceTagKey];
    
    // Find existing experience tags to remove
    const experienceTagsToRemove = existingTags.filter(
      (tag) => ALL_EXPERIENCE_TAGS.includes(tag as typeof ALL_EXPERIENCE_TAGS[number]) && tag !== newExperienceTag
    );

    if (experienceTagsToRemove.length > 0) {
      await ghlClient.removeTags(ghlContactId, experienceTagsToRemove);
    }

    // === Build list of tags to add ===
    const tagsToAdd: string[] = [];

    // Add experience tag if not already present
    if (newExperienceTag && !existingTags.includes(newExperienceTag)) {
      tagsToAdd.push(newExperienceTag);
    }

    // Add reaction tags (append only, never remove)
    for (const reaction of outcome.reactions) {
      const reactionTag = REACTION_TAGS[reaction as ReactionTagKey];
      if (reactionTag && !existingTags.includes(reactionTag)) {
        tagsToAdd.push(reactionTag);
      }
    }

    // Add followup tags
    for (const followup of outcome.followups) {
      const followupTag = FOLLOWUP_TAGS[followup as FollowupTagKey];
      if (followupTag && !existingTags.includes(followupTag)) {
        tagsToAdd.push(followupTag);
      }
    }

    // Apply new tags
    if (tagsToAdd.length > 0) {
      await ghlClient.addTags(ghlContactId, tagsToAdd);
    }

    await writeAuditLog({
      contactId,
      bookingId,
      outcomeId,
      action: 'apply_tags',
      payload: {
        added: tagsToAdd,
        removed: experienceTagsToRemove,
        experience: newExperienceTag,
      },
      status: 'success',
    });

    return {
      success: true,
      skipped: false,
      details: { added: tagsToAdd, removed: experienceTagsToRemove },
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    await writeAuditLog({
      contactId,
      bookingId,
      outcomeId,
      action: 'apply_tags',
      payload: { error: errorMessage },
      status: 'error',
      errorMessage,
    });

    return { success: false, skipped: false, error: errorMessage };
  }
}

// =============================================================================
// STEP C: SET CUSTOM FIELDS
// =============================================================================

async function stepSetCustomFields(
  contactId: string,
  bookingId: string,
  outcomeId: string,
  ghlContactId: string,
  outcome: {
    eventEnv: string;
    eventFormat: string;
    eventIntimacy: string;
    experience: string;
    createdAt: Date;
  }
): Promise<StepResult> {
  const ghlClient = getGoHighLevelClient();

  try {
    // Get GHL field IDs from schema map
    const fieldMappings: Record<string, string | null> = {};
    
    for (const fieldKey of Object.values(GHL_FIELD_KEYS)) {
      fieldMappings[fieldKey] = await getGhlFieldId(fieldKey);
    }

    // Build custom fields payload (only include fields that are mapped)
    const customFields: Record<string, string> = {};

    const envFieldId = fieldMappings[GHL_FIELD_KEYS.last_event_env];
    if (envFieldId) {
      customFields[envFieldId] = outcome.eventEnv;
    }

    const formatFieldId = fieldMappings[GHL_FIELD_KEYS.last_event_format];
    if (formatFieldId) {
      customFields[formatFieldId] = outcome.eventFormat;
    }

    const intimacyFieldId = fieldMappings[GHL_FIELD_KEYS.last_event_intimacy];
    if (intimacyFieldId) {
      customFields[intimacyFieldId] = outcome.eventIntimacy;
    }

    const experienceFieldId = fieldMappings[GHL_FIELD_KEYS.last_experience];
    if (experienceFieldId) {
      customFields[experienceFieldId] = outcome.experience;
    }

    const experienceAtFieldId = fieldMappings[GHL_FIELD_KEYS.last_experience_at];
    if (experienceAtFieldId) {
      // Format as ISO date string
      customFields[experienceAtFieldId] = outcome.createdAt.toISOString().split('T')[0];
    }

    // Only proceed if we have fields to set
    if (Object.keys(customFields).length === 0) {
      await writeAuditLog({
        contactId,
        bookingId,
        outcomeId,
        action: 'set_fields',
        payload: { skipped: true, reason: 'No field mappings found' },
        status: 'success',
      });

      return { success: true, skipped: true, details: { reason: 'No field mappings found' } };
    }

    // Set custom fields in GHL
    await ghlClient.setCustomFields(ghlContactId, customFields);

    await writeAuditLog({
      contactId,
      bookingId,
      outcomeId,
      action: 'set_fields',
      payload: { fields: customFields },
      status: 'success',
    });

    return { success: true, skipped: false, details: { fields: customFields } };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    await writeAuditLog({
      contactId,
      bookingId,
      outcomeId,
      action: 'set_fields',
      payload: { error: errorMessage },
      status: 'error',
      errorMessage,
    });

    return { success: false, skipped: false, error: errorMessage };
  }
}

// =============================================================================
// STEP D: CREATE NOTE
// =============================================================================

async function stepCreateNote(
  contactId: string,
  bookingId: string,
  outcomeId: string,
  ghlContactId: string,
  outcome: {
    experience: string;
    reactions: string[];
    eventEnv: string;
    eventFormat: string;
    eventIntimacy: string;
    followups: string[];
    notes: string | null;
    createdAt: Date;
  },
  contactName: string,
  eventId: string
): Promise<StepResult> {
  const ghlClient = getGoHighLevelClient();

  try {
    // Check if note already created for this outcome (idempotency)
    const alreadyCreated = await hasCompletedAction(outcomeId, 'create_note');
    if (alreadyCreated) {
      return { success: true, skipped: true, details: { reason: 'Note already created' } };
    }

    // Build note body
    const noteLines: string[] = [
      '═══════════════════════════════════',
      '🎵 SOUND BLANKET — SESSION OUTCOME',
      '═══════════════════════════════════',
      '',
      `📅 Date: ${outcome.createdAt.toLocaleDateString()} at ${outcome.createdAt.toLocaleTimeString()}`,
      `👤 Contact: ${contactName}`,
      '',
      '─── EXPERIENCE ───',
      `Level: ${formatEnumValue(outcome.experience)}`,
      '',
    ];

    if (outcome.reactions.length > 0) {
      noteLines.push('─── REACTIONS ───');
      outcome.reactions.forEach((r) => {
        noteLines.push(`• ${formatEnumValue(r)}`);
      });
      noteLines.push('');
    }

    noteLines.push('─── EVENT CONTEXT ───');
    noteLines.push(`Environment: ${formatEnumValue(outcome.eventEnv)}`);
    noteLines.push(`Format: ${formatEnumValue(outcome.eventFormat)}`);
    noteLines.push(`Intimacy: ${formatEnumValue(outcome.eventIntimacy)}`);
    noteLines.push('');

    if (outcome.followups.length > 0) {
      noteLines.push('─── FOLLOW-UP ACTIONS ───');
      outcome.followups.forEach((f) => {
        noteLines.push(`• ${formatEnumValue(f)}`);
      });
      noteLines.push('');
    }

    if (outcome.notes) {
      noteLines.push('─── STAFF NOTES ───');
      noteLines.push(outcome.notes);
      noteLines.push('');
    }

    noteLines.push('─── REFERENCE IDs ───');
    noteLines.push(`Event: ${eventId}`);
    noteLines.push(`Booking: ${bookingId}`);
    noteLines.push(`Outcome: ${outcomeId}`);

    const noteBody = noteLines.join('\n');

    // Create note in GHL
    const note = await ghlClient.createNote(ghlContactId, noteBody);

    await writeAuditLog({
      contactId,
      bookingId,
      outcomeId,
      action: 'create_note',
      payload: { noteId: note.id, bodyLength: noteBody.length },
      status: 'success',
    });

    return { success: true, skipped: false, details: { noteId: note.id } };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    await writeAuditLog({
      contactId,
      bookingId,
      outcomeId,
      action: 'create_note',
      payload: { error: errorMessage },
      status: 'error',
      errorMessage,
    });

    return { success: false, skipped: false, error: errorMessage };
  }
}

/**
 * Format enum value for display (snake_case -> Title Case)
 */
function formatEnumValue(value: string): string {
  return value
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// =============================================================================
// MAIN SYNC FUNCTION
// =============================================================================

/**
 * Sync an outcome to GoHighLevel
 * 
 * This is the main entry point for the sync pipeline.
 * It runs all steps in order and collects results.
 */
export async function syncOutcomeToGhl(outcomeId: string): Promise<SyncResult> {
  console.log(`[GHL Sync] Starting sync for outcome ${outcomeId}`);

  // Load outcome with related data
  const outcome = await prisma.outcome.findUnique({
    where: { id: outcomeId },
    include: {
      booking: {
        include: {
          contact: true,
          event: true,
        },
      },
    },
  });

  if (!outcome) {
    throw new Error(`Outcome not found: ${outcomeId}`);
  }

  const { booking } = outcome;
  const { contact, event } = booking;

  const result: SyncResult = {
    success: true,
    outcomeId,
    contactId: contact.id,
    ghlContactId: null,
    steps: {
      upsertContact: { success: false, skipped: false },
      applyTags: { success: false, skipped: false },
      setFields: { success: false, skipped: false },
      createNote: { success: false, skipped: false },
    },
    errors: [],
  };

  // Step A: Upsert contact
  console.log(`[GHL Sync] Step A: Upsert contact`);
  const upsertResult = await stepUpsertContact(contact.id, booking.id, outcomeId);
  result.steps.upsertContact = {
    success: upsertResult.success,
    skipped: false,
    error: upsertResult.error,
  };
  result.ghlContactId = upsertResult.ghlContactId;

  if (!upsertResult.success || !upsertResult.ghlContactId) {
    result.success = false;
    result.errors.push(`Upsert contact failed: ${upsertResult.error}`);
    console.log(`[GHL Sync] Aborting: Contact upsert failed`);
    return result;
  }

  const ghlContactId = upsertResult.ghlContactId;

  // Step B: Apply tags
  console.log(`[GHL Sync] Step B: Apply tags`);
  result.steps.applyTags = await stepApplyTags(
    contact.id,
    booking.id,
    outcomeId,
    ghlContactId,
    {
      experience: outcome.experience,
      reactions: outcome.reactions,
      followups: outcome.followups,
    }
  );

  if (!result.steps.applyTags.success) {
    result.success = false;
    result.errors.push(`Apply tags failed: ${result.steps.applyTags.error}`);
  }

  // Step C: Set custom fields
  console.log(`[GHL Sync] Step C: Set custom fields`);
  result.steps.setFields = await stepSetCustomFields(
    contact.id,
    booking.id,
    outcomeId,
    ghlContactId,
    {
      eventEnv: outcome.eventEnv,
      eventFormat: outcome.eventFormat,
      eventIntimacy: outcome.eventIntimacy,
      experience: outcome.experience,
      createdAt: outcome.createdAt,
    }
  );

  if (!result.steps.setFields.success && !result.steps.setFields.skipped) {
    result.success = false;
    result.errors.push(`Set fields failed: ${result.steps.setFields.error}`);
  }

  // Step D: Create note
  console.log(`[GHL Sync] Step D: Create note`);
  const contactName = [contact.firstName, contact.lastName].filter(Boolean).join(' ') || 'Unknown';
  
  result.steps.createNote = await stepCreateNote(
    contact.id,
    booking.id,
    outcomeId,
    ghlContactId,
    {
      experience: outcome.experience,
      reactions: outcome.reactions,
      eventEnv: outcome.eventEnv,
      eventFormat: outcome.eventFormat,
      eventIntimacy: outcome.eventIntimacy,
      followups: outcome.followups,
      notes: outcome.notes,
      createdAt: outcome.createdAt,
    },
    contactName,
    event.id
  );

  if (!result.steps.createNote.success && !result.steps.createNote.skipped) {
    result.success = false;
    result.errors.push(`Create note failed: ${result.steps.createNote.error}`);
  }

  console.log(`[GHL Sync] Complete. Success: ${result.success}`);
  return result;
}

/**
 * Re-sync an outcome (for manual retry)
 * Same as syncOutcomeToGhl but allows re-running
 */
export async function resyncOutcomeToGhl(outcomeId: string): Promise<SyncResult> {
  // For now, just call the main sync function
  // The idempotency checks will handle duplicates
  return syncOutcomeToGhl(outcomeId);
}
