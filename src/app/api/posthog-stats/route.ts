import { NextResponse } from "next/server";

/**
 * Fetch pageview and event counts from PostHog API
 * 
 * Required env vars:
 * - POSTHOG_PERSONAL_API_KEY: Personal API key from PostHog settings
 * - POSTHOG_PROJECT_ID: Your PostHog project ID (number)
 */

const POSTHOG_HOST = "https://us.posthog.com";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const days = parseInt(searchParams.get("days") || "30", 10);

  const apiKey = process.env.POSTHOG_PERSONAL_API_KEY;
  const projectId = process.env.POSTHOG_PROJECT_ID;

  if (!apiKey || !projectId) {
    return NextResponse.json(
      { 
        error: "PostHog API not configured",
        message: "Add POSTHOG_PERSONAL_API_KEY and POSTHOG_PROJECT_ID to your environment variables",
        manual: true 
      },
      { status: 200 } // Return 200 so the UI can handle this gracefully
    );
  }

  try {
    // Calculate date range
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const dateAfter = startDate.toISOString().split("T")[0];
    const dateBefore = endDate.toISOString().split("T")[0];

    // Query for pageviews using HogQL
    const pageviewQuery = {
      kind: "HogQLQuery",
      query: `
        SELECT count() as count
        FROM events
        WHERE event = '$pageview'
        AND timestamp >= toDateTime('${dateAfter}')
        AND timestamp <= toDateTime('${dateBefore} 23:59:59')
      `,
    };

    // Query for email_submitted events
    const emailQuery = {
      kind: "HogQLQuery",
      query: `
        SELECT count() as count
        FROM events
        WHERE event = 'email_submitted'
        AND timestamp >= toDateTime('${dateAfter}')
        AND timestamp <= toDateTime('${dateBefore} 23:59:59')
      `,
    };

    // Query for vip_survey_completed events
    const vipQuery = {
      kind: "HogQLQuery",
      query: `
        SELECT count() as count
        FROM events
        WHERE event = 'vip_survey_completed'
        AND timestamp >= toDateTime('${dateAfter}')
        AND timestamp <= toDateTime('${dateBefore} 23:59:59')
      `,
    };

    // Execute all queries in parallel
    const [pageviewRes, emailRes, vipRes] = await Promise.all([
      fetch(`${POSTHOG_HOST}/api/projects/${projectId}/query`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ query: pageviewQuery }),
      }),
      fetch(`${POSTHOG_HOST}/api/projects/${projectId}/query`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ query: emailQuery }),
      }),
      fetch(`${POSTHOG_HOST}/api/projects/${projectId}/query`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ query: vipQuery }),
      }),
    ]);

    if (!pageviewRes.ok || !emailRes.ok || !vipRes.ok) {
      const errorText = await pageviewRes.text();
      console.error("[PostHog API Error]", errorText);
      return NextResponse.json(
        { error: "PostHog API error", details: errorText, manual: true },
        { status: 200 }
      );
    }

    const pageviewData = await pageviewRes.json();
    const emailData = await emailRes.json();
    const vipData = await vipRes.json();

    // Extract counts from HogQL response
    // HogQL returns { results: [[count]], columns: ["count"] }
    const pageviews = pageviewData.results?.[0]?.[0] ?? 0;
    const emailSubmits = emailData.results?.[0]?.[0] ?? 0;
    const vipCompletes = vipData.results?.[0]?.[0] ?? 0;

    return NextResponse.json({
      pageviews,
      emailSubmits,
      vipCompletes,
      dateRange: {
        from: dateAfter,
        to: dateBefore,
        days,
      },
      source: "posthog",
    });
  } catch (error) {
    console.error("[PostHog Stats Error]", error);
    return NextResponse.json(
      { error: "Failed to fetch PostHog stats", manual: true },
      { status: 200 }
    );
  }
}
