import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import * as Sentry from "@sentry/nextjs";

// Custom field key mapping for GHL
const customFieldIds: Record<string, string> = {
  "contact.ksinterestlevel": "piZwpb6WiB7xehokjVHL",
  "contact.sleepchallenges": "v8LbgGuWJDAqscTPeS11",
  "contact.reasonsforinterest": "uMACKQQiDnfv7NG6pj8T",
  "contact.wellnessbudget": "sFHIAXD1FMc4n7gbTaCI",
  "contact.dayonebackinglikelihood": "nvbCoXpGl6QoeTTwC6c2",
  "contact.heardabout_us": "vRdUaTDucKWB7y1BF7GE",
  "contact.emailpreference": "JwhnRrHm0MKLOXZDG8Id",
  "contact.countryregion": "1aWypU3klwMOBlRj2xAt",
};

interface AttributionData {
  // INITIAL (First-Touch) - for affiliate credit
  initial_utm_source?: string;
  initial_utm_medium?: string;
  initial_utm_campaign?: string;
  initial_utm_content?: string; // AFFILIATE ID!
  initial_utm_term?: string;
  initial_fbclid?: string;
  initial_gclid?: string;
  initial_ttclid?: string;
  initial_msclkid?: string;
  // LATEST (Last-Touch)
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  gclid?: string;
  ttclid?: string;
  msclkid?: string;
  // Metadata
  landing_page?: string;
  referrer?: string;
  first_touch?: string;
}

interface SurveyPayload {
  email?: string;
  firstName: string;
  lastName?: string;
  phone?: string;
  attribution?: AttributionData;
  [key: string]: string | string[] | AttributionData | undefined;
}

// Type guard to check if a value is a survey field value (not AttributionData)
function isSurveyFieldValue(value: unknown): value is string | string[] {
  return typeof value === "string" || Array.isArray(value);
}

/**
 * Generate dynamic tags based on survey responses
 * Following GoHighLevel best practices:
 * - Kebab-case for consistency
 * - Prefixes for categorization (intent:, source:, etc.)
 * - Human-readable labels
 * - Actionable for automations
 */
