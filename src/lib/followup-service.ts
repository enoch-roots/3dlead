/**
 * Followup Service
 * 
 * Manages the followup task queue:
 * - List pending followups
 * - Resolve followups (remove tags from GHL, add note)
 */

import { prisma } from '@/lib/prisma';
import { getGoHighLevelClient } from '@/lib/gohighlevel';
import { FOLLOWUP_TAGS, type FollowupTagKey } from '@/lib/ghl-schema';

// =============================================================================
// TYPES
// =============================================================================

export interface PendingFollowup {
  outcomeId: string;
  bookingId: string;
  contactId: string;
  contactName: string;
  contactEmail: string | null;
  ghlContactId: string | null;
  followups: string[];
  outcomeCreatedAt: Date;
  eventType: string;
  eventLocationName: string | null;
  experience: string;
}

export interface ResolveFollowupResult {
  success: boolean;
  outcomeId: string;
  resolvedFollowups: string[];
  tagsRemoved: string[];
  noteCreated: boolean;
  error?: string;
}

// =============================================================================
// QUERIES
// =============================================================================

/**
 * Get all pending followups (outcomes with followups that haven't been resolved)
 */
export async function getPendingFollowups(): Promise<PendingFollowup[]> {
  const outcomes = await prisma.outcome.findMany({
    where: {
      followups: { isEmpty: false },
      followupsResolvedAt: null,
    },
    include: {
      booking: {
        include: {
          contact: true,
          event: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return outcomes.map((outcome) => ({
    outcomeId: outcome.id,
    bookingId: outcome.booking.id,
    contactId: outcome.booking.contact.id,
    contactName: [outcome.booking.contact.firstName, outcome.booking.contact.lastName]
      .filter(Boolean)
      .join(' ') || 'Unknown',
    contactEmail: outcome.booking.contact.email,
    ghlContactId: outcome.booking.contact.ghlContactId,
    followups: outcome.followups,
    outcomeCreatedAt: outcome.createdAt,
    eventType: outcome.booking.event.type,
    eventLocationName: outcome.booking.event.locationName,
    experience: outcome.experience,
  }));
}

/**
 * Get count of pending followups
 */
export async function getPendingFollowupCount(): Promise<number> {
  return prisma.outcome.count({
    where: {
      followups: { isEmpty: false },
      followupsResolvedAt: null,
    },
  });
}

/**
 * Get followup stats
 */
export async function getFollowupStats(): Promise<{
  pending: number;
  resolvedToday: number;
  byType: Record<string, number>;
}> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [pending, resolvedToday, allPending] = await Promise.all([
    getPendingFollowupCount(),
    prisma.outcome.count({
      where: {
        followupsResolvedAt: { gte: today },
      },
    }),
    prisma.outcome.findMany({
      where: {
        followups: { isEmpty: false },
        followupsResolvedAt: null,
      },
      select: { followups: true },
    }),
  ]);

  // Count by followup type
  const byType: Record<string, number> = {};
  for (const outcome of allPending) {
    for (const followup of outcome.followups) {
      byType[followup] = (byType[followup] || 0) + 1;
    }
  }

  return { pending, resolvedToday, byType };
}

// =============================================================================
// RESOLVE FOLLOWUPS
// =============================================================================

/**
 * Resolve followups for an outcome.
 * - Marks outcome as resolved
 * - Removes followup tags from GHL contact
 * - Creates a note in GHL documenting the resolution
 */
export async function resolveFollowups(
  outcomeId: string,
  resolvedBy?: string
): Promise<ResolveFollowupResult> {
  const ghlClient = getGoHighLevelClient();

  // Load outcome with contact
  const outcome = await prisma.outcome.findUnique({
    where: { id: outcomeId },
    include: {
      booking: {
        include: {
          contact: true,
        },
      },
    },
  });

  if (!outcome) {
    return {
      success: false,
      outcomeId,
      resolvedFollowups: [],
      tagsRemoved: [],
      noteCreated: false,
      error: 'Outcome not found',
    };
  }

  if (outcome.followupsResolvedAt) {
    return {
      success: true,
      outcomeId,
      resolvedFollowups: outcome.followups,
      tagsRemoved: [],
      noteCreated: false,
      error: 'Already resolved',
    };
  }

  const { contact } = outcome.booking;
  const followups = outcome.followups;

  // Build list of tags to remove
  const tagsToRemove = followups
    .map((f) => FOLLOWUP_TAGS[f as FollowupTagKey])
    .filter(Boolean);

  let tagsRemoved: string[] = [];
  let noteCreated = false;

  // Remove tags from GHL if contact is linked
  if (contact.ghlContactId && tagsToRemove.length > 0) {
    try {
      await ghlClient.removeTags(contact.ghlContactId, tagsToRemove);
      tagsRemoved = tagsToRemove;
    } catch (error) {
      console.error('[Followup] Failed to remove tags:', error);
      // Continue anyway - we still want to mark as resolved locally
    }
  }

  // Create resolution note in GHL
  if (contact.ghlContactId) {
    try {
      const noteLines = [
        '═══════════════════════════════════',
        '✅ FOLLOWUP RESOLVED',
        '═══════════════════════════════════',
        '',
        `📅 Resolved: ${new Date().toLocaleString()}`,
        resolvedBy ? `👤 By: ${resolvedBy}` : '',
        '',
        '─── RESOLVED ITEMS ───',
        ...followups.map((f) => `• ${formatFollowupName(f)}`),
        '',
        `Outcome ID: ${outcomeId}`,
      ].filter(Boolean);

      await ghlClient.createNote(contact.ghlContactId, noteLines.join('\n'));
      noteCreated = true;
    } catch (error) {
      console.error('[Followup] Failed to create note:', error);
      // Continue anyway
    }
  }

  // Mark as resolved in our DB
  await prisma.outcome.update({
    where: { id: outcomeId },
    data: {
      followupsResolvedAt: new Date(),
      followupsResolvedBy: resolvedBy,
    },
  });

  return {
    success: true,
    outcomeId,
    resolvedFollowups: followups,
    tagsRemoved,
    noteCreated,
  };
}

/**
 * Resolve a single followup type from an outcome
 * (Partial resolution - for when only some followups are complete)
 */
export async function resolveSpecificFollowup(
  outcomeId: string,
  followupToResolve: string,
  resolvedBy?: string
): Promise<ResolveFollowupResult> {
  const ghlClient = getGoHighLevelClient();

  const outcome = await prisma.outcome.findUnique({
    where: { id: outcomeId },
    include: {
      booking: {
        include: { contact: true },
      },
    },
  });

  if (!outcome) {
    return {
      success: false,
      outcomeId,
      resolvedFollowups: [],
      tagsRemoved: [],
      noteCreated: false,
      error: 'Outcome not found',
    };
  }

  const { contact } = outcome.booking;
  
  // Remove from followups array
  const updatedFollowups = outcome.followups.filter((f) => f !== followupToResolve);

  // Remove tag from GHL
  const tagToRemove = FOLLOWUP_TAGS[followupToResolve as FollowupTagKey];
  let tagsRemoved: string[] = [];
  let noteCreated = false;

  if (contact.ghlContactId && tagToRemove) {
    try {
      await ghlClient.removeTags(contact.ghlContactId, [tagToRemove]);
      tagsRemoved = [tagToRemove];
    } catch (error) {
      console.error('[Followup] Failed to remove tag:', error);
    }

    // Add note
    try {
      const note = `✅ Followup resolved: ${formatFollowupName(followupToResolve)}${resolvedBy ? ` (by ${resolvedBy})` : ''}`;
      await ghlClient.createNote(contact.ghlContactId, note);
      noteCreated = true;
    } catch (error) {
      console.error('[Followup] Failed to create note:', error);
    }
  }

  // Update outcome
  await prisma.outcome.update({
    where: { id: outcomeId },
    data: {
      followups: updatedFollowups,
      // Only mark fully resolved if no followups remain
      ...(updatedFollowups.length === 0
        ? {
            followupsResolvedAt: new Date(),
            followupsResolvedBy: resolvedBy,
          }
        : {}),
    },
  });

  return {
    success: true,
    outcomeId,
    resolvedFollowups: [followupToResolve],
    tagsRemoved,
    noteCreated,
  };
}

/**
 * Format followup key for display
 */
function formatFollowupName(key: string): string {
  const names: Record<string, string> = {
    requested_info: 'Requested Info',
    requested_pricing: 'Requested Pricing',
    requested_booking: 'Requested Booking',
    needs_partner_approval: 'Needs Partner Approval',
    needs_time: 'Needs Time',
    needs_longer_session: 'Needs Longer Session',
    keep_warm: 'Keep Warm',
    not_a_fit: 'Not a Fit',
  };
  return names[key] || key;
}
