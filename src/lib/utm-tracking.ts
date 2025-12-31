/**
 * UTM & Click ID Tracking
 *
 * Captures and persists attribution data from URL parameters.
 * Stored in sessionStorage to survive page navigations within the same session.
 *
 * Captures:
 * - UTM params: utm_source, utm_medium, utm_campaign, utm_content, utm_term
 * - Click IDs: fbclid (Meta), gclid (Google), ttclid (TikTok), msclkid (Microsoft)
 */

const STORAGE_KEY = "sb_attribution";

export interface AttributionData {
  // UTM Parameters
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;

  // Platform Click IDs
  fbclid?: string; // Meta/Facebook
  gclid?: string; // Google Ads
  ttclid?: string; // TikTok
  msclkid?: string; // Microsoft/Bing

  // Metadata
  landing_page?: string;
  referrer?: string; // document.referrer (where they came from)
  first_touch?: string; // ISO timestamp of first visit
}

const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "ttclid",
  "msclkid",
] as const;

/**
 * Capture attribution data from current URL and store in sessionStorage.
 * Only captures if params exist; doesn't overwrite existing data unless new params present.
 * Call this on app mount (e.g., in layout or _app).
 */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;

  try {
    const url = new URL(window.location.href);
    const newData: AttributionData = {};
    let hasNewParams = false;

    // Extract tracked params from URL
    for (const param of TRACKED_PARAMS) {
      const value = url.searchParams.get(param);
      if (value) {
        newData[param] = value;
        hasNewParams = true;
      }
    }

    // Get existing data (if any)
    const existing = getAttribution();

    // Always capture on first visit, or if new tracking params found
    const isFirstVisit = !existing.first_touch;

    if (isFirstVisit || hasNewParams) {
      // Clean up referrer (remove your own domain, keep external only)
      let referrer = document.referrer;
      try {
        if (referrer) {
          const referrerHost = new URL(referrer).hostname;
          const currentHost = window.location.hostname;
          // Only keep referrer if it's from a different domain
          if (referrerHost === currentHost) {
            referrer = existing.referrer || ""; // Keep existing external referrer
          }
        }
      } catch {
        referrer = "";
      }

      const merged: AttributionData = {
        ...existing,
        ...newData,
        // Only set these on first touch (don't overwrite)
        landing_page: existing.landing_page || window.location.pathname,
        referrer: existing.referrer || referrer || undefined,
        first_touch: existing.first_touch || new Date().toISOString(),
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    }
  } catch (error) {
    console.error("[Attribution] Failed to capture:", error);
  }
}

/**
 * Get stored attribution data.
 */
export function getAttribution(): AttributionData {
  if (typeof window === "undefined") return {};

  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

/**
 * Clear stored attribution data.
 */
export function clearAttribution(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(STORAGE_KEY);
}

/**
 * Get attribution data formatted for GHL custom fields.
 * Returns array of { key, field_value } objects for non-empty values.
 */
export function getAttributionForGHL(): Array<{
  key: string;
  field_value: string;
}> {
  const data = getAttribution();
  const fields: Array<{ key: string; field_value: string }> = [];

  // Map to GHL custom field keys (you may need to create these in GHL first)
  const fieldMapping: Record<string, string> = {
    utm_source: "utm_source",
    utm_medium: "utm_medium",
    utm_campaign: "utm_campaign",
    utm_content: "utm_content",
    utm_term: "utm_term",
    fbclid: "fbclid",
    gclid: "gclid",
    ttclid: "ttclid",
    msclkid: "msclkid",
    landing_page: "landing_page",
    referrer: "referrer",
    first_touch: "first_touch",
  };

  for (const [key, ghlKey] of Object.entries(fieldMapping)) {
    const value = data[key as keyof AttributionData];
    if (value) {
      fields.push({ key: ghlKey, field_value: value });
    }
  }

  return fields;
}