function generateTags(data: SurveyPayload): string[] {
  const tags: string[] = [];

  // ============================================
  // BASE TAGS - Always applied
  // ============================================
  tags.push("vip");
  tags.push("vip-survey-complete");
  tags.push("early-access");
  tags.push("pre-launch");

  // ============================================
  // INTENT LEVEL TAGS
  // ============================================
  const intentLevel = data["contact.ksinterestlevel"] as string;
  if (intentLevel) {
    if (intentLevel === "Low Intent") {
      tags.push("intent:low");
      tags.push("nurture-sequence");
    } else if (intentLevel === "Medium Intent") {
      tags.push("intent:medium");
      tags.push("warm-lead");
    } else if (intentLevel === "High Intent") {
      tags.push("intent:high");
      tags.push("hot-lead");
      tags.push("priority-follow-up");
    }
  }

  // ============================================
  // SLEEP CHALLENGE TAGS (multi-select)
  // ============================================
  const challenges = data["contact.sleepchallenges"] as string[] | undefined;
  if (challenges && Array.isArray(challenges)) {
    if (challenges.includes("Difficulty falling asleep")) {
      tags.push("challenge:falling-asleep");
    }
    if (challenges.includes("Waking up at night")) {
      tags.push("challenge:night-waking");
    }
    if (challenges.includes("High stress or anxiety")) {
      tags.push("challenge:stress-anxiety");
      tags.push("stress-focused");
    }
    if (challenges.includes("EMF Sensitivity / Tech overload")) {
      tags.push("challenge:emf-sensitivity");
      tags.push("emf-focused");
    }
    if (challenges.includes("I just want deeper, restorative sleep")) {
      tags.push("challenge:deeper-sleep");
      tags.push("sleep-focused");
    }
    // Composite: Multiple challenges = complex needs
    if (challenges.length >= 3) {
      tags.push("multi-challenge");
      tags.push("high-need");
    }
  }

  // ============================================
  // INTEREST/MOTIVATION TAGS (multi-select)
  // ============================================
  const interests = data["contact.reasonsforinterest"] as string[] | undefined;
  if (interests && Array.isArray(interests)) {
    if (interests.includes("Improved sleep quality")) {
      tags.push("interest:sleep-quality");
    }
    if (interests.includes("EMF protection")) {
      tags.push("interest:emf-protection");
      tags.push("emf-buyer");
    }
    if (interests.includes("Stress reduction + relaxation")) {
      tags.push("interest:relaxation");
      tags.push("wellness-buyer");
    }
    if (interests.includes("Bio-electric grounding")) {
      tags.push("interest:grounding");
      tags.push("biohacker");
    }
    if (interests.includes("Immersive sound + vibration experience")) {
      tags.push("interest:vibroacoustic");
      tags.push("tech-enthusiast");
    }
    if (interests.includes("Creating a sleep sanctuary")) {
      tags.push("interest:sleep-sanctuary");
      tags.push("lifestyle-buyer");
    }
    // Composite: Interested in tech features
    const techInterests = [
      "EMF protection",
      "Bio-electric grounding",
      "Immersive sound + vibration experience",
    ];
    if (interests.filter((i) => techInterests.includes(i)).length >= 2) {
      tags.push("tech-forward");
    }
  }

  // ============================================
  // BUDGET TAGS
  // ============================================
  const budget = data["contact.wellnessbudget"] as string;
  if (budget) {
    if (budget === "<$299") {
      tags.push("budget:under-300");
      tags.push("price-sensitive");
    } else if (budget === "$300-$499") {
      tags.push("budget:300-499");
      tags.push("mid-budget");
    } else if (budget === "$500-$749") {
      tags.push("budget:500-749");
      tags.push("qualified-budget");
    } else if (budget === "$750-$999") {
      tags.push("budget:750-999");
      tags.push("high-value-prospect");
      tags.push("premium-buyer");
    } else if (budget === "$1000+") {
      tags.push("budget:1000-plus");
      tags.push("high-value-prospect");
      tags.push("premium-buyer");
      tags.push("whale");
    }
  }

  // ============================================
  // LAUNCH DAY BACKING TAGS
  // ============================================
  const backing = data["contact.dayonebackinglikelihood"] as string;
  if (backing) {
    if (backing === "Probably not") {
      tags.push("backing:unlikely");
      tags.push("long-term-nurture");
    } else if (backing === "Maybe") {
      tags.push("backing:maybe");
      tags.push("fence-sitter");
      tags.push("needs-convincing");
    } else if (backing === "Probably") {
      tags.push("backing:likely");
      tags.push("launch-candidate");
      tags.push("day-one-potential");
    } else if (backing === "Definitely") {
      tags.push("backing:definite");
      tags.push("launch-day-buyer");
      tags.push("founder-candidate");
      tags.push("vip-priority");
    }
  }

  // ============================================
  // DISCOVERY SOURCE TAGS
  // ============================================
  const source = data["contact.heardabout_us"] as string;
  if (source) {
    const sourceMap: Record<string, string[]> = {
      Instagram: ["source:instagram", "social-media-lead"],
      TikTok: ["source:tiktok", "social-media-lead"],
      Youtube: ["source:youtube", "video-lead", "social-media-lead"],
      "Referral / Friend": [
        "source:referral",
        "word-of-mouth",
        "referred-lead",
      ],
      Search: ["source:search", "organic-search", "high-intent-search"],
      Other: ["source:other"],
    };
    if (sourceMap[source]) {
      tags.push(...sourceMap[source]);
    }
  }

  // ============================================
  // EMAIL PREFERENCE TAGS
  // ============================================
  const emailPref = data["contact.emailpreference"] as string;
  if (emailPref) {
    if (emailPref === "Big announcements only") {
      tags.push("email-pref:announcements-only");
      tags.push("low-frequency");
    } else if (emailPref === "Monthly updates") {
      tags.push("email-pref:monthly");
      tags.push("medium-frequency");
    } else if (emailPref === "All updates (I love this stuff!)") {
      tags.push("email-pref:all-updates");
      tags.push("high-frequency");
      tags.push("engaged-subscriber");
      tags.push("super-fan");
    }
  }

  // ============================================
  // REGION TAGS
  // ============================================
  const region = data["contact.countryregion"] as string;
  if (region) {
    const regionMap: Record<string, string[]> = {
      USA: ["region:usa", "domestic", "us-shipping"],
      Canada: ["region:canada", "domestic", "canada-shipping"],
      UK: ["region:uk", "international", "uk-shipping"],
      EU: ["region:eu", "international", "eu-shipping"],
      Other: ["region:other", "international"],
    };
    if (regionMap[region]) {
      tags.push(...regionMap[region]);
    }
  }

  // ============================================
  // SMS/PHONE TAGS
  // ============================================
  if (data.phone && data.phone.trim() !== "") {
    tags.push("sms-opt-in");
    tags.push("sms-priority");
    tags.push("phone-collected");
    tags.push("multi-channel");
  }

  // ============================================
  // COMPOSITE/SCORING TAGS
  // Based on multiple factors
  // ============================================

  // Qualified Lead: High intent + Good budget + Likely to back
  const isHighIntent = intentLevel === "High Intent";
  const hasGoodBudget = ["$500-$749", "$750-$999", "$1000+"].includes(budget);
  const likelyToBuy = ["Probably", "Definitely"].includes(backing);

  if (isHighIntent && hasGoodBudget && likelyToBuy) {
    tags.push("qualified-lead");
    tags.push("sales-ready");
  }

  // Founder Circle Candidate: Highest tier prospects
  if (
    intentLevel === "High Intent" &&
    backing === "Definitely" &&
    ["$750-$999", "$1000+"].includes(budget)
  ) {
    tags.push("founder-circle");
    tags.push("tier-1-prospect");
  }

  // Engaged Prospect: Shows multiple signs of engagement
  const engagementSignals = [
    emailPref === "All updates (I love this stuff!)",
    backing === "Definitely",
    intentLevel === "High Intent",
    data.phone && data.phone.trim() !== "",
  ].filter(Boolean).length;

  if (engagementSignals >= 3) {
    tags.push("highly-engaged");
    tags.push("brand-advocate-potential");
  }

  // At-Risk: Needs nurturing
  if (intentLevel === "Low Intent" || backing === "Probably not") {
    tags.push("needs-nurturing");
    if (hasGoodBudget) {
      tags.push("budget-qualified-cold");
    }
  }

  // ============================================
  // TIMESTAMP TAG
  // ============================================
  const now = new Date();
  const monthYear = `${now
    .toLocaleString("en-US", { month: "short" })
    .toLowerCase()}-${now.getFullYear()}`;
  tags.push(`cohort:${monthYear}`);

  return Array.from(new Set(tags)); // Remove duplicates
}

