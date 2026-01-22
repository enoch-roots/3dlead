import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { z } from "zod";
import * as Sentry from "@sentry/nextjs";
import { trackLeadEvent } from "@/lib/meta-capi";

// Attribution data schema - includes both INITIAL (first-touch) and LATEST (last-touch)
const attributionSchema = z.object({
  // INITIAL (First-Touch) - for affiliate credit, never overwritten
  initial_utm_source: z.string().optional(),
  initial_utm_medium: z.string().optional(),
  initial_utm_campaign: z.string().optional(),
  initial_utm_content: z.string().optional(), // AFFILIATE ID!
  initial_utm_term: z.string().optional(),
  initial_fbclid: z.string().optional(),
  initial_gclid: z.string().optional(),
  initial_ttclid: z.string().optional(),
  initial_msclkid: z.string().optional(),
  // LATEST (Last-Touch) - always updated
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
  utm_content: z.string().optional(),
  utm_term: z.string().optional(),
  fbclid: z.string().optional(),
  gclid: z.string().optional(),
  ttclid: z.string().optional(),
  msclkid: z.string().optional(),
  // Metadata
  landing_page: z.string().optional(),
  referrer: z.string().optional(),
  first_touch: z.string().optional(),
  last_touch: z.string().optional(),
}).optional();

