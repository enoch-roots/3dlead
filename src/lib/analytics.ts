/**
 * PostHog Analytics - Canonical Event Tracking
 *
 * Clean, intentional event tracking for high-intent user analysis.
 * Designed to power funnels, breakdowns by source, and conversion insights.
 *
 * Canonical Events:
 * - email_submitted: Top-of-funnel signal
 * - vip_survey_started: Engagement intent
 * - vip_survey_completed: High-intent user
 * - cta_primary_clicked: CTA performance tracking
 */

import posthog from "posthog-js";
import { getAttribution, type AttributionData } from "./utm-tracking";
import { optOutIfInternal } from "@/components/PostHogProvider";

// ============================================================================
// HELPERS
// ============================================================================

/**
 * Check if we're running on localhost (disable analytics)
 */
function isLocalhost(): boolean {
  if (typeof window === "undefined") return false;
  const hostname = window.location.hostname;
  return hostname === "localhost" || hostname === "127.0.0.1";
}

/**
 * Check if PostHog is initialized and ready.
 * Returns false if running on server, localhost, or PostHog key is not configured.
 */
function isPostHogReady(): boolean {
  if (typeof window === "undefined") return false;
  // Disable all analytics on localhost
  if (isLocalhost()) return false;
  // PostHog sets __loaded when initialized
  try {
    return posthog.__loaded === true;
  } catch {
    return false;
  }
}

// ============================================================================
// TYPES
// ============================================================================

export type CanonicalEvent =
  | "email_submitted"
  | "vip_survey_started"
  | "vip_survey_completed"
  | "cta_primary_clicked"
  | "cta_visible"
  | "section_viewed";

interface EmailSubmittedProperties {
  source: "hero" | "bottom_cta" | "modal" | "nav" | "private_demo";
  email: string;
}

interface SurveyStartedProperties {
  email: string;
}

interface SurveyCompletedProperties {
  // Required
  contact_id: string;
  email: string;
  // Survey-specific (bucketed, high-signal only)
  vip_goal: string;           // sleep | stress | emf | wellness | mixed
  purchase_intent: string;    // immediate | 30_days | considering | unlikely
  price_sensitivity: string;  // low | medium | high
}

interface CTAClickedProperties {
  cta_location: string;
  cta_text: string;
}

interface CTAVisibleProperties {
  cta_location: string;
  cta_text: string;
}

interface SectionViewedProperties {
  section_name: string;
  section_index: number;
}

type EventProperties = {
  email_submitted: EmailSubmittedProperties;
  vip_survey_started: SurveyStartedProperties;
  vip_survey_completed: SurveyCompletedProperties;
  cta_primary_clicked: CTAClickedProperties;
  cta_visible: CTAVisibleProperties;
  section_viewed: SectionViewedProperties;
};

// ============================================================================
// CORE FUNCTIONS
// ============================================================================

/**
 * Derive traffic_platform from attribution data
 */
/**
 * Derive traffic_platform from attribution data.
 * Uses INITIAL (first-touch) data for accurate affiliate attribution.
 */
function deriveTrafficPlatform(attribution: AttributionData): string {
  // First-touch click IDs
  if (attribution.initial_ttclid) return "TikTok";
  if (attribution.initial_fbclid) return "Meta";
  if (attribution.initial_gclid) return "Google";
  if (attribution.initial_msclkid) return "Microsoft";
  // First-touch UTM source
  if (attribution.initial_utm_source) return attribution.initial_utm_source;
  return "Direct";
}

/**
 * Derive traffic_type from attribution data.
 * Uses INITIAL (first-touch) data for accurate affiliate attribution.
 */
function deriveTrafficType(attribution: AttributionData): string {
  // Any first-touch click ID = paid traffic
  if (attribution.initial_fbclid || attribution.initial_gclid || attribution.initial_ttclid || attribution.initial_msclkid) {
    return "Paid";
  }
  // Check first-touch utm_medium for "paid" keyword
  if (attribution.initial_utm_medium?.toLowerCase().includes("paid")) {
    return "Paid";
  }
  return "Organic";
}

/**
 * Track a canonical event with type-safe properties.
 * Automatically enriches with full attribution data.
 */