export async function POST(request: NextRequest) {
  try {
    const body: SurveyPayload = await request.json();
    const {
      email,
      firstName,
      lastName,
      phone,
      attribution,
      ...customFieldValues
    } = body;

    // Validate required fields - only firstName is required for VIP survey
    // Email should already be captured in a previous step
    if (!firstName) {
      return NextResponse.json(
        { success: false, message: "First name is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOHIGHLEVEL_API_KEY;
    const locationId = process.env.GOHIGHLEVEL_LOCATION_ID;

    if (!apiKey || !locationId) {
      throw new Error("GoHighLevel API configuration is missing");
    }

    // Format custom fields for GHL API
    // GHL expects customFields as an array of { id, field_value } objects
    // Using 'key' format for text-based custom fields (UTM attribution)
    const customFields: Array<{
      id?: string;
      key?: string;
      field_value: string | string[];
    }> = [];

    for (const [fieldKey, value] of Object.entries(customFieldValues)) {
      const fieldId = customFieldIds[fieldKey];
      if (fieldId && value && isSurveyFieldValue(value)) {
        // For checkbox fields (arrays), join with comma
        const fieldValue = Array.isArray(value) ? value.join(", ") : value;
        customFields.push({ id: fieldId, field_value: fieldValue });
      }
    }

    // Add attribution data as custom fields (using key-based approach)
    // These will be created in GHL if they don't exist
    // IMPORTANT: Includes both INITIAL (first-touch for affiliate credit) and LATEST (last-touch)
    if (attribution) {
      const attributionFieldMap: Record<keyof AttributionData, string> = {
        // INITIAL (First-Touch) - for affiliate credit
        initial_utm_source: "initial_utm_source",
        initial_utm_medium: "initial_utm_medium",
        initial_utm_campaign: "initial_utm_campaign",
        initial_utm_content: "initial_utm_content", // AFFILIATE ID!
        initial_utm_term: "initial_utm_term",
        initial_fbclid: "initial_fbclid",
        initial_gclid: "initial_gclid",
        initial_ttclid: "initial_ttclid",
        initial_msclkid: "initial_msclkid",
        // LATEST (Last-Touch)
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

      for (const [key, ghlKey] of Object.entries(attributionFieldMap)) {
        const value = attribution[key as keyof AttributionData];
        if (value) {
          customFields.push({ key: ghlKey, field_value: value });
        }
      }
    }

    // Generate dynamic tags based on survey responses
    const tags = generateTags(body);

    let existingContact = null;
    let contactId: string;

    // Search for existing contact by email OR phone
    const searchParams: Record<string, string> = { locationId };
    if (email) searchParams.email = email;
    if (phone) searchParams.phone = phone;

    if (email || phone) {
      try {
        const searchResponse = await axios.get(
          `https://services.leadconnectorhq.com/contacts/search/duplicate`,
          {
            params: searchParams,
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
        // Contact not found, will create new one
      }
    }

    // Helper function to update an existing contact
    const updateContact = async (id: string, skipPhone = false) => {
      const updatePayload: Record<string, unknown> = {
        firstName,
        customFields,
        tags,
      };
      if (lastName) updatePayload.lastName = lastName;
      // Add phone if provided and not the cause of a duplicate
      if (phone && !skipPhone) updatePayload.phone = phone;

      await axios.put(
        `https://services.leadconnectorhq.com/contacts/${id}`,
        updatePayload,
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            Version: "2021-07-28",
          },
          timeout: 10000,
        }
      );
      return id;
    };

    if (existingContact) {
      contactId = await updateContact(existingContact.id);
    } else {
      // Try to create new contact
      const createPayload: Record<string, unknown> = {
        locationId,
        firstName,
        customFields,
        source: "VIP Survey",
        tags,
      };
      if (lastName) createPayload.lastName = lastName;
      if (email) createPayload.email = email;
      if (phone) createPayload.phone = phone;

      try {
        const createResponse = await axios.post(
          `https://services.leadconnectorhq.com/contacts/`,
          createPayload,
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
      } catch (createError) {
        // Handle duplicate contact error from GHL
        if (
          axios.isAxiosError(createError) &&
          createError.response?.status === 400
        ) {
          const errorData = createError.response.data;

          // Check if it's a duplicate error with contactId in meta
          if (errorData?.meta?.contactId) {
            console.log(
              `Duplicate contact found (${errorData.meta.matchingField}), updating instead:`,
              errorData.meta.contactId
            );
            // Skip phone update only if phone caused the duplicate
            const skipPhone = errorData.meta.matchingField === "phone";
            contactId = await updateContact(errorData.meta.contactId, skipPhone);
          } else {
            // Not a duplicate error, re-throw
            throw createError;
          }
        } else {
          throw createError;
        }
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Survey submitted successfully",
        contactId,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error submitting survey:", error);

    // Report to Sentry
    Sentry.captureException(error, {
      tags: { api: "survey" },
      extra: {
        isAxiosError: axios.isAxiosError(error),
        responseData: axios.isAxiosError(error)
          ? error.response?.data
          : undefined,
        responseStatus: axios.isAxiosError(error)
          ? error.response?.status
          : undefined,
      },
    });

    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message;
      const status = error.response?.status;
      const ghlError = error.response?.data;
      console.error(`GHL API Error (${status}):`, ghlError);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to submit survey",
          // Include error details for debugging (safe for production - no PII)
          debug: {
            status,
            ghlMessage: message,
            ghlError:
              typeof ghlError === "object"
                ? JSON.stringify(ghlError)
                : ghlError,
          },
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred",
        debug: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
