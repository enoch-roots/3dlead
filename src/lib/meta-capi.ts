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

/**
 * Send Lead event for email capture
 */
export async function trackLeadEvent(params: {
  email: string;
  sourceUrl: string;
  clientIp?: string;
  userAgent?: string;
  fbc?: string;
  fbp?: string;
  eventId?: string; // Must match browser Pixel eventID for deduplication
}): Promise<boolean> {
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
    customData: {
      lead_type: "email_waitlist",
      content_name: "Sound Blanket Early Access",
    },
    eventId: params.eventId,
  });
}


