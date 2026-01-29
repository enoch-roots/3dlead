import { NextResponse } from "next/server";
import axios from "axios";

interface GHLContact {
  id: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  dateAdded?: string;
  tags?: string[];
  customFields?: Array<{ id: string; value?: string; field_value?: string }>;
}

interface GHLSearchResponse {
  contacts: GHLContact[];
  total?: number;
  meta?: {
    total?: number;
    nextPageUrl?: string;
    startAfterId?: string;
  };
}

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
    const allContacts: GHLContact[] = [];
    let pageNum = 1;
    const maxPages = 30; // Safety limit (up to 3000 contacts)
    let hasMore = true;

    // Paginate through all contacts using page number
    while (hasMore && pageNum <= maxPages) {
      const response = await axios.post<GHLSearchResponse>(
        `https://services.leadconnectorhq.com/contacts/search`,
        {
          locationId,
          page: pageNum,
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

      const contacts = response.data.contacts || [];
      allContacts.push(...contacts);

      console.log(`[Contacts API] Fetched page ${pageNum}: ${contacts.length} contacts (total so far: ${allContacts.length})`);

      // Check if there are more pages
      if (contacts.length < 100) {
        hasMore = false;
      } else {
        pageNum++;
      }
    }

    console.log(`[Contacts API] Total contacts fetched: ${allContacts.length} in ${pageNum} pages`);

    return NextResponse.json({
      contacts: allContacts,
      total: allContacts.length,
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