// Email capture schema
const emailCaptureSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  source: z.string().optional(),
  tags: z.array(z.string()).optional(),
  // Optional: Facebook cookie IDs for better attribution
  fbc: z.string().optional(),
  fbp: z.string().optional(),
  // Event ID for Pixel + CAPI deduplication
  eventId: z.string().optional(),
  // UTM params and click IDs
  attribution: attributionSchema,
  // Page where form was submitted
  pageSubmittedFrom: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, source, tags, fbc, fbp, eventId, attribution, pageSubmittedFrom } = emailCaptureSchema.parse(body);

    // Get request metadata for CAPI
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";
    const referer = request.headers.get("referer") || "https://soundblanket.io";

    const apiKey = process.env.GOHIGHLEVEL_API_KEY;
    const locationId = process.env.GOHIGHLEVEL_LOCATION_ID;

    if (!apiKey || !locationId) {
      throw new Error("GoHighLevel API configuration is missing");
    }

    // Check if contact already exists
    let existingContact = null;
    try {
      const searchResponse = await axios.get(
        `https://services.leadconnectorhq.com/contacts/search/duplicate`,
        {
          params: {
            locationId,
            email,
          },
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            Version: "2021-07-28",
          },
          timeout: 10000,
        }
      );
      existingContact = searchResponse.data?.contact;
    } catch {
      // Contact doesn't exist, that's fine
    }

    let contactId: string;

    if (existingContact) {
      // Contact exists - just return success (don't update, they're already in)
      contactId = existingContact.id;
    } else {
      // Build custom fields from attribution data
      const customFields: Array<{ key: string; field_value: string }> = [];

      // ===========================================
      // DERIVED FIELDS (computed from INITIAL/first-touch fields)
      // ===========================================
      
      // traffic_platform: Which platform did they FIRST come from?
      const deriveTrafficPlatform = (): string => {
        if (attribution?.initial_ttclid) return "TikTok";
        if (attribution?.initial_fbclid) return "Meta";
        if (attribution?.initial_gclid) return "Google";
        if (attribution?.initial_msclkid) return "Microsoft";
        if (attribution?.initial_utm_source) return attribution.initial_utm_source;
        return "Direct";
      };

      // traffic_type: Paid or Organic? (based on first touch)
      const deriveTrafficType = (): string => {
        // Any click ID = paid traffic
        if (attribution?.initial_fbclid || attribution?.initial_gclid || attribution?.initial_ttclid || attribution?.initial_msclkid) {
          return "Paid";
        }
        // Check utm_medium for "paid" keyword
        if (attribution?.initial_utm_medium?.toLowerCase().includes("paid")) {
          return "Paid";
        }
        return "Organic";
      };

      // Map attribution data to GHL custom fields
      const fieldMap: Record<string, string | undefined> = {
        // ===========================================
        // INITIAL (First-Touch) - for affiliate credit
        // These should NEVER be overwritten in GHL!
        // ===========================================
        initial_utm_source: attribution?.initial_utm_source,
        initial_utm_medium: attribution?.initial_utm_medium,
        initial_utm_campaign: attribution?.initial_utm_campaign,
        initial_utm_content: attribution?.initial_utm_content, // AFFILIATE ID!
        initial_utm_term: attribution?.initial_utm_term,
        initial_fbclid: attribution?.initial_fbclid,
        initial_gclid: attribution?.initial_gclid,
        initial_ttclid: attribution?.initial_ttclid,
        initial_msclkid: attribution?.initial_msclkid,

        // ===========================================
        // LATEST (Last-Touch) - for conversion path
        // ===========================================
        utm_source: attribution?.utm_source,
        utm_medium: attribution?.utm_medium,
        utm_campaign: attribution?.utm_campaign,
        utm_content: attribution?.utm_content,
        utm_term: attribution?.utm_term,
        fbclid: attribution?.fbclid,
        gclid: attribution?.gclid,
        ttclid: attribution?.ttclid,
        msclkid: attribution?.msclkid,

        // Context
        landing_page: attribution?.landing_page,
        referrer: attribution?.referrer,
        first_touch: attribution?.first_touch,
        // Submission metadata
        page_submitted_from: pageSubmittedFrom,
        email_submitted_at: new Date().toISOString(),
        // Derived fields (based on first-touch)
        traffic_platform: deriveTrafficPlatform(),
        traffic_type: deriveTrafficType(),
      };

      for (const [key, value] of Object.entries(fieldMap)) {
        if (value) {
          customFields.push({ key, field_value: value });
        }
      }

      // Create new contact with email and attribution data
      const createResponse = await axios.post(
        `https://services.leadconnectorhq.com/contacts/`,
        {
          locationId,
          email,
          source: source || "Email Capture",
          tags: tags || ["early-access"],
          ...(customFields.length > 0 && { customFields }),
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            Version: "2021-07-28",
          },
          timeout: 10000,
        }
      );
      contactId = createResponse.data?.contact?.id;
    }

    // Send server-side Meta CAPI event (non-blocking)
    // This runs in parallel and won't delay the response
    // Include attribution data for better ad attribution in Meta
    trackLeadEvent({
      email,
      sourceUrl: referer,
      clientIp,
      userAgent,
      fbc,
      fbp,
      eventId, // Same ID as browser pixel for deduplication
      attribution: attribution ? {
        utm_source: attribution.utm_source,
        utm_medium: attribution.utm_medium,
        utm_campaign: attribution.utm_campaign,
        utm_content: attribution.utm_content,
        utm_term: attribution.utm_term,
        fbclid: attribution.fbclid,
        gclid: attribution.gclid,
        ttclid: attribution.ttclid,
        msclkid: attribution.msclkid,
        landing_page: attribution.landing_page,
        referrer: attribution.referrer,
      } : undefined,
    }).catch((err) => {
      // Log but don't fail the request if CAPI fails
      console.error("[Meta CAPI] Failed to send Lead event:", err);
    });

    return NextResponse.json(
      {
        success: true,
        message: "You're on the list!",
        contactId,
        isNew: !existingContact,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error capturing email:", error);

    // Handle Zod validation errors (don't report to Sentry - user error)
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address",
          errors: error.errors,
        },
        { status: 400 }
      );
    }

    // Report to Sentry
    Sentry.captureException(error, {
      tags: { api: "email-capture" },
      extra: {
        isAxiosError: axios.isAxiosError(error),
        responseData: axios.isAxiosError(error) ? error.response?.data : undefined,
        responseStatus: axios.isAxiosError(error) ? error.response?.status : undefined,
      },
    });

    // Handle Axios errors
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message;
      console.error("GHL API Error:", error.response?.data);

      return NextResponse.json(
        {
          success: false,
          message: "Something went wrong. Please try again.",
          debug: {
            status: error.response?.status,
            ghlMessage: message,
          },
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred. Please try again.",
        debug: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

