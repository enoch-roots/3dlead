import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { z } from "zod";

// Simple email-only schema
const emailCaptureSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  source: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, source, tags } = emailCaptureSchema.parse(body);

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
      // Create new contact with just email
      const createResponse = await axios.post(
        `https://services.leadconnectorhq.com/contacts/`,
        {
          locationId,
          email,
          source: source || "Email Capture",
          tags: tags || ["early-access"],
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

    // Handle Zod validation errors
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

    // Handle Axios errors
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message;
      console.error("GHL API Error:", error.response?.data);

      return NextResponse.json(
        {
          success: false,
          message: "Something went wrong. Please try again.",
          error: process.env.NODE_ENV === "development" ? message : undefined,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred. Please try again.",
      },
      { status: 500 }
    );
  }
}

