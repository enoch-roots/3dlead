/**
 * Meta Conversions API (CAPI) - Server-side event tracking
 *
 * Setup:
 * 1. Go to Meta Business Settings → Events Manager → Your Pixel
 * 2. Settings → Conversions API → Generate Access Token
 * 3. Add to .env.local: META_CAPI_ACCESS_TOKEN=your_token_here
 *
 * Docs: https://developers.facebook.com/docs/marketing-api/conversions-api
 */

import crypto from "crypto";

const META_PIXEL_ID = "866059692847691";
const META_CAPI_URL = `https://graph.facebook.com/v18.0/${META_PIXEL_ID}/events`;

interface UserData {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  clientIpAddress?: string;
  clientUserAgent?: string;
  fbc?: string; // Facebook click ID (from _fbc cookie)
  fbp?: string; // Facebook browser ID (from _fbp cookie)
}

interface EventData {
  eventName: "Lead" | "CompleteRegistration" | "ViewContent" | "Purchase";
  eventSourceUrl: string;
  userData: UserData;
  customData?: Record<string, unknown>;
  eventId?: string; // For deduplication with browser Pixel
}

/**
 * Hash data for Meta CAPI (SHA-256, lowercase)
 */
function hashData(data: string): string {
  return crypto
    .createHash("sha256")
    .update(data.toLowerCase().trim())
    .digest("hex");
}

/**
 * Send event to Meta Conversions API
 * Returns true if successful, false if skipped (no token) or failed
 */
export async function sendMetaConversionEvent(
  eventData: EventData
): Promise<boolean> {
  // Skip all analytics in development
  if (process.env.NODE_ENV === "development") {
    console.log("[Meta CAPI] Skipped - development mode");
    return false;
  }

  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

  // Skip if no token configured (graceful degradation)
  if (!accessToken) {
    console.log(
      "[Meta CAPI] Skipped - META_CAPI_ACCESS_TOKEN not configured"
    );
    return false;
  }

  const { eventName, eventSourceUrl, userData, customData, eventId } = eventData;

  // Build user_data object with hashed PII
  const hashedUserData: Record<string, string> = {};

  if (userData.email) {
    hashedUserData.em = hashData(userData.email);
  }
  if (userData.phone) {
    // Remove non-digits and hash
    const cleanPhone = userData.phone.replace(/\D/g, "");
    hashedUserData.ph = hashData(cleanPhone);
  }
  if (userData.firstName) {
    hashedUserData.fn = hashData(userData.firstName);
  }
  if (userData.lastName) {
    hashedUserData.ln = hashData(userData.lastName);
  }
  if (userData.clientIpAddress) {
    hashedUserData.client_ip_address = userData.clientIpAddress;
  }
  if (userData.clientUserAgent) {
    hashedUserData.client_user_agent = userData.clientUserAgent;
  }
  if (userData.fbc) {
    hashedUserData.fbc = userData.fbc;
  }
  if (userData.fbp) {
    hashedUserData.fbp = userData.fbp;
  }

  const payload = {
    data: [
      {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_source_url: eventSourceUrl,
        action_source: "website",
        user_data: hashedUserData,
        ...(customData && { custom_data: customData }),
        // event_id must match browser Pixel's eventID for deduplication
        ...(eventId && { event_id: eventId }),
      },
    ],
    // Test mode - uncomment to verify events without affecting production data
    // test_event_code: "TEST12345",
  };

  try {
    const response = await fetch(`${META_CAPI_URL}?access_token=${accessToken}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("[Meta CAPI] Error:", result);
      return false;
    }

    console.log("[Meta CAPI] Success:", eventName, result);
    return true;
  } catch (error) {
    console.error("[Meta CAPI] Request failed:", error);
    return false;
  }
}

interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  gclid?: string;
  ttclid?: string;
  msclkid?: string;
  landing_page?: string;
  referrer?: string;
}

/**
 * Send Lead event for email capture
 * Includes UTM attribution data in custom_data for better ad attribution
 */
export async function trackLeadEvent(params: {
  email: string;
  sourceUrl: string;
  clientIp?: string;
  userAgent?: string;
  fbc?: string;
  fbp?: string;
  eventId?: string; // Must match browser Pixel eventID for deduplication
  attribution?: AttributionData;
}): Promise<boolean> {
  // Build custom_data with attribution info for Meta's attribution model
  const customData: Record<string, unknown> = {
    lead_type: "email_waitlist",
    content_name: "Sound Blanket Early Access",
  };

  // Add attribution data if available
  // These fields help Meta match conversions to ad campaigns
  if (params.attribution) {
    if (params.attribution.utm_source) {
      customData.utm_source = params.attribution.utm_source;
    }
    if (params.attribution.utm_medium) {
      customData.utm_medium = params.attribution.utm_medium;
    }
    if (params.attribution.utm_campaign) {
      customData.utm_campaign = params.attribution.utm_campaign;
    }
    if (params.attribution.utm_content) {
      customData.utm_content = params.attribution.utm_content;
    }
    if (params.attribution.utm_term) {
      customData.utm_term = params.attribution.utm_term;
    }
    if (params.attribution.landing_page) {
      customData.landing_page = params.attribution.landing_page;
    }
    if (params.attribution.referrer) {
      customData.referrer = params.attribution.referrer;
    }
    // Click IDs help with cross-platform attribution
    if (params.attribution.gclid) {
      customData.gclid = params.attribution.gclid;
    }
    if (params.attribution.ttclid) {
      customData.ttclid = params.attribution.ttclid;
    }
    if (params.attribution.msclkid) {
      customData.msclkid = params.attribution.msclkid;
    }
  }

  return sendMetaConversionEvent({
    eventName: "Lead",
    eventSourceUrl: params.sourceUrl,
    userData: {
      email: params.email,
      clientIpAddress: params.clientIp,
      clientUserAgent: params.userAgent,
      fbc: params.fbc,
      fbp: params.fbp,
    },
    customData,
    eventId: params.eventId,
  });
}