export function trackEvent<T extends CanonicalEvent>(
  event: T,
  properties: EventProperties[T]
): void {
  if (!isPostHogReady()) return;

  try {
    const attribution = getAttribution();

    posthog.capture(event, {
      ...properties,
      // Timestamp
      submitted_at: new Date().toISOString(),
      // Page where form was submitted (may differ from landing_page)
      page_submitted_from: window.location.pathname,
      // INITIAL UTM Parameters (First-Touch - for affiliate credit)
      ...(attribution.initial_utm_source && { initial_utm_source: attribution.initial_utm_source }),
      ...(attribution.initial_utm_medium && { initial_utm_medium: attribution.initial_utm_medium }),
      ...(attribution.initial_utm_campaign && { initial_utm_campaign: attribution.initial_utm_campaign }),
      ...(attribution.initial_utm_content && { initial_utm_content: attribution.initial_utm_content }),
      ...(attribution.initial_utm_term && { initial_utm_term: attribution.initial_utm_term }),
      // LATEST UTM Parameters (Last-Touch)
      ...(attribution.utm_source && { utm_source: attribution.utm_source }),
      ...(attribution.utm_medium && { utm_medium: attribution.utm_medium }),
      ...(attribution.utm_campaign && { utm_campaign: attribution.utm_campaign }),
      ...(attribution.utm_content && { utm_content: attribution.utm_content }),
      ...(attribution.utm_term && { utm_term: attribution.utm_term }),
      // Click IDs (latest)
      ...(attribution.fbclid && { fbclid: attribution.fbclid }),
      ...(attribution.gclid && { gclid: attribution.gclid }),
      ...(attribution.ttclid && { ttclid: attribution.ttclid }),
      ...(attribution.msclkid && { msclkid: attribution.msclkid }),
      // Context
      ...(attribution.landing_page && { landing_page: attribution.landing_page }),
      ...(attribution.referrer && { referrer: attribution.referrer }),
      ...(attribution.first_touch && { first_seen_at: attribution.first_touch }),
      // Derived fields (based on first-touch)
      traffic_platform: deriveTrafficPlatform(attribution),
      traffic_type: deriveTrafficType(attribution),
    });
  } catch (error) {
    console.error("[Analytics] Failed to track event:", error);
  }
}

/**
 * Identify a user after email capture.
 * CRITICAL: Only call this AFTER email is submitted, never before.
 *
 * This links all past anonymous events to this user and enriches
 * their profile with acquisition data.
 * 
 * Also checks if user is internal/dev and opts them out of tracking.
 */
export function identifyUser(
  email: string,
  properties?: {
    firstName?: string;
    lastName?: string;
    source?: string;
  }
): void {
  if (!isPostHogReady()) return;

  try {
    // Check if this is an internal/dev email and opt them out
    optOutIfInternal(email);

    const attribution = getAttribution();

    // Build acquisition source from UTM or fallback
    const acquisitionSource = getAcquisitionSource(attribution);

    posthog.identify(email, {
      email,
      ...(properties?.firstName && { first_name: properties.firstName }),
      ...(properties?.lastName && { last_name: properties.lastName }),
      acquisition_source: acquisitionSource,
      // Use initial (first-touch) campaign for primary attribution
      campaign: attribution.initial_utm_campaign || attribution.utm_campaign || "organic",
      // INITIAL (First-Touch) - for affiliate credit
      ...(attribution.initial_utm_source && { initial_utm_source: attribution.initial_utm_source }),
      ...(attribution.initial_utm_medium && { initial_utm_medium: attribution.initial_utm_medium }),
      ...(attribution.initial_utm_campaign && { initial_utm_campaign: attribution.initial_utm_campaign }),
      ...(attribution.initial_utm_content && { initial_utm_content: attribution.initial_utm_content }),
      ...(attribution.initial_utm_term && { initial_utm_term: attribution.initial_utm_term }),
      // LATEST (Last-Touch)
      ...(attribution.utm_source && { utm_source: attribution.utm_source }),
      ...(attribution.utm_medium && { utm_medium: attribution.utm_medium }),
      ...(attribution.utm_campaign && { utm_campaign: attribution.utm_campaign }),
      // Context
      ...(attribution.landing_page && { landing_page: attribution.landing_page }),
      ...(attribution.referrer && { referrer: attribution.referrer }),
      ...(attribution.first_touch && { first_touch: attribution.first_touch }),
    });
  } catch (error) {
    console.error("[Analytics] Failed to identify user:", error);
  }
}

