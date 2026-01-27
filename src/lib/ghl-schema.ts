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
// LIFECYCLE STAGES (mutually exclusive - forward-only movement)
// =============================================================================

/**
 * Lifecycle stages represent macro intent, not micro behavior.
 * - Exactly one lifecycle state at a time
 * - Monotonic forward movement (mostly)
 * - Backward moves only for: inactive, manual admin fix
 * 
 * Tags = facts (what happened)
 * Lifecycle = truth (where they are in the journey)
 */

export const LIFECYCLE_STAGES = [
  'anonymous',           // App-only, optional - unknown visitor
  'lead',                // Captured contact info
  'vip',                 // High-intent (survey completed, etc.)
  'booked_demo',         // Scheduled a demo session
  'attended_demo',       // Showed up and experienced it
  'post_demo_followup',  // In active followup after demo
  'kickstarter_backer',  // Converted to backer
  'inactive',            // Churned or disengaged
] as const;

export type LifecycleStage = (typeof LIFECYCLE_STAGES)[number];

/**
 * Lifecycle stage order for forward-only validation.
 * Lower index = earlier in journey.
 */
export const LIFECYCLE_STAGE_ORDER: Record<LifecycleStage, number> = {
  anonymous: 0,
  lead: 1,
  vip: 2,
  booked_demo: 3,
  attended_demo: 4,
  post_demo_followup: 5,
  kickstarter_backer: 6,
  inactive: 99, // Special: can be set from any stage
} as const;

/**
 * Check if a lifecycle transition is valid (forward-only).
 * 
 * Rules:
 * - Can always move forward (higher order)
 * - Can always move to 'inactive' (special case)
 * - Cannot move backward (except admin override)
 */
export function isValidLifecycleTransition(
  currentStage: LifecycleStage | null,
  newStage: LifecycleStage,
  options?: { allowBackward?: boolean }
): boolean {
  // No current stage = any transition is valid
  if (!currentStage) return true;
  
  // Moving to inactive is always allowed
  if (newStage === 'inactive') return true;
  
  // Admin override allows backward movement
  if (options?.allowBackward) return true;
  
  const currentOrder = LIFECYCLE_STAGE_ORDER[currentStage];
  const newOrder = LIFECYCLE_STAGE_ORDER[newStage];
  
  // Forward movement only
  return newOrder > currentOrder;
}

/**
 * Get the next valid lifecycle stages from current stage.
 */
export function getValidNextStages(currentStage: LifecycleStage | null): LifecycleStage[] {
  if (!currentStage) return [...LIFECYCLE_STAGES];
  
  const currentOrder = LIFECYCLE_STAGE_ORDER[currentStage];
  
  return LIFECYCLE_STAGES.filter((stage) => {
    if (stage === 'inactive') return true; // Always valid
    return LIFECYCLE_STAGE_ORDER[stage] > currentOrder;
  });
}

// =============================================================================
// LIFECYCLE TRANSITION MAP - Source of Truth
// =============================================================================
/**
 * This defines WHEN and HOW contacts move between lifecycle stages.
 * All tags, workflows, and analytics hang off this core state machine.
 * 
 * RULES:
 * - Forward movement only (except admin override)
 * - 'inactive' can be reached from any stage
 * - 'kickstarter_backer' can be reached from any stage (special conversion)
 */
export const LIFECYCLE_TRANSITIONS = [
  {
    trigger: 'Email capture',
    from: 'anonymous',
    to: 'lead',
    description: 'Contact provides email via form, modal, or landing page',
    automated: true,
  },
  {
    trigger: 'VIP form / Survey',
    from: 'lead',
    to: 'vip',
    description: 'Contact completes VIP survey or high-intent action',
    automated: true,
  },
  {
    trigger: 'Calendar booked',
    from: 'vip',
    to: 'booked_demo',
    description: 'Contact books a demo session via calendar',
    automated: true,
  },
  {
    trigger: 'Calendar attended',
    from: 'booked_demo',
    to: 'attended_demo',
    description: 'Contact shows up to scheduled demo (manual or webhook)',
    automated: false,
  },
  {
    trigger: 'Demo outcome recorded',
    from: 'attended_demo',
    to: 'post_demo_followup',
    description: 'Staff records outcome with followup needs',
    automated: true,
  },
  {
    trigger: 'Kickstarter pledge',
    from: 'any',
    to: 'kickstarter_backer',
    description: 'Contact converts to backer (can come from any stage)',
    automated: true,
  },
  {
    trigger: '30-60 days no activity',
    from: 'any',
    to: 'inactive',
    description: 'Contact disengages or churns (manual or automated)',
    automated: false,
  },
] as const;

export type LifecycleTransition = (typeof LIFECYCLE_TRANSITIONS)[number];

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
  
  // Lifecycle tracking
  lifecycle_stage: 'lifecycle_stage',
  lifecycle_stage_updated_at: 'lifecycle_stage_updated_at',
} as const;

export type GhlFieldKey = (typeof GHL_FIELD_KEYS)[keyof typeof GHL_FIELD_KEYS];

export const ALL_GHL_FIELD_KEYS = Object.values(GHL_FIELD_KEYS);

// =============================================================================
// GHL FOLDERS (for organizing custom fields)
// =============================================================================

/**
 * Folders to create in GHL for organizing custom fields.
 * Source of truth for folder names.
 */
export const GHL_FOLDERS = {
  lifecycle: 'Lifecycle',
  demo_context: 'Demo Context',
} as const;

export type GhlFolderKey = keyof typeof GHL_FOLDERS;

// =============================================================================
// FIELD DEFINITIONS (for GHL custom field creation reference)
// =============================================================================

/**
 * Reference for creating custom fields in GHL.
 * Use this when setting up a new GHL location.
 * 
 * Each field specifies which folder it belongs to (source of truth).
 */
export const GHL_FIELD_DEFINITIONS = {
  // Demo context fields (in "Demo Context" folder)
  last_event_env: {
    name: 'Last Event Environment',
    dataType: 'dropdown',
    options: EVENT_ENV_VALUES,
    folder: 'demo_context' as GhlFolderKey,
  },
  last_event_format: {
    name: 'Last Event Format',
    dataType: 'dropdown',
    options: EVENT_FORMAT_VALUES,
    folder: 'demo_context' as GhlFolderKey,
  },
  last_event_intimacy: {
    name: 'Last Event Intimacy',
    dataType: 'dropdown',
    options: EVENT_INTIMACY_VALUES,
    folder: 'demo_context' as GhlFolderKey,
  },
  last_experience: {
    name: 'Last Experience Level',
    dataType: 'dropdown',
    options: EXPERIENCE_VALUES,
    folder: 'demo_context' as GhlFolderKey,
  },
  last_experience_at: {
    name: 'Last Experience Date',
    dataType: 'date',
    options: null,
    folder: 'demo_context' as GhlFolderKey,
  },
  // Lifecycle tracking fields (in "Lifecycle" folder)
  lifecycle_stage: {
    name: 'Lifecycle Stage',
    dataType: 'dropdown',
    options: LIFECYCLE_STAGES,
    folder: 'lifecycle' as GhlFolderKey,
  },
  lifecycle_stage_updated_at: {
    name: 'Lifecycle Stage Updated At',
    dataType: 'datetime',
    options: null,
    folder: 'lifecycle' as GhlFolderKey,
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
