import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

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

interface SurveyPayload {
  email?: string;
  firstName: string;
  lastName?: string;
  [key: string]: string | string[] | undefined;
}

export async function POST(request: NextRequest) {
  try {
    const body: SurveyPayload = await request.json();
    const { email, firstName, lastName, ...customFieldValues } = body;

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
    const customFields: Array<{ id: string; field_value: string | string[] }> = [];

    for (const [fieldKey, value] of Object.entries(customFieldValues)) {
      const fieldId = customFieldIds[fieldKey];
      if (fieldId && value) {
        // For checkbox fields (arrays), join with comma
        const fieldValue = Array.isArray(value) ? value.join(", ") : value;
        customFields.push({ id: fieldId, field_value: fieldValue });
      }
    }

    let existingContact = null;
    let contactId: string;

    // If email provided, try to find existing contact
    if (email) {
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
    }

    if (existingContact) {
      // Update existing contact
      const updatePayload: Record<string, unknown> = {
        firstName,
        customFields,
      };
      if (lastName) updatePayload.lastName = lastName;

      const updateResponse = await axios.put(
        `https://services.leadconnectorhq.com/contacts/${existingContact.id}`,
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
      contactId = updateResponse.data?.contact?.id || existingContact.id;
    } else {
      // Create new contact
      const createPayload: Record<string, unknown> = {
        locationId,
        firstName,
        customFields,
        source: "VIP Survey",
        tags: ["vip-survey", "early-access"],
      };
      if (lastName) createPayload.lastName = lastName;
      if (email) createPayload.email = email;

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

    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message;
      const status = error.response?.status;
      console.error(`GHL API Error (${status}):`, error.response?.data);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to submit survey",
          error: process.env.NODE_ENV === "development" ? `${status}: ${message}` : undefined,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred",
        error: process.env.NODE_ENV === "development" && error instanceof Error ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}