/**
 * Update user properties after survey completion.
 * Enriches the user profile with survey responses for segmentation.
 */
export function updateUserProperties(
  properties: Record<string, unknown>
): void {
  if (!isPostHogReady()) return;

  try {
    posthog.people.set(properties);
  } catch (error) {
    console.error("[Analytics] Failed to update user properties:", error);
  }
}

// ============================================================================
// HELPERS
// ============================================================================

/**
 * Derive acquisition source from attribution data.
 * Uses INITIAL (first-touch) data for accurate affiliate attribution.
 */
function getAcquisitionSource(attribution: AttributionData): string {
  // First-touch UTM source (for affiliate credit)
  if (attribution.initial_utm_source) {
    return attribution.initial_utm_source;
  }

  // Click ID based (paid traffic) - first touch
  if (attribution.initial_fbclid) return "facebook_ads";
  if (attribution.initial_gclid) return "google_ads";
  if (attribution.initial_ttclid) return "tiktok_ads";
  if (attribution.initial_msclkid) return "bing_ads";

  // Referrer based
  if (attribution.referrer) {
    try {
      const referrerHost = new URL(attribution.referrer).hostname;
      if (referrerHost.includes("instagram")) return "instagram";
      if (referrerHost.includes("facebook")) return "facebook";
      if (referrerHost.includes("tiktok")) return "tiktok";
      if (referrerHost.includes("youtube")) return "youtube";
      if (referrerHost.includes("google")) return "google_organic";
      if (referrerHost.includes("bing")) return "bing_organic";
      return referrerHost;
    } catch {
      return "referral";
    }
  }

  return "direct";
}

// ============================================================================
// CONVENIENCE WRAPPERS
// ============================================================================

/**
 * Track email submission - top of funnel.
 */
export function trackEmailSubmitted(
  source: "hero" | "bottom_cta" | "modal" | "nav" | "private_demo",
  email: string
): void {
  trackEvent("email_submitted", { source, email });
}

/**
 * Track VIP survey start - engagement intent signal.
 * Also starts session recording for high-intent user analysis.
 */
export function trackSurveyStarted(email: string): void {
  trackEvent("vip_survey_started", { email });

  // Start session recording for high-intent users only
  // This keeps recording costs low while capturing the users who matter
  if (isPostHogReady()) {
    try {
      posthog.startSessionRecording();
    } catch (error) {
      console.error("[Analytics] Failed to start session recording:", error);
    }
  }
}

/**
 * Derive vip_goal from challenges/reasons
 */
function deriveVipGoal(challenges?: string[], reasons?: string[]): string {
  const all = [...(challenges || []), ...(reasons || [])].map(s => s.toLowerCase());
  
  // Check for specific goals in priority order
  if (all.some(s => s.includes("sleep") || s.includes("waking") || s.includes("falling asleep"))) {
    return "sleep";
  }
  if (all.some(s => s.includes("stress") || s.includes("anxiety") || s.includes("relaxation"))) {
    return "stress";
  }
  if (all.some(s => s.includes("emf") || s.includes("tech overload"))) {
    return "emf";
  }
  if (all.some(s => s.includes("grounding") || s.includes("bio-electric"))) {
    return "wellness";
  }
  if (all.length > 2) {
    return "mixed";
  }
  return "general";
}

/**
 * Derive purchase_intent from backing likelihood
 */
function derivePurchaseIntent(backingLikelihood?: string): string {
  switch (backingLikelihood?.toLowerCase()) {
    case "definitely":
      return "immediate";
    case "probably":
      return "30_days";
    case "maybe":
      return "considering";
    case "probably not":
    default:
      return "unlikely";
  }
}

/**
 * Derive price_sensitivity from budget
 * Higher budget = lower sensitivity
 */
function derivePriceSensitivity(budget?: string): string {
  if (!budget) return "unknown";
  
  // $1000+ or $1500+ = low sensitivity (willing to pay premium)
  if (budget.includes("1000") || budget.includes("1500")) {
    return "low";
  }
  // $500-$999 = medium sensitivity
  if (budget.includes("500") || budget.includes("750")) {
    return "medium";
  }
  // <$499 = high sensitivity (price conscious)
  return "high";
}

