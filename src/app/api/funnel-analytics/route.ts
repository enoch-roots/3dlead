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
    cta_location?: string;
    section_name?: string;
    section_index?: number;
    initial_utm_source?: string;
    utm_source?: string;
    traffic_platform?: string;
    [key: string]: unknown;
  };
}

// Section order for funnel analysis
const SECTION_ORDER = [
  "hero",
  "pain_points", 
  "three_technologies",
  "competitive_comparison",
  "comparison_table",
  "pricing",
  "engineered",
  "solution",
  "designed_for",
  "bottom_cta",
];

// Test/internal emails to exclude from analytics
const TEST_EMAIL_PATTERNS = [
  "test",
  "soundblanket",
  "kyle_lensch",
];

const TEST_EMAILS_EXACT = [
  "jmsdevx@gmail.com",
  "enoch.roots@gmail.com",
];

function isTestEmail(email: string | undefined): boolean {
  if (!email) return false;
  const lowerEmail = email.toLowerCase();
  
  // Check exact matches
  if (TEST_EMAILS_EXACT.includes(lowerEmail)) return true;
  
  // Check pattern matches
  for (const pattern of TEST_EMAIL_PATTERNS) {
    if (lowerEmail.includes(pattern)) return true;
  }
  
  return false;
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
      "$pageview",
      "section_viewed",
      "cta_visible",
      "cta_primary_clicked",
      "email_submitted",
      "vip_survey_started", 
      "vip_survey_completed",
    ], thirtyDaysAgo.toISOString());

    // Organize events by user (using distinct_id, then email if available)
    const userJourneys = new Map<string, {
      distinctId: string;
      email?: string;
      source?: string;
      pageViewAt?: string;
      sectionsViewed: Set<string>;
      maxSectionIndex: number;
      ctasVisible: Set<string>;
      ctasClicked: Set<string>;
      emailSubmittedAt?: string;
      surveyStartedAt?: string;
      surveyCompletedAt?: string;
    }>();

    for (const event of events) {
      const distinctId = event.distinct_id;
      if (!distinctId) continue;

      // Use email as key if available, otherwise distinct_id
      const email = event.properties?.email;
      const key = email && email.includes("@") ? email.toLowerCase() : distinctId;
      
      if (!userJourneys.has(key)) {
        userJourneys.set(key, { 
          distinctId,
          sectionsViewed: new Set(),
          maxSectionIndex: -1,
          ctasVisible: new Set(),
          ctasClicked: new Set(),
        });
      }

      const journey = userJourneys.get(key)!;
      
      // Capture email if we see it
      if (email && email.includes("@")) {
        journey.email = email.toLowerCase();
      }
      
      // Capture source
      const source = event.properties?.initial_utm_source || 
                     event.properties?.utm_source || 
                     event.properties?.traffic_platform;
      if (source && !journey.source) {
        journey.source = source;
      }

      switch (event.event) {
        case "$pageview":
          if (!journey.pageViewAt || event.timestamp < journey.pageViewAt) {
            journey.pageViewAt = event.timestamp;
          }
          break;
        case "section_viewed":
          const sectionName = event.properties?.section_name;
          const sectionIndex = event.properties?.section_index;
          if (sectionName) {
            journey.sectionsViewed.add(sectionName);
            if (typeof sectionIndex === "number" && sectionIndex > journey.maxSectionIndex) {
              journey.maxSectionIndex = sectionIndex;
            }
          }
          break;
        case "cta_visible":
          const ctaVisibleLocation = event.properties?.cta_location;
          if (ctaVisibleLocation) {
            journey.ctasVisible.add(ctaVisibleLocation);
          }
          break;
        case "cta_primary_clicked":
          const ctaClickedLocation = event.properties?.cta_location;
          if (ctaClickedLocation) {
            journey.ctasClicked.add(ctaClickedLocation);
          }
          break;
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

    // Calculate funnel metrics (exclude test/internal emails)
    // Check both email and distinctId since PostHog may use email as distinct_id
    const journeys = Array.from(userJourneys.values()).filter(j => 
      !isTestEmail(j.email) && !isTestEmail(j.distinctId)
    );
    
    // Engagement funnel counts
    const pageViews = journeys.filter(j => j.pageViewAt);
    const sawHero = journeys.filter(j => j.sectionsViewed.has("hero"));
    const sawCTA = journeys.filter(j => j.ctasVisible.size > 0);
    const clickedCTA = journeys.filter(j => j.ctasClicked.size > 0);
    const emailSubmitted = journeys.filter(j => j.emailSubmittedAt);
    const surveyStarted = journeys.filter(j => j.surveyStartedAt);
    const surveyCompleted = journeys.filter(j => j.surveyCompletedAt);
    
    // Drop-offs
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

    // Section scroll depth analysis
    const sectionCounts = SECTION_ORDER.map((section, index) => ({
      section,
      index,
      count: journeys.filter(j => j.sectionsViewed.has(section)).length,
    }));

    // CTA performance
    const ctaLocations = ["hero", "bottom_cta", "modal", "nav", "pricing_section", "comparison_table", "product_drawer"];
    const ctaPerformance = ctaLocations.map(location => {
      const visible = journeys.filter(j => j.ctasVisible.has(location)).length;
      const clicked = journeys.filter(j => j.ctasClicked.has(location)).length;
      return {
        location,
        visible,
        clicked,
        clickRate: visible > 0 ? Math.round((clicked / visible) * 100) : 0,
      };
    }).filter(c => c.visible > 0 || c.clicked > 0);

    // Source breakdown for engagement funnel
    const sourceBreakdown: Record<string, {
      source: string;
      pageViews: number;
      ctaVisible: number;
      ctaClicked: number;
      emailSubmitted: number;
      surveyStarted: number;
      surveyCompleted: number;
    }> = {};

    for (const journey of journeys) {
      const source = journey.source || "Direct";
      if (!sourceBreakdown[source]) {
        sourceBreakdown[source] = {
          source,
          pageViews: 0,
          ctaVisible: 0,
          ctaClicked: 0,
          emailSubmitted: 0,
          surveyStarted: 0,
          surveyCompleted: 0,
        };
      }
      const sb = sourceBreakdown[source];
      if (journey.pageViewAt) sb.pageViews++;
      if (journey.ctasVisible.size > 0) sb.ctaVisible++;
      if (journey.ctasClicked.size > 0) sb.ctaClicked++;
      if (journey.emailSubmittedAt) sb.emailSubmitted++;
      if (journey.surveyStartedAt) sb.surveyStarted++;
      if (journey.surveyCompletedAt) sb.surveyCompleted++;
    }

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
        email: j.email || j.distinctId,
        surveyStartedAt: j.surveyStartedAt,
        hoursSinceStart,
        daysSinceStart: Math.round(hoursSinceStart / 24),
      };
    }).sort((a, b) => a.hoursSinceStart - b.hoursSinceStart);

    return NextResponse.json({
      // Engagement funnel (new)
      engagementFunnel: {
        pageViews: pageViews.length,
        sawHero: sawHero.length,
        ctaVisible: sawCTA.length,
        ctaClicked: clickedCTA.length,
        emailSubmitted: emailSubmitted.length,
        surveyStarted: surveyStarted.length,
        surveyCompleted: surveyCompleted.length,
      },
      // Section scroll depth
      sectionScrollDepth: sectionCounts,
      // CTA performance
      ctaPerformance,
      // Source breakdown
      sourceBreakdown: Object.values(sourceBreakdown).sort((a, b) => b.pageViews - a.pageViews),
      // Original survey funnel
      funnel: {
        surveyStarted: surveyStarted.length,
        surveyCompleted: surveyCompleted.length,
        dropOffs: dropOffs.length,
        conversionRate,
        dropOffRate,
        avgCompletionTimeMinutes: Math.round(avgCompletionTimeMinutes),
      },
      dropOffUsers,
      journeys: journeys.slice(0, 100).map(j => ({
        email: j.email,
        distinctId: j.distinctId,
        source: j.source,
        hasSurveyStarted: !!j.surveyStartedAt,
        hasSurveyCompleted: !!j.surveyCompletedAt,
        sectionsViewed: Array.from(j.sectionsViewed),
        maxSectionIndex: j.maxSectionIndex,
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

