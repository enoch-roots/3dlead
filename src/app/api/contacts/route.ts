import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
  const apiKey = process.env.GOHIGHLEVEL_API_KEY;
  const locationId = process.env.GOHIGHLEVEL_LOCATION_ID;

  if (!apiKey || !locationId) {
    return NextResponse.json(
      { error: "GHL not configured" },
      { status: 500 }
    );
  }

  try {
    // Use LeadConnector v2 API for searching contacts
    const response = await axios.post(
      `https://services.leadconnectorhq.com/contacts/search`,
      {
        locationId,
        // Get all contacts, sorted by most recent
        pageLimit: 100,
        sort: [{ field: "dateAdded", direction: "desc" }],
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Version: "2021-07-28",
        },
        timeout: 15000,
      }
    );

    return NextResponse.json({
      contacts: response.data.contacts || [],
      total: response.data.total || 0,
    });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message;
      const status = error.response?.status || 500;
      console.error("[Contacts API] GHL Error:", message, error.response?.data);
      return NextResponse.json(
        { error: `GHL API Error: ${message}` },
        { status }
      );
    }
    console.error("[Contacts API] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch contacts" },
      { status: 500 }
    );
  }
}

