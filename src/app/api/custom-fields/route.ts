import { NextResponse } from "next/server";
import { fetchCustomFields } from "@/lib/gohighlevel";

export async function GET() {
  try {
    // Fetch custom fields (uses private integration API key only)
    const customFields = await fetchCustomFields();

    return NextResponse.json(
      {
        success: true,
        customFields,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching custom fields:", error);

    // Handle GoHighLevel API errors
    if (error instanceof Error) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch custom fields.",
          error:
            process.env.NODE_ENV === "development" ? error.message : undefined,
        },
        { status: 500 }
      );
    }

    // Generic error response
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred.",
      },
      { status: 500 }
    );
  }
}
