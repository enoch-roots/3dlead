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
  // INITIAL UTM Parameters (first-touch, never overwritten - for affiliate credit)
  initial_utm_source?: string;
  initial_utm_medium?: string;
  initial_utm_campaign?: string;
  initial_utm_content?: string; // IMPORTANT: Affiliate ID lives here
  initial_utm_term?: string;

  // LATEST UTM Parameters (last-touch, always updated)
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;

  // Platform Click IDs (initial - first touch)
  initial_fbclid?: string;
  initial_gclid?: string;
  initial_ttclid?: string;
  initial_msclkid?: string;

  // Platform Click IDs (latest - last touch)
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
 * 
 * FIRST-TOUCH ATTRIBUTION:
 * - initial_utm_* fields are set ONCE and never overwritten
 * - This is critical for affiliate tracking (QR codes, referral links)
 * 
 * LAST-TOUCH ATTRIBUTION:
 * - utm_* fields (without initial_) are always updated with latest values
 * - Useful for understanding the conversion path
 */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;

  try {
    const url = new URL(window.location.href);
    const now = new Date().toISOString();

    // Extract tracked params from URL
    const urlParams: Partial<Record<typeof TRACKED_PARAMS[number], string>> = {};
    let hasNewParams = false;

    for (const param of TRACKED_PARAMS) {
      const value = url.searchParams.get(param);
      if (value) {
        urlParams[param] = value;
        hasNewParams = true;
      }
    }

    // Get existing data (if any)
    const existing = getAttribution();
    const isFirstVisit = !existing.first_touch;

    // Clean up referrer (remove your own domain, keep external only)
    let referrer = document.referrer;
    try {
      if (referrer) {
        const referrerHost = new URL(referrer).hostname;
        const currentHost = window.location.hostname;
        if (referrerHost === currentHost) {
          referrer = existing.referrer || "";
        }
      }
    } catch {
      referrer = "";
    }

    // Build merged attribution data
    const merged: AttributionData = {
      ...existing,

      // ========================================
      // INITIAL (First-Touch) - NEVER overwrite
      // ========================================
      initial_utm_source: existing.initial_utm_source || urlParams.utm_source,
      initial_utm_medium: existing.initial_utm_medium || urlParams.utm_medium,
      initial_utm_campaign: existing.initial_utm_campaign || urlParams.utm_campaign,
      initial_utm_content: existing.initial_utm_content || urlParams.utm_content, // Affiliate ID!
      initial_utm_term: existing.initial_utm_term || urlParams.utm_term,
      initial_fbclid: existing.initial_fbclid || urlParams.fbclid,
      initial_gclid: existing.initial_gclid || urlParams.gclid,
      initial_ttclid: existing.initial_ttclid || urlParams.ttclid,
      initial_msclkid: existing.initial_msclkid || urlParams.msclkid,

      // ========================================
      // LATEST (Last-Touch) - Always update if present
      // ========================================
      utm_source: urlParams.utm_source || existing.utm_source,
      utm_medium: urlParams.utm_medium || existing.utm_medium,
      utm_campaign: urlParams.utm_campaign || existing.utm_campaign,
      utm_content: urlParams.utm_content || existing.utm_content,
      utm_term: urlParams.utm_term || existing.utm_term,
      fbclid: urlParams.fbclid || existing.fbclid,
      gclid: urlParams.gclid || existing.gclid,
      ttclid: urlParams.ttclid || existing.ttclid,
      msclkid: urlParams.msclkid || existing.msclkid,

      // ========================================
      // Metadata - First touch preserved
      // ========================================
      landing_page: existing.landing_page || window.location.pathname,
      referrer: existing.referrer || referrer || undefined,
      first_touch: existing.first_touch || now,
      last_touch: now, // Always update
    };

    // Only write if first visit or new params found
    if (isFirstVisit || hasNewParams) {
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
 * 
 * IMPORTANT: Includes both initial (first-touch) and latest (last-touch) values.
 * Use initial_utm_content for affiliate credit!
 */
export function getAttributionForGHL(): Array<{
  key: string;
  field_value: string;
}> {
  const data = getAttribution();
  const fields: Array<{ key: string; field_value: string }> = [];

  // Map to GHL custom field keys (you may need to create these in GHL first)
  const fieldMapping: Record<string, string> = {
    // Initial (First-Touch) - for affiliate credit
    initial_utm_source: "initial_utm_source",
    initial_utm_medium: "initial_utm_medium",
    initial_utm_campaign: "initial_utm_campaign",
    initial_utm_content: "initial_utm_content", // AFFILIATE ID
    initial_utm_term: "initial_utm_term",
    initial_fbclid: "initial_fbclid",
    initial_gclid: "initial_gclid",
    initial_ttclid: "initial_ttclid",
    initial_msclkid: "initial_msclkid",

    // Latest (Last-Touch) - for conversion path analysis
    utm_source: "utm_source",
    utm_medium: "utm_medium",
    utm_campaign: "utm_campaign",
    utm_content: "utm_content",
    utm_term: "utm_term",
    fbclid: "fbclid",
    gclid: "gclid",
    ttclid: "ttclid",
    msclkid: "msclkid",

    // Metadata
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