/**
 * Track VIP survey completion - high intent signal.
 * 
 * @param data.contactId - GHL contact ID
 * @param data.email - User email
 * @param data.challenges - Array of sleep challenges selected
 * @param data.reasons - Array of interest reasons selected
 * @param data.budget - Budget range selected
 * @param data.backingLikelihood - Day one backing likelihood
 */
export function trackSurveyCompleted(data: {
  contactId: string;
  email: string;
  firstName?: string;
  challenges?: string[];
  reasons?: string[];
  budget?: string;
  backingLikelihood?: string;
}): void {
  // Derive bucketed properties
  const vip_goal = deriveVipGoal(data.challenges, data.reasons);
  const purchase_intent = derivePurchaseIntent(data.backingLikelihood);
  const price_sensitivity = derivePriceSensitivity(data.budget);

  trackEvent("vip_survey_completed", {
    contact_id: data.contactId,
    email: data.email,
    vip_goal,
    purchase_intent,
    price_sensitivity,
  });

  // Also update user properties for segmentation
  updateUserProperties({
    vip_status: true,
    vip_goal,
    purchase_intent,
    price_sensitivity,
    ...(data.firstName && { first_name: data.firstName }),
  });
}

/**
 * Track primary CTA clicks for CTA performance analysis.
 */
export function trackCTAClicked(location: string, text: string): void {
  trackEvent("cta_primary_clicked", {
    cta_location: location,
    cta_text: text,
  });
}

// ============================================================================
// ENGAGEMENT FUNNEL TRACKING
// ============================================================================

// Track which CTAs have already been marked as visible (prevent duplicates)
const visibleCTAs = new Set<string>();

/**
 * Track when a CTA becomes visible in the viewport.
 * Uses a Set to prevent duplicate tracking within the same session.
 */
export function trackCTAVisible(location: string, text: string): void {
  const key = `${location}:${text}`;
  if (visibleCTAs.has(key)) return;
  
  visibleCTAs.add(key);
  trackEvent("cta_visible", {
    cta_location: location,
    cta_text: text,
  });
}

// Track which sections have already been viewed (prevent duplicates)
const viewedSections = new Set<string>();

/**
 * Track when a section becomes visible in the viewport.
 * Uses a Set to prevent duplicate tracking within the same session.
 */
export function trackSectionViewed(sectionName: string, sectionIndex: number): void {
  if (viewedSections.has(sectionName)) return;
  
  viewedSections.add(sectionName);
  trackEvent("section_viewed", {
    section_name: sectionName,
    section_index: sectionIndex,
  });
}

/**
 * Create an IntersectionObserver callback for tracking CTA visibility.
 * Usage: 
 *   const ref = useRef<HTMLButtonElement>(null);
 *   useEffect(() => {
 *     return observeCTAVisibility(ref.current, "hero", "Join Waitlist");
 *   }, []);
 */
export function observeCTAVisibility(
  element: HTMLElement | null,
  location: string,
  text: string
): (() => void) | undefined {
  if (!element || typeof IntersectionObserver === "undefined") return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          trackCTAVisible(location, text);
          observer.disconnect(); // Only track once
        }
      });
    },
    { threshold: 0.5 } // 50% visible
  );

  observer.observe(element);
  return () => observer.disconnect();
}

/**
 * Create an IntersectionObserver callback for tracking section visibility.
 * Usage:
 *   const ref = useRef<HTMLElement>(null);
 *   useEffect(() => {
 *     return observeSectionVisibility(ref.current, "hero", 0);
 *   }, []);
 */
export function observeSectionVisibility(
  element: HTMLElement | null,
  sectionName: string,
  sectionIndex: number
): (() => void) | undefined {
  if (!element || typeof IntersectionObserver === "undefined") return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          trackSectionViewed(sectionName, sectionIndex);
          observer.disconnect(); // Only track once
        }
      });
    },
    { threshold: 0.3 } // 30% visible (sections are larger)
  );

  observer.observe(element);
  return () => observer.disconnect();
}
