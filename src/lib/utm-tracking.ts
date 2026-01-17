/**
 * UTM & Click ID Tracking
 *
 * Captures and persists attribution data from URL parameters.
 * Stored in localStorage to persist across browser sessions (90+ day attribution window).
 *
 * Captures:
 * - UTM params: utm_source, utm_medium, utm_campaign, utm_content, utm_term
 * - Click IDs: fbclid (Meta), gclid (Google), ttclid (TikTok), msclkid (Microsoft)
 */

const STORAGE_KEY = "sb_attribution";
const ATTRIBUTION_EXPIRY_DAYS = 90;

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
  first_touch?: string; // ISO timestamp of first visit (first_seen_at)
  last_touch?: string; // ISO timestamp of most recent visit (last_seen_at)
}

interface StoredAttribution {
  data: AttributionData;
  expiresAt: number; // Unix timestamp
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
 * Capture attribution data from current URL and store in localStorage.
 * Uses a 90-day attribution window - data persists across browser sessions.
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

    const now = new Date().toISOString();

    // Always update last_touch on every visit
    // Only update other fields on first visit or when new params found
    if (isFirstVisit || hasNewParams) {
      const merged: AttributionData = {
        ...existing,
        ...newData,
        // Only set these on first touch (don't overwrite)
        landing_page: existing.landing_page || window.location.pathname,
        referrer: existing.referrer || referrer || undefined,
        first_touch: existing.first_touch || now,
        last_touch: now, // Always update
      };

      // Store with expiration timestamp (90 days from now)
      const stored: StoredAttribution = {
        data: merged,
        expiresAt: Date.now() + ATTRIBUTION_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } else {
      // Even if no new params, update last_touch timestamp
      const updated: AttributionData = {
        ...existing,
        last_touch: now,
      };
      const stored: StoredAttribution = {
        data: updated,
        expiresAt: Date.now() + ATTRIBUTION_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    }
  } catch (error) {
    console.error("[Attribution] Failed to capture:", error);
  }
}

/**
 * Get stored attribution data.
 * Returns empty object if data is expired or doesn't exist.
 */
export function getAttribution(): AttributionData {
  if (typeof window === "undefined") return {};

  try {
    const storedRaw = localStorage.getItem(STORAGE_KEY);
    if (!storedRaw) return {};

    const stored: StoredAttribution = JSON.parse(storedRaw);

    // Check if data has expired
    if (stored.expiresAt && Date.now() > stored.expiresAt) {
      localStorage.removeItem(STORAGE_KEY);
      return {};
    }

    // Handle legacy data format (direct AttributionData without wrapper)
    if (!stored.data && !stored.expiresAt) {
      // Migrate legacy sessionStorage format to new localStorage format
      const legacyData = stored as unknown as AttributionData;
      const migrated: StoredAttribution = {
        data: legacyData,
        expiresAt: Date.now() + ATTRIBUTION_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return legacyData;
    }

    return stored.data || {};
  } catch {
    return {};
  }
}

/**
 * Clear stored attribution data.
 */
export function clearAttribution(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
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

