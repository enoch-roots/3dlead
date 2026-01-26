/**
 * GHL Tag & Field Schema - Source of Truth
 * 
 * This file defines the canonical tag strings and custom field mappings
 * used when syncing data to GoHighLevel.
 */

// =============================================================================
// EXPERIENCE TAGS (mutually exclusive - remove old before applying new)
// =============================================================================

export const EXPERIENCE_TAGS = {
  not_tried: 'experience:not_tried',
  demo_short: 'experience:demo_short',
  full_session: 'experience:full_session',
  repeat: 'experience:repeat',
} as const;

export type ExperienceTagKey = keyof typeof EXPERIENCE_TAGS;
export type ExperienceTag = (typeof EXPERIENCE_TAGS)[ExperienceTagKey];

export const ALL_EXPERIENCE_TAGS = Object.values(EXPERIENCE_TAGS);

// =============================================================================
// REACTION TAGS (multi-select - append, don't remove)
// =============================================================================

export const REACTION_TAGS = {
  deep_relaxation: 'reaction:deep_relaxation',
  emotional_release: 'reaction:emotional_release',
  energized: 'reaction:energized',
  sleepy: 'reaction:sleepy',
  curious_but_unsure: 'reaction:curious_but_unsure',
  overstimulated: 'reaction:overstimulated',
} as const;

export type ReactionTagKey = keyof typeof REACTION_TAGS;
export type ReactionTag = (typeof REACTION_TAGS)[ReactionTagKey];

export const ALL_REACTION_TAGS = Object.values(REACTION_TAGS);

// =============================================================================
// FOLLOWUP TAGS (multi-select - trigger tags for automation)
// =============================================================================

export const FOLLOWUP_TAGS = {
  requested_info: 'followup:requested_info',
  requested_pricing: 'followup:requested_pricing',
  requested_booking: 'followup:requested_booking',
  needs_partner_approval: 'followup:needs_partner_approval',
  needs_time: 'followup:needs_time',
  needs_longer_session: 'followup:needs_longer_session',
  keep_warm: 'followup:keep_warm',
  not_a_fit: 'followup:not_a_fit',
} as const;

export type FollowupTagKey = keyof typeof FOLLOWUP_TAGS;
export type FollowupTag = (typeof FOLLOWUP_TAGS)[FollowupTagKey];

export const ALL_FOLLOWUP_TAGS = Object.values(FOLLOWUP_TAGS);

// =============================================================================
// EVENT CONTEXT VALUES (stored as custom fields, NOT tags)
// =============================================================================

/**
 * Event context should be stored as "last_*" custom fields in GHL,
 * not as tags. This provides a cleaner CRM view and avoids tag clutter.
 */

export const EVENT_ENV_VALUES = ['public', 'private'] as const;
export type EventEnvValue = (typeof EVENT_ENV_VALUES)[number];

export const EVENT_FORMAT_VALUES = ['guerilla', 'scheduled', 'group', 'solo'] as const;
export type EventFormatValue = (typeof EVENT_FORMAT_VALUES)[number];

export const EVENT_INTIMACY_VALUES = ['low', 'medium', 'high'] as const;
export type EventIntimacyValue = (typeof EVENT_INTIMACY_VALUES)[number];

export const EXPERIENCE_VALUES = ['not_tried', 'demo_short', 'full_session', 'repeat'] as const;
export type ExperienceValue = (typeof EXPERIENCE_VALUES)[number];

// =============================================================================
// GHL CUSTOM FIELD KEYS (used in ghl_schema_map.field_key)
// =============================================================================

/**
 * These are the field_key values stored in the ghl_schema_map table.
 * Each key maps to a ghl_custom_field_id for a specific GHL location.
 */

export const GHL_FIELD_KEYS = {
  // Event context (dropdown fields)
  last_event_env: 'last_event_env',
  last_event_format: 'last_event_format',
  last_event_intimacy: 'last_event_intimacy',
  
  // Experience tracking
  last_experience: 'last_experience',
  last_experience_at: 'last_experience_at',
} as const;

export type GhlFieldKey = (typeof GHL_FIELD_KEYS)[keyof typeof GHL_FIELD_KEYS];

export const ALL_GHL_FIELD_KEYS = Object.values(GHL_FIELD_KEYS);

// =============================================================================
// FIELD DEFINITIONS (for GHL custom field creation reference)
// =============================================================================

/**
 * Reference for creating custom fields in GHL.
 * Use this when setting up a new GHL location.
 */
export const GHL_FIELD_DEFINITIONS = {
  last_event_env: {
    name: 'Last Event Environment',
    dataType: 'dropdown',
    options: EVENT_ENV_VALUES,
  },
  last_event_format: {
    name: 'Last Event Format',
    dataType: 'dropdown',
    options: EVENT_FORMAT_VALUES,
  },
  last_event_intimacy: {
    name: 'Last Event Intimacy',
    dataType: 'dropdown',
    options: EVENT_INTIMACY_VALUES,
  },
  last_experience: {
    name: 'Last Experience Level',
    dataType: 'dropdown',
    options: EXPERIENCE_VALUES,
  },
  last_experience_at: {
    name: 'Last Experience Date',
    dataType: 'date',
    options: null,
  },
} as const;

// =============================================================================
// VALIDATION HELPERS
// =============================================================================

export function isValidExperienceTag(tag: string): tag is ExperienceTag {
  return ALL_EXPERIENCE_TAGS.includes(tag as ExperienceTag);
}

export function isValidReactionTag(tag: string): tag is ReactionTag {
  return ALL_REACTION_TAGS.includes(tag as ReactionTag);
}

export function isValidFollowupTag(tag: string): tag is FollowupTag {
  return ALL_FOLLOWUP_TAGS.includes(tag as FollowupTag);
}

export function isValidGhlFieldKey(key: string): key is GhlFieldKey {
  return ALL_GHL_FIELD_KEYS.includes(key as GhlFieldKey);
}

// =============================================================================
// TAG HELPERS
// =============================================================================

/**
 * Get the experience tag for a given experience level
 */
export function getExperienceTag(experience: ExperienceValue): ExperienceTag {
  return EXPERIENCE_TAGS[experience];
}

/**
 * Get reaction tags for an array of reaction keys
 */
export function getReactionTags(reactions: ReactionTagKey[]): ReactionTag[] {
  return reactions.map((r) => REACTION_TAGS[r]).filter(Boolean);
}

/**
 * Get followup tags for an array of followup keys
 */
export function getFollowupTags(followups: FollowupTagKey[]): FollowupTag[] {
  return followups.map((f) => FOLLOWUP_TAGS[f]).filter(Boolean);
}
