import { NextResponse } from "next/server";

const POSTHOG_API_KEY = process.env.POSTHOG_PERSONAL_API_KEY;
const POSTHOG_PROJECT_ID = process.env.POSTHOG_PROJECT_ID;

interface PostHogEvent {
  event: string;
  distinct_id: string;
  timestamp: string;
  properties: {
    email?: string;
    $current_url?: string;
    [key: string]: unknown;
  };
}

interface FunnelStep {
  event: string;
  users: Map<string, { email: string; timestamp: string }>;
}

export async function GET() {
  if (!POSTHOG_API_KEY || !POSTHOG_PROJECT_ID) {
    return NextResponse.json(
      { error: "PostHog API not configured. Add POSTHOG_PERSONAL_API_KEY and POSTHOG_PROJECT_ID to env." },
      { status: 500 }
    );
  }

  try {
    // Fetch events from PostHog (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const events = await fetchPostHogEvents([
      "email_submitted",
      "vip_survey_started", 
      "vip_survey_completed",
    ], thirtyDaysAgo.toISOString());

    // Organize events by user (using email as identifier)
    const userJourneys = new Map<string, {
      email: string;
      emailSubmittedAt?: string;
      surveyStartedAt?: string;
      surveyCompletedAt?: string;
    }>();

    for (const event of events) {
      const email = event.properties?.email || event.distinct_id;
      if (!email || !email.includes("@")) continue;

      const normalizedEmail = email.toLowerCase();
      
      if (!userJourneys.has(normalizedEmail)) {
        userJourneys.set(normalizedEmail, { email: normalizedEmail });
      }

      const journey = userJourneys.get(normalizedEmail)!;

      switch (event.event) {
        case "email_submitted":
          if (!journey.emailSubmittedAt || event.timestamp < journey.emailSubmittedAt) {
            journey.emailSubmittedAt = event.timestamp;
          }
          break;
        case "vip_survey_started":
          if (!journey.surveyStartedAt || event.timestamp < journey.surveyStartedAt) {
            journey.surveyStartedAt = event.timestamp;
          }
          break;
        case "vip_survey_completed":
          if (!journey.surveyCompletedAt || event.timestamp < journey.surveyCompletedAt) {
            journey.surveyCompletedAt = event.timestamp;
          }
          break;
      }
    }

    // Calculate funnel metrics
    // PRIMARY FUNNEL: Survey Started → Survey Completed
    // (email_submitted kept for future use once tracking is established)
    const journeys = Array.from(userJourneys.values());
    
    const surveyStarted = journeys.filter(j => j.surveyStartedAt);
    const surveyCompleted = journeys.filter(j => j.surveyCompletedAt);
    const dropOffs = surveyStarted.filter(j => j.surveyStartedAt && !j.surveyCompletedAt);

    // Calculate time-to-complete (from survey start to complete)
    const completionTimes: number[] = [];
    for (const journey of surveyCompleted) {
      if (journey.surveyStartedAt && journey.surveyCompletedAt) {
        const start = new Date(journey.surveyStartedAt).getTime();
        const end = new Date(journey.surveyCompletedAt).getTime();
        completionTimes.push((end - start) / 1000 / 60); // minutes
      }
    }

    const avgCompletionTimeMinutes = completionTimes.length > 0
      ? completionTimes.reduce((a, b) => a + b, 0) / completionTimes.length
      : 0;

    // Conversion rate: completed / started
    const conversionRate = surveyStarted.length > 0 
      ? Math.round((surveyCompleted.length / surveyStarted.length) * 100) 
      : 0;
    
    // Drop-off rate: (started - completed) / started
    const dropOffRate = surveyStarted.length > 0
      ? Math.round((dropOffs.length / surveyStarted.length) * 100)
      : 0;

    // Calculate time since drop-off for each drop-off user
    const dropOffUsers = dropOffs.map(j => {
      const startedAt = new Date(j.surveyStartedAt!);
      const now = new Date();
      const hoursSinceStart = Math.round((now.getTime() - startedAt.getTime()) / 1000 / 60 / 60);
      
      return {
        email: j.email,
        surveyStartedAt: j.surveyStartedAt,
        hoursSinceStart,
        daysSinceStart: Math.round(hoursSinceStart / 24),
      };
    }).sort((a, b) => a.hoursSinceStart - b.hoursSinceStart); // Most recent first

    return NextResponse.json({
      funnel: {
        surveyStarted: surveyStarted.length,
        surveyCompleted: surveyCompleted.length,
        dropOffs: dropOffs.length,
        conversionRate,
        dropOffRate,
        avgCompletionTimeMinutes: Math.round(avgCompletionTimeMinutes),
      },
      dropOffUsers,
      journeys: journeys.map(j => ({
        email: j.email,
        hasSurveyStarted: !!j.surveyStartedAt,
        hasSurveyCompleted: !!j.surveyCompletedAt,
        surveyStartedAt: j.surveyStartedAt,
        surveyCompletedAt: j.surveyCompletedAt,
      })),
    });
  } catch (error) {
    console.error("[Funnel Analytics] Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch funnel data" },
      { status: 500 }
    );
  }
}

async function fetchPostHogEvents(eventNames: string[], after: string): Promise<PostHogEvent[]> {
  const allEvents: PostHogEvent[] = [];
  
  for (const eventName of eventNames) {
    let url = `https://us.posthog.com/api/projects/${POSTHOG_PROJECT_ID}/events/?event=${eventName}&after=${after}&limit=1000`;
    
    while (url) {
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${POSTHOG_API_KEY}`,
        },
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`PostHog API error (${response.status}): ${text}`);
      }

      const data = await response.json();
      allEvents.push(...(data.results || []));
      
      // Handle pagination
      url = data.next || null;
    }
  }

  return allEvents;
}

