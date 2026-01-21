"use client";

import { useState, useEffect, useCallback } from "react";

// Events reference for quick copy-paste into PostHog
const CANONICAL_EVENTS = [
  {
    name: "email_submitted",
    description: "Top-of-funnel signal",
    properties: "source",
  },
  {
    name: "vip_survey_started",
    description: "Engagement intent",
    properties: "email",
  },
  {
    name: "vip_survey_completed",
    description: "High-intent user",
    properties: "email, firstName, interestLevel, budget, backingLikelihood",
  },
  {
    name: "cta_primary_clicked",
    description: "CTA performance",
    properties: "cta_location, cta_text",
  },
];

const FUNNEL_STEPS = [
  "email_submitted",
  "vip_survey_started",
  "vip_survey_completed",
];

const BREAKDOWN_PROPERTIES = [
  "utm_source",
  "utm_campaign",
  "utm_medium",
  "acquisition_source",
];

interface Contact {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  dateAdded?: string;
  tags?: string[];
  customFields?: Array<{ id: string; value: string }>;
  [key: string]: unknown;
}

interface FunnelData {
  funnel: {
    surveyStarted: number;
    surveyCompleted: number;
    dropOffs: number;
    conversionRate: number;
    dropOffRate: number;
    avgCompletionTimeMinutes: number;
  };
  dropOffUsers: Array<{
    email: string;
    surveyStartedAt: string;
    hoursSinceStart: number;
    daysSinceStart: number;
  }>;
  journeys: Array<{
    email: string;
    hasSurveyStarted: boolean;
    hasSurveyCompleted: boolean;
    surveyStartedAt?: string;
    surveyCompletedAt?: string;
  }>;
}

interface Segment {
  id: string;
  name: string;
  description: string;
  color: string;
  contacts: Contact[];
}

interface SegmentLayers {
  readiness: Segment[];
  persona: Segment[];
}

// ============================================================================
// LAYER A: Stage/Readiness (MUTUALLY EXCLUSIVE - each contact in exactly 1)
// ============================================================================
const READINESS_SEGMENTS = [
  {
    id: "vip-definite",
    name: "VIP – Definitely Backing",
    description: "Survey complete, committed to launch day purchase",
    color: "emerald",
    backingTags: [
      "backing:definitely",
      "backing:definite",
      "launch-day-buyer",
      "sales-ready",
    ],
  },
  {
    id: "vip-probably",
    name: "VIP – Probably Backing",
    description: "Survey complete, likely to purchase",
    color: "lime",
    backingTags: ["backing:likely"],
  },
  {
    id: "vip-maybe",
    name: "VIP – Maybe Backing",
    description: "Survey complete, on the fence",
    color: "amber",
    backingTags: ["backing:maybe", "fence-sitter"],
  },
  {
    id: "vip-low",
    name: "VIP – Low Intent",
    description: "Survey complete, unlikely to purchase",
    color: "orange",
    backingTags: ["backing:probably-not", "backing:low"],
  },
  {
    id: "cold",
    name: "Cold Early-Access",
    description: "No survey completed, needs warming",
    color: "gray",
    // This is the fallback for anyone without vip-survey-complete
  },
];

// ============================================================================
// LAYER B: Persona/Problem (NON-EXCLUSIVE - contact can be in multiple)
// ============================================================================
const PERSONA_SEGMENTS = [
  {
    id: "sleep",
    name: "Sleep Focused",
    description: "Falling asleep, night waking, deeper sleep challenges",
    color: "blue",
    tags: [
      "sleep-focused",
      "challenge:falling-asleep",
      "challenge:difficulty-falling-asleep",
      "challenge:night-waking",
      "challenge:waking-up-at-night",
      "challenge:deeper-sleep",
      "challenge:deeper-restorative-sleep",
      "interest:improved-sleep",
      "interest:improved-sleep-quality",
      "challenge:i-just-want-deeper-restorative-sleep",
    ],
  },
  {
    id: "stress",
    name: "Stress / Anxiety",
    description: "Stress reduction, relaxation, anxiety relief",
    color: "teal",
    tags: [
      "stress-focused",
      "challenge:stress",
      "challenge:anxiety",
      "challenge:high-stress-or-anxiety",
      "interest:stress-reduction",
      "interest:stress-reduction-relaxation",
      "interest:relaxation",
    ],
  },
  {
    id: "emf-grounding",
    name: "EMF / Grounding / Biohacker",
    description: "EMF protection, grounding, bio-electric interest",
    color: "purple",
    tags: [
      "emf-focused",
      "biohacker",
      "challenge:emf-sensitivity",
      "challenge:emf-sensitivity-tech-overload",
      "interest:emf-protection",
      "interest:emf-shielding",
      "interest:grounding",
      "interest:bio-electric-grounding",
    ],
  },
  {
    id: "tech-vibroacoustic",
    name: "Tech / Vibroacoustic Enthusiast",
    description: "Interested in the technology and sound/vibration experience",
    color: "indigo",
    tags: [
      "tech-forward",
      "tech-enthusiast",
      "interest:vibroacoustic",
      "interest:immersive-sound",
      "interest:immersive-sound-vibration-experience",
      "interest:haptic",
      "interest:sound-vibration",
    ],
  },
];

function normalizeTag(tag: string): string {
  return tag.toLowerCase().replace(/\s+/g, "-").replace(/[+]/g, "-plus");
}

function contactHasTag(contact: Contact, searchTag: string): boolean {
  if (!contact.tags) return false;
  const normalizedSearch = normalizeTag(searchTag);
  return contact.tags.some((t) => {
    const normalizedT = normalizeTag(t);
    return (
      normalizedT === normalizedSearch ||
      normalizedT.includes(normalizedSearch) ||
      normalizedSearch.includes(normalizedT)
    );
  });
}

function contactHasAnyTag(contact: Contact, tags: string[]): boolean {
  return tags.some((tag) => contactHasTag(contact, tag));
}

function categorizeContacts(contacts: Contact[]): SegmentLayers {
  // Initialize readiness segments
  const readinessSegments: Segment[] = READINESS_SEGMENTS.map((def) => ({
    id: def.id,
    name: def.name,
    description: def.description,
    color: def.color,
    contacts: [],
  }));

  // Initialize persona segments
  const personaSegments: Segment[] = PERSONA_SEGMENTS.map((def) => ({
    id: def.id,
    name: def.name,
    description: def.description,
    color: def.color,
    contacts: [],
  }));

  const readinessMap = new Map(readinessSegments.map((s) => [s.id, s]));
  const personaMap = new Map(personaSegments.map((s) => [s.id, s]));

  for (const contact of contacts) {
    // ========================================
    // LAYER A: Readiness (mutually exclusive)
    // ========================================
    const hasVipSurvey = contactHasTag(contact, "vip-survey-complete");

    if (hasVipSurvey) {
      // Check backing level in priority order
      let assigned = false;

      for (const readinessDef of READINESS_SEGMENTS.slice(0, 4)) {
        // Skip "cold"
        if (
          readinessDef.backingTags &&
          contactHasAnyTag(contact, readinessDef.backingTags)
        ) {
          readinessMap.get(readinessDef.id)!.contacts.push(contact);
          assigned = true;
          break;
        }
      }

      // If VIP but no backing tag matched, put in lowest VIP tier
      if (!assigned) {
        readinessMap.get("vip-low")!.contacts.push(contact);
      }
    } else {
      // No VIP survey = Cold
      readinessMap.get("cold")!.contacts.push(contact);
    }

    // ========================================
    // LAYER B: Persona (non-exclusive)
    // ========================================
    for (const personaDef of PERSONA_SEGMENTS) {
      if (contactHasAnyTag(contact, personaDef.tags)) {
        personaMap.get(personaDef.id)!.contacts.push(contact);
      }
    }
  }

  return {
    readiness: readinessSegments,
    persona: personaSegments,
  };
}

// Emails to exclude from analytics (test accounts)
const EXCLUDED_EMAILS = [
  "test2@gmail.com",
  "asdf@g.com",
  "b@c.com",
  "enoch.roots@gmail.com",
  "jmsdevx@gmail.com",
];

// Filter function to exclude test emails
const isTestEmail = (email: string | undefined): boolean => {
  if (!email) return false;
  const emailLower = email.toLowerCase();
  if (EXCLUDED_EMAILS.some(e => e.toLowerCase() === emailLower)) return true;
  if (emailLower.includes("test")) return true;
  return false;
};

const filterTestContacts = (contacts: Contact[]): Contact[] => {
  return contacts.filter(c => !isTestEmail(c.email));
};

export default function AnalyticsPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  // Contacts state
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactsTotal, setContactsTotal] = useState(0);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [contactsError, setContactsError] = useState("");
  const [segmentLayers, setSegmentLayers] = useState<SegmentLayers | null>(
    null
  );
  const [expandedSegment, setExpandedSegment] = useState<string | null>(null);

  // Funnel analytics state
  const [funnelData, setFunnelData] = useState<FunnelData | null>(null);
  const [funnelLoading, setFunnelLoading] = useState(false);
  const [funnelError, setFunnelError] = useState("");

  const fetchFunnelData = useCallback(async () => {
    setFunnelLoading(true);
    setFunnelError("");
    try {
      const res = await fetch("/api/funnel-analytics");
      const data = await res.json();
      if (res.ok) {
        setFunnelData(data);
      } else {
        setFunnelError(data.error || "Failed to fetch funnel data");
      }
    } catch {
      setFunnelError("Network error");
    } finally {
      setFunnelLoading(false);
    }
  }, []);

  const fetchContacts = useCallback(async () => {
    setContactsLoading(true);
    setContactsError("");
    try {
      const res = await fetch("/api/contacts");
      const data = await res.json();
      if (res.ok) {
        // Filter out test emails
        const fetchedContacts = filterTestContacts(data.contacts || []);
        setContacts(fetchedContacts);
        setContactsTotal(fetchedContacts.length);
        // Categorize contacts into two-layer segments
        const layers = categorizeContacts(fetchedContacts);
        setSegmentLayers(layers);
      } else {
        setContactsError(data.error || "Failed to fetch contacts");
      }
    } catch {
      setContactsError("Network error");
    } finally {
      setContactsLoading(false);
    }
  }, []);

  // Check if already authenticated via localStorage
  useEffect(() => {
    const stored = localStorage.getItem("sb_analytics_auth");
    if (stored === "true") {
      setIsAuthenticated(true);
    }
    setChecking(false);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate against API route (keeps secret server-side)
    const res = await fetch("/api/analytics-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      setIsAuthenticated(true);
      localStorage.setItem("sb_analytics_auth", "true");
    } else {
      setError("Invalid password");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("sb_analytics_auth");
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Password gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="bg-brand-900/50 border border-brand-800 rounded-2xl p-6">
            <h1 className="text-xl font-bold text-white mb-4 text-center">
              Analytics Access
            </h1>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-brand-500"
                autoFocus
              />
              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-500 transition-colors"
              >
                Access
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated view
  return (
    <div className="min-h-screen bg-brand-950 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Analytics Reference</h1>
          <button
            onClick={handleLogout}
            className="text-brand-400 hover:text-white text-sm transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Quick Links */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <a
              href="https://us.posthog.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl bg-brand-900/50 border border-brand-800 hover:border-brand-600 transition-colors"
            >
              <span className="text-2xl">📊</span>
              <div>
                <p className="text-white font-medium">PostHog Dashboard</p>
                <p className="text-brand-400 text-sm">View all analytics</p>
              </div>
            </a>
            <a
              href="https://us.posthog.com/insights/new"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl bg-brand-900/50 border border-brand-800 hover:border-brand-600 transition-colors"
            >
              <span className="text-2xl">🔬</span>
              <div>
                <p className="text-white font-medium">New Insight</p>
                <p className="text-brand-400 text-sm">Create funnel or trend</p>
              </div>
            </a>
          </div>
        </section>

        {/* Canonical Events */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">
            Canonical Events
          </h2>
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-brand-800">
                  <th className="text-left p-4 text-brand-300 font-medium">
                    Event
                  </th>
                  <th className="text-left p-4 text-brand-300 font-medium">
                    Purpose
                  </th>
                  <th className="text-left p-4 text-brand-300 font-medium">
                    Properties
                  </th>
                </tr>
              </thead>
              <tbody>
                {CANONICAL_EVENTS.map((event) => (
                  <tr
                    key={event.name}
                    className="border-b border-brand-800/50 last:border-0"
                  >
                    <td className="p-4">
                      <code className="text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded text-sm">
                        {event.name}
                      </code>
                    </td>
                    <td className="p-4 text-brand-200">{event.description}</td>
                    <td className="p-4 text-brand-400 text-sm font-mono">
                      {event.properties}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Funnel Setup */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">
            Primary Funnel
          </h2>
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
            <div className="flex items-center gap-2 flex-wrap">
              {FUNNEL_STEPS.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <code className="text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded text-sm">
                    {step}
                  </code>
                  {i < FUNNEL_STEPS.length - 1 && (
                    <span className="text-brand-500">→</span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-brand-400 text-sm mt-3">
              Break down by:{" "}
              {BREAKDOWN_PROPERTIES.map((p) => (
                <code key={p} className="text-brand-300 mx-1">
                  {p}
                </code>
              ))}
            </p>
          </div>
        </section>

        {/* Key Insights to Build */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">
            Key Insights to Build
          </h2>
          <div className="space-y-3">
            <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
              <p className="text-white font-medium">1. Conversion Funnel</p>
              <p className="text-brand-400 text-sm mt-1">
                email_submitted → vip_survey_started → vip_survey_completed
              </p>
            </div>
            <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
              <p className="text-white font-medium">2. Funnel by Source</p>
              <p className="text-brand-400 text-sm mt-1">
                Same funnel, broken down by utm_source or utm_campaign
              </p>
            </div>
            <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
              <p className="text-white font-medium">3. Time to Convert</p>
              <p className="text-brand-400 text-sm mt-1">
                Measure time from email_submitted → vip_survey_completed
              </p>
            </div>
            <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
              <p className="text-white font-medium">4. CTA Performance</p>
              <p className="text-brand-400 text-sm mt-1">
                cta_primary_clicked broken down by cta_location
              </p>
            </div>
          </div>
        </section>

        {/* User Properties */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">
            User Properties (after survey)
          </h2>
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {[
                "vip_status",
                "interest_level",
                "wellness_budget",
                "backing_likelihood",
                "heard_about_us",
                "acquisition_source",
              ].map((prop) => (
                <code
                  key={prop}
                  className="text-brand-300 bg-brand-800/50 px-2 py-1 rounded text-sm"
                >
                  {prop}
                </code>
              ))}
            </div>
          </div>
        </section>

        {/* GHL Contacts */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">
              GHL Contacts{" "}
              {contactsTotal > 0 && (
                <span className="text-brand-400 font-normal">
                  ({contactsTotal})
                </span>
              )}
            </h2>
            <div className="flex items-center gap-2">
              {contacts.length > 0 && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      JSON.stringify(contacts, null, 2)
                    );
                    const btn = document.activeElement as HTMLButtonElement;
                    const originalText = btn.textContent;
                    btn.textContent = "Copied!";
                    setTimeout(() => {
                      btn.textContent = originalText;
                    }, 1500);
                  }}
                  className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-600 transition-colors"
                >
                  Copy JSON
                </button>
              )}
              <button
                onClick={fetchContacts}
                disabled={contactsLoading}
                className="px-4 py-2 rounded-lg bg-brand-700 text-white text-sm font-medium hover:bg-brand-600 disabled:opacity-50 transition-colors"
              >
                {contactsLoading ? "Loading..." : "Fetch Contacts"}
              </button>
            </div>
          </div>

          {contactsError && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4">
              <p className="text-red-400 text-sm">{contactsError}</p>
            </div>
          )}

          <div className="bg-brand-900/50 border border-brand-800 rounded-xl overflow-hidden">
            <div className="max-h-[300px] overflow-auto">
              {contacts.length === 0 && !contactsLoading && (
                <div className="p-8 text-center text-brand-400">
                  Click &quot;Fetch Contacts&quot; to load contacts from GHL
                </div>
              )}
              {contacts.length > 0 && (
                <pre className="p-4 text-xs text-brand-300 font-mono whitespace-pre-wrap">
                  {JSON.stringify(contacts, null, 2)}
                </pre>
              )}
            </div>
          </div>
        </section>

        {/* Two-Layer Segments */}
        {segmentLayers && (
          <>
            {/* LAYER A: Readiness/Stage */}
            <section className="mt-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-2 py-1 rounded bg-brand-600 text-white text-xs font-bold">
                  LAYER A
                </span>
                <h2 className="text-lg font-semibold text-white">
                  Stage / Readiness
                </h2>
                <span className="text-brand-400 text-sm">
                  (mutually exclusive)
                </span>
              </div>

              {/* Summary bar */}
              <div className="flex gap-2 mb-4 flex-wrap">
                {segmentLayers.readiness.map((segment) => {
                  const pct =
                    contacts.length > 0
                      ? Math.round(
                          (segment.contacts.length / contacts.length) * 100
                        )
                      : 0;
                  return (
                    <div
                      key={segment.id}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span
                        className={`w-2 h-2 rounded-full bg-${segment.color}-500`}
                      />
                      <span className="text-brand-300">
                        {segment.name.replace("VIP – ", "")}:
                      </span>
                      <span className="text-white font-medium">
                        {segment.contacts.length}
                      </span>
                      <span className="text-brand-500">({pct}%)</span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2">
                {segmentLayers.readiness.map((segment) => {
                  const colorClasses: Record<
                    string,
                    { bg: string; border: string; text: string; badge: string }
                  > = {
                    emerald: {
                      bg: "bg-emerald-500/10",
                      border: "border-emerald-500/30",
                      text: "text-emerald-400",
                      badge: "bg-emerald-500",
                    },
                    lime: {
                      bg: "bg-lime-500/10",
                      border: "border-lime-500/30",
                      text: "text-lime-400",
                      badge: "bg-lime-500",
                    },
                    amber: {
                      bg: "bg-amber-500/10",
                      border: "border-amber-500/30",
                      text: "text-amber-400",
                      badge: "bg-amber-500",
                    },
                    orange: {
                      bg: "bg-orange-500/10",
                      border: "border-orange-500/30",
                      text: "text-orange-400",
                      badge: "bg-orange-500",
                    },
                    gray: {
                      bg: "bg-gray-500/10",
                      border: "border-gray-500/30",
                      text: "text-gray-400",
                      badge: "bg-gray-500",
                    },
                  };
                  const colors =
                    colorClasses[segment.color] || colorClasses.gray;
                  const isExpanded =
                    expandedSegment === `readiness-${segment.id}`;

                  return (
                    <div
                      key={segment.id}
                      className={`rounded-xl border ${colors.border} ${colors.bg} overflow-hidden`}
                    >
                      <button
                        onClick={() =>
                          setExpandedSegment(
                            isExpanded ? null : `readiness-${segment.id}`
                          )
                        }
                        className="w-full p-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-3 h-3 rounded-full ${colors.badge}`}
                          />
                          <div>
                            <p className="text-white font-medium">
                              {segment.name}
                            </p>
                            <p className="text-brand-400 text-xs">
                              {segment.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xl font-bold ${colors.text}`}>
                            {segment.contacts.length}
                          </span>
                          <svg
                            className={`w-4 h-4 text-brand-400 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </button>

                      {isExpanded && segment.contacts.length > 0 && (
                        <div className="border-t border-white/10">
                          <div className="max-h-[250px] overflow-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-black/20 sticky top-0">
                                <tr>
                                  <th className="text-left p-2 text-brand-300 font-medium text-xs">
                                    Email
                                  </th>
                                  <th className="text-left p-2 text-brand-300 font-medium text-xs">
                                    Name
                                  </th>
                                  <th className="text-left p-2 text-brand-300 font-medium text-xs">
                                    Tags
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {segment.contacts.map((contact) => (
                                  <tr
                                    key={contact.id}
                                    className="border-t border-white/5"
                                  >
                                    <td className="p-2 text-brand-200 text-xs">
                                      {contact.email || "—"}
                                    </td>
                                    <td className="p-2 text-brand-200 text-xs">
                                      {[contact.firstName, contact.lastName]
                                        .filter(Boolean)
                                        .join(" ") || "—"}
                                    </td>
                                    <td className="p-2">
                                      <div className="flex flex-wrap gap-1">
                                        {(contact.tags || [])
                                          .slice(0, 4)
                                          .map((tag, i) => (
                                            <span
                                              key={i}
                                              className="px-1 py-0.5 rounded text-[10px] bg-brand-800 text-brand-300"
                                            >
                                              {tag}
                                            </span>
                                          ))}
                                        {(contact.tags || []).length > 4 && (
                                          <span className="px-1 py-0.5 rounded text-[10px] bg-brand-800 text-brand-400">
                                            +{(contact.tags || []).length - 4}
                                          </span>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* LAYER B: Persona/Problem */}
            <section className="mt-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-2 py-1 rounded bg-purple-600 text-white text-xs font-bold">
                  LAYER B
                </span>
                <h2 className="text-lg font-semibold text-white">
                  Persona / Problem
                </h2>
                <span className="text-brand-400 text-sm">
                  (non-exclusive, can overlap)
                </span>
              </div>

              {/* Summary bar */}
              <div className="flex gap-4 mb-4 flex-wrap">
                {segmentLayers.persona.map((segment) => (
                  <div
                    key={segment.id}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span
                      className={`w-2 h-2 rounded-full bg-${segment.color}-500`}
                    />
                    <span className="text-brand-300">{segment.name}:</span>
                    <span className="text-white font-medium">
                      {segment.contacts.length}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {segmentLayers.persona.map((segment) => {
                  const colorClasses: Record<
                    string,
                    { bg: string; border: string; text: string; badge: string }
                  > = {
                    blue: {
                      bg: "bg-blue-500/10",
                      border: "border-blue-500/30",
                      text: "text-blue-400",
                      badge: "bg-blue-500",
                    },
                    teal: {
                      bg: "bg-teal-500/10",
                      border: "border-teal-500/30",
                      text: "text-teal-400",
                      badge: "bg-teal-500",
                    },
                    purple: {
                      bg: "bg-purple-500/10",
                      border: "border-purple-500/30",
                      text: "text-purple-400",
                      badge: "bg-purple-500",
                    },
                    indigo: {
                      bg: "bg-indigo-500/10",
                      border: "border-indigo-500/30",
                      text: "text-indigo-400",
                      badge: "bg-indigo-500",
                    },
                  };
                  const colors =
                    colorClasses[segment.color] || colorClasses.blue;
                  const isExpanded =
                    expandedSegment === `persona-${segment.id}`;

                  return (
                    <div
                      key={segment.id}
                      className={`rounded-xl border ${colors.border} ${colors.bg} overflow-hidden`}
                    >
                      <button
                        onClick={() =>
                          setExpandedSegment(
                            isExpanded ? null : `persona-${segment.id}`
                          )
                        }
                        className="w-full p-3 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-3 h-3 rounded-full ${colors.badge}`}
                          />
                          <div>
                            <p className="text-white font-medium">
                              {segment.name}
                            </p>
                            <p className="text-brand-400 text-xs">
                              {segment.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xl font-bold ${colors.text}`}>
                            {segment.contacts.length}
                          </span>
                          <svg
                            className={`w-4 h-4 text-brand-400 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </button>

                      {isExpanded && segment.contacts.length > 0 && (
                        <div className="border-t border-white/10">
                          <div className="max-h-[250px] overflow-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-black/20 sticky top-0">
                                <tr>
                                  <th className="text-left p-2 text-brand-300 font-medium text-xs">
                                    Email
                                  </th>
                                  <th className="text-left p-2 text-brand-300 font-medium text-xs">
                                    Name
                                  </th>
                                  <th className="text-left p-2 text-brand-300 font-medium text-xs">
                                    Matching Tags
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {segment.contacts.map((contact) => {
                                  // Find which persona tags this contact has
                                  const personaDef = PERSONA_SEGMENTS.find(
                                    (p) => p.id === segment.id
                                  );
                                  const matchingTags = (
                                    contact.tags || []
                                  ).filter((t) =>
                                    personaDef?.tags.some(
                                      (pt) =>
                                        normalizeTag(t).includes(
                                          normalizeTag(pt)
                                        ) ||
                                        normalizeTag(pt).includes(
                                          normalizeTag(t)
                                        )
                                    )
                                  );

                                  return (
                                    <tr
                                      key={contact.id}
                                      className="border-t border-white/5"
                                    >
                                      <td className="p-2 text-brand-200 text-xs">
                                        {contact.email || "—"}
                                      </td>
                                      <td className="p-2 text-brand-200 text-xs">
                                        {[contact.firstName, contact.lastName]
                                          .filter(Boolean)
                                          .join(" ") || "—"}
                                      </td>
                                      <td className="p-2">
                                        <div className="flex flex-wrap gap-1">
                                          {matchingTags
                                            .slice(0, 3)
                                            .map((tag, i) => (
                                              <span
                                                key={i}
                                                className={`px-1 py-0.5 rounded text-[10px] ${colors.bg} ${colors.text} border ${colors.border}`}
                                              >
                                                {tag}
                                              </span>
                                            ))}
                                          {matchingTags.length > 3 && (
                                            <span className="px-1 py-0.5 rounded text-[10px] bg-brand-800 text-brand-400">
                                              +{matchingTags.length - 3}
                                            </span>
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {isExpanded && segment.contacts.length === 0 && (
                        <div className="border-t border-white/10 p-3 text-center text-brand-400 text-xs">
                          No contacts match this persona
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* CROSS-REFERENCE: Top Intent + Persona */}
            {(() => {
              const topIntentContacts =
                segmentLayers.readiness.find((s) => s.id === "vip-definite")
                  ?.contacts || [];

              if (topIntentContacts.length === 0) return null;

              // Count personas among top intent users
              const personaCounts = PERSONA_SEGMENTS.map((personaDef) => {
                const matchingContacts = topIntentContacts.filter((contact) =>
                  contactHasAnyTag(contact, personaDef.tags)
                );
                return {
                  ...personaDef,
                  count: matchingContacts.length,
                  contacts: matchingContacts,
                  percentage: Math.round(
                    (matchingContacts.length / topIntentContacts.length) * 100
                  ),
                };
              }).sort((a, b) => b.count - a.count);

              // Get all tags from top intent users and count frequency
              const tagCounts: Record<string, number> = {};
              topIntentContacts.forEach((contact) => {
                (contact.tags || []).forEach((tag) => {
                  tagCounts[tag] = (tagCounts[tag] || 0) + 1;
                });
              });
              const sortedTags = Object.entries(tagCounts)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 15);

              return (
                <section className="mt-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-2 py-1 rounded bg-emerald-600 text-white text-xs font-bold">
                      INSIGHT
                    </span>
                    <h2 className="text-lg font-semibold text-white">
                      Top Intent Profile
                    </h2>
                    <span className="text-brand-400 text-sm">
                      ({topIntentContacts.length} contacts)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Persona breakdown for top intent */}
                    <div className="bg-brand-900/50 border border-emerald-500/30 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-emerald-400 mb-3">
                        Persona Distribution (Definitely Backing)
                      </h3>
                      <div className="space-y-2">
                        {personaCounts.map((persona) => (
                          <div
                            key={persona.id}
                            className="flex items-center gap-3"
                          >
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-white text-sm">
                                  {persona.name}
                                </span>
                                <span className="text-brand-300 text-sm">
                                  {persona.count} ({persona.percentage}%)
                                </span>
                              </div>
                              <div className="h-2 bg-brand-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full bg-${persona.color}-500 rounded-full transition-all`}
                                  style={{ width: `${persona.percentage}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                        {personaCounts.every((p) => p.count === 0) && (
                          <p className="text-brand-400 text-sm">
                            No persona tags found
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Most common tags among top intent */}
                    <div className="bg-brand-900/50 border border-emerald-500/30 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-emerald-400 mb-3">
                        Top Tags (Definitely Backing)
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {sortedTags.map(([tag, count]) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
                          >
                            <span>{tag}</span>
                            <span className="text-emerald-500 font-bold">
                              {count}
                            </span>
                          </span>
                        ))}
                        {sortedTags.length === 0 && (
                          <p className="text-brand-400 text-sm">
                            No tags found
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Top intent contacts with their personas */}
                  <div className="mt-4 bg-brand-900/50 border border-emerald-500/30 rounded-xl overflow-hidden">
                    <div className="p-3 border-b border-emerald-500/20">
                      <h3 className="text-sm font-semibold text-emerald-400">
                        Definitely Backing × Persona Matrix
                      </h3>
                    </div>
                    <div className="max-h-[300px] overflow-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-black/20 sticky top-0">
                          <tr>
                            <th className="text-left p-2 text-brand-300 font-medium text-xs">
                              Contact
                            </th>
                            <th className="text-left p-2 text-brand-300 font-medium text-xs">
                              Personas
                            </th>
                            <th className="text-left p-2 text-brand-300 font-medium text-xs">
                              Key Tags
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {topIntentContacts.map((contact) => {
                            // Find which personas this contact belongs to
                            const contactPersonas = PERSONA_SEGMENTS.filter(
                              (p) => contactHasAnyTag(contact, p.tags)
                            );

                            // Get interesting tags (exclude common ones)
                            const interestingTags = (contact.tags || [])
                              .filter(
                                (t) =>
                                  ![
                                    "interested",
                                    "early-access",
                                    "vip-survey-complete",
                                  ].includes(t.toLowerCase())
                              )
                              .slice(0, 4);

                            return (
                              <tr
                                key={contact.id}
                                className="border-t border-white/5"
                              >
                                <td className="p-2">
                                  <div className="text-brand-200 text-xs">
                                    {contact.email || "—"}
                                  </div>
                                  <div className="text-brand-400 text-[10px]">
                                    {[contact.firstName, contact.lastName]
                                      .filter(Boolean)
                                      .join(" ")}
                                  </div>
                                </td>
                                <td className="p-2">
                                  <div className="flex flex-wrap gap-1">
                                    {contactPersonas.length > 0 ? (
                                      contactPersonas.map((p) => {
                                        const colorClasses: Record<
                                          string,
                                          string
                                        > = {
                                          blue: "bg-blue-500/20 text-blue-300 border-blue-500/30",
                                          teal: "bg-teal-500/20 text-teal-300 border-teal-500/30",
                                          purple:
                                            "bg-purple-500/20 text-purple-300 border-purple-500/30",
                                          indigo:
                                            "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
                                        };
                                        return (
                                          <span
                                            key={p.id}
                                            className={`px-1.5 py-0.5 rounded text-[10px] border ${
                                              colorClasses[p.color] ||
                                              colorClasses.blue
                                            }`}
                                          >
                                            {p.name.split(" ")[0]}
                                          </span>
                                        );
                                      })
                                    ) : (
                                      <span className="text-brand-500 text-[10px]">
                                        No persona
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td className="p-2">
                                  <div className="flex flex-wrap gap-1">
                                    {interestingTags.map((tag, i) => (
                                      <span
                                        key={i}
                                        className="px-1 py-0.5 rounded text-[10px] bg-brand-800 text-brand-300"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              );
            })()}

            {/* Summary */}
            <div className="mt-6 p-4 rounded-xl bg-brand-900/30 border border-brand-800">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-brand-400">Total Contacts</p>
                  <p className="text-2xl font-bold text-white">
                    {contacts.length}
                  </p>
                </div>
                <div>
                  <p className="text-brand-400">VIP Completed</p>
                  <p className="text-2xl font-bold text-emerald-400">
                    {segmentLayers.readiness
                      .filter((s) => s.id !== "cold")
                      .reduce((acc, s) => acc + s.contacts.length, 0)}
                  </p>
                </div>
                <div>
                  <p className="text-brand-400">Cold / No Survey</p>
                  <p className="text-2xl font-bold text-gray-400">
                    {segmentLayers.readiness.find((s) => s.id === "cold")
                      ?.contacts.length || 0}
                  </p>
                </div>
                <div>
                  <p className="text-brand-400">With Persona Tags</p>
                  <p className="text-2xl font-bold text-purple-400">
                    {
                      new Set(
                        segmentLayers.persona.flatMap((s) =>
                          s.contacts.map((c) => c.id)
                        )
                      ).size
                    }
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Budget Insights */}
        {contacts.length > 0 && (
          <section className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-2 py-1 rounded bg-amber-600 text-white text-xs font-bold">
                BUDGET
              </span>
              <h2 className="text-lg font-semibold text-white">
                Wellness Budget Distribution
              </h2>
            </div>

            {(() => {
              // Budget field ID from GHL customFields
              const BUDGET_FIELD_ID = "sFHIAXD1FMc4n7gbTaCI";

              // Budget ranges matching actual values stored in customFields
              // Note: $500-$749 and $750-$999 use en-dash (–) not hyphen (-)
              const BUDGET_RANGES = [
                {
                  values: ["<$499", "<$299"],
                  label: "<$499",
                  color: "gray",
                  tier: "low",
                },
                {
                  values: ["$500–$749", "$500-$749"],
                  label: "$500–$749",
                  color: "blue",
                  tier: "mid",
                },
                {
                  values: ["$750–$999", "$750-$999"],
                  label: "$750–$999",
                  color: "purple",
                  tier: "high",
                },
                {
                  values: ["$1000+"],
                  label: "$1000+",
                  color: "amber",
                  tier: "whale",
                },
              ];

              // Helper to get budget value from contact's customFields
              const getContactBudget = (
                contact: Contact
              ): string | undefined => {
                const field = contact.customFields?.find(
                  (f) => f.id === BUDGET_FIELD_ID
                );
                return field?.value as string | undefined;
              };

              // Count contacts per budget range
              const budgetData = BUDGET_RANGES.map((range) => {
                const matchingContacts = contacts.filter((c) => {
                  const budget = getContactBudget(c);
                  return budget && range.values.includes(budget);
                });
                return {
                  ...range,
                  count: matchingContacts.length,
                  contacts: matchingContacts,
                };
              });

              const totalWithBudget = budgetData.reduce(
                (acc, b) => acc + b.count,
                0
              );
              const maxCount = Math.max(...budgetData.map((b) => b.count), 1);

              // Calculate high-value totals
              const highValueContacts = budgetData
                .filter((b) => b.tier === "high" || b.tier === "whale")
                .reduce((acc, b) => acc + b.count, 0);

              const highValueRevenuePotential = budgetData
                .filter((b) => b.tier === "high" || b.tier === "whale")
                .reduce((acc, b) => {
                  const avgValue = b.tier === "whale" ? 1250 : 875;
                  return acc + b.count * avgValue;
                }, 0);

              return (
                <div className="space-y-4">
                  {/* Summary Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-brand-900/50 border border-amber-500/30 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-amber-400">
                        {totalWithBudget}
                      </p>
                      <p className="text-xs text-brand-400 mt-1">
                        Reported Budget
                      </p>
                    </div>
                    <div className="bg-brand-900/50 border border-purple-500/30 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-purple-400">
                        {highValueContacts}
                      </p>
                      <p className="text-xs text-brand-400 mt-1">
                        High-Value ($750+)
                      </p>
                    </div>
                    <div className="bg-brand-900/50 border border-emerald-500/30 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-emerald-400">
                        ${highValueRevenuePotential.toLocaleString()}
                      </p>
                      <p className="text-xs text-brand-400 mt-1">
                        Potential Revenue
                      </p>
                    </div>
                  </div>

                  {/* Distribution Chart */}
                  <div className="bg-brand-900/50 border border-amber-500/30 rounded-xl p-4">
                    <h3 className="text-sm font-semibold text-amber-400 mb-4">
                      Distribution by Range
                    </h3>
                    <div className="space-y-3">
                      {budgetData.map((range) => {
                        const percentage =
                          totalWithBudget > 0
                            ? Math.round((range.count / totalWithBudget) * 100)
                            : 0;
                        const barWidth = (range.count / maxCount) * 100;

                        const colorClasses: Record<
                          string,
                          { bar: string; text: string }
                        > = {
                          gray: { bar: "bg-gray-500", text: "text-gray-400" },
                          slate: {
                            bar: "bg-slate-500",
                            text: "text-slate-400",
                          },
                          blue: { bar: "bg-blue-500", text: "text-blue-400" },
                          purple: {
                            bar: "bg-purple-500",
                            text: "text-purple-400",
                          },
                          amber: {
                            bar: "bg-amber-500",
                            text: "text-amber-400",
                          },
                        };
                        const colors =
                          colorClasses[range.color] || colorClasses.gray;

                        return (
                          <div key={range.label}>
                            <div className="flex items-center justify-between mb-1">
                              <span
                                className={`text-sm font-medium ${colors.text}`}
                              >
                                {range.label}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-white font-bold">
                                  {range.count}
                                </span>
                                <span className="text-brand-500 text-xs">
                                  ({percentage}%)
                                </span>
                              </div>
                            </div>
                            <div className="h-3 bg-brand-800 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${colors.bar} rounded-full transition-all`}
                                style={{ width: `${barWidth}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* High-Value Contact List */}
                  {budgetData
                    .filter((b) => b.tier === "whale" && b.count > 0)
                    .map((range) => (
                      <div
                        key={range.label}
                        className="bg-brand-900/50 border border-amber-500/30 rounded-xl p-4"
                      >
                        <h3 className="text-sm font-semibold text-amber-400 mb-3">
                          🐋 Whales ({range.label}) — {range.count} contacts
                        </h3>
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                          {range.contacts.map((contact) => (
                            <div
                              key={contact.id}
                              className="flex items-center justify-between p-2 rounded-lg bg-brand-800/30 text-sm"
                            >
                              <div>
                                <span className="text-white font-medium">
                                  {contact.firstName} {contact.lastName}
                                </span>
                                <span className="text-brand-500 ml-2 font-mono text-xs">
                                  {contact.email}
                                </span>
                              </div>
                              <div className="flex gap-1">
                                {(contact.tags || [])
                                  .filter((t) => t.includes("backing:"))
                                  .slice(0, 1)
                                  .map((tag, i) => (
                                    <span
                                      key={i}
                                      className="px-2 py-0.5 rounded text-xs bg-emerald-500/20 text-emerald-400"
                                    >
                                      {tag.replace("backing:", "")}
                                    </span>
                                  ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                  {/* Premium Buyers List */}
                  {budgetData
                    .filter((b) => b.tier === "high" && b.count > 0)
                    .map((range) => (
                      <div
                        key={range.label}
                        className="bg-brand-900/50 border border-purple-500/30 rounded-xl p-4"
                      >
                        <h3 className="text-sm font-semibold text-purple-400 mb-3">
                          💎 Premium Buyers ({range.label}) — {range.count}{" "}
                          contacts
                        </h3>
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                          {range.contacts.map((contact) => (
                            <div
                              key={contact.id}
                              className="flex items-center justify-between p-2 rounded-lg bg-brand-800/30 text-sm"
                            >
                              <div>
                                <span className="text-white font-medium">
                                  {contact.firstName} {contact.lastName}
                                </span>
                                <span className="text-brand-500 ml-2 font-mono text-xs">
                                  {contact.email}
                                </span>
                              </div>
                              <div className="flex gap-1">
                                {(contact.tags || [])
                                  .filter((t) => t.includes("backing:"))
                                  .slice(0, 1)
                                  .map((tag, i) => (
                                    <span
                                      key={i}
                                      className="px-2 py-0.5 rounded text-xs bg-emerald-500/20 text-emerald-400"
                                    >
                                      {tag.replace("backing:", "")}
                                    </span>
                                  ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                  {/* Insight */}
                  {totalWithBudget > 0 && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                      <p className="text-sm text-amber-200">
                        💡{" "}
                        <span className="font-semibold">
                          {Math.round(
                            (highValueContacts / totalWithBudget) * 100
                          )}
                          % of respondents
                        </span>{" "}
                        are high-value prospects ($750+), representing{" "}
                        <span className="font-semibold">
                          ${highValueRevenuePotential.toLocaleString()}
                        </span>{" "}
                        in potential revenue.
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}
          </section>
        )}

        {/* Acquisition Channel Analysis */}
        {contacts.length > 0 && (
          <section className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-2 py-1 rounded bg-indigo-600 text-white text-xs font-bold">
                ACQUISITION
              </span>
              <h2 className="text-lg font-semibold text-white">
                Acquisition Channel Analysis
              </h2>
            </div>

            {(() => {
              // Source field ID from GHL customFields
              const SOURCE_FIELD_ID = "vRdUaTDucKWB7y1BF7GE";

              // Get source value from contact's customFields
              const getContactSource = (
                contact: Contact
              ): string | undefined => {
                const field = contact.customFields?.find(
                  (f) => f.id === SOURCE_FIELD_ID
                );
                return field?.value as string | undefined;
              };

              // Check if contact is VIP (completed survey)
              const isVip = (contact: Contact): boolean => {
                return (contact.tags || []).some(
                  (t) => normalizeTag(t) === "vip-survey-complete"
                );
              };

              // Check if contact is high-intent (definite or likely backer)
              const isHighIntent = (contact: Contact): boolean => {
                const tags = contact.tags || [];
                return tags.some(
                  (t) =>
                    normalizeTag(t) === "backing:definite" ||
                    normalizeTag(t) === "backing:definitely" ||
                    normalizeTag(t) === "backing:likely"
                );
              };

              // Acquisition channels based on survey values
              const CHANNELS = [
                {
                  value: "Instagram",
                  label: "Instagram",
                  color: "pink",
                  icon: "📸",
                },
                {
                  value: "Referral / Friend",
                  label: "Referral / Friend",
                  color: "emerald",
                  icon: "👥",
                },
                { value: "TikTok", label: "TikTok", color: "cyan", icon: "🎵" },
                { value: "Other", label: "Other", color: "slate", icon: "🔗" },
              ];

              // Categorize contacts
              const channelData = CHANNELS.map((channel) => {
                const matchingContacts = contacts.filter(
                  (c) => getContactSource(c) === channel.value
                );
                const vipContacts = matchingContacts.filter(isVip);
                const highIntentContacts =
                  matchingContacts.filter(isHighIntent);

                return {
                  ...channel,
                  count: matchingContacts.length,
                  contacts: matchingContacts,
                  vipCount: vipContacts.length,
                  highIntentCount: highIntentContacts.length,
                  conversionRate:
                    matchingContacts.length > 0
                      ? Math.round(
                          (vipContacts.length / matchingContacts.length) * 100
                        )
                      : 0,
                };
              });

              // Cold/unattributed contacts (no source data)
              const attributedContacts = contacts.filter((c) =>
                getContactSource(c)
              );
              const unattributedContacts = contacts.filter(
                (c) => !getContactSource(c)
              );
              const unattributedVip = unattributedContacts.filter(isVip);

              const totalAttributed = attributedContacts.length;
              const totalHighIntent = channelData.reduce(
                (acc, c) => acc + c.highIntentCount,
                0
              );
              const maxCount = Math.max(...channelData.map((c) => c.count), 1);

              // Sort by high-intent count for insights
              const sortedByIntent = [...channelData].sort(
                (a, b) => b.highIntentCount - a.highIntentCount
              );
              const topChannel = sortedByIntent[0];

              return (
                <div className="space-y-4">
                  {/* Summary Stats */}
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-brand-900/50 border border-indigo-500/30 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-indigo-400">
                        {totalAttributed}
                      </p>
                      <p className="text-xs text-brand-400 mt-1">
                        Attributed Sources
                      </p>
                    </div>
                    <div className="bg-brand-900/50 border border-gray-500/30 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-gray-400">
                        {unattributedContacts.length}
                      </p>
                      <p className="text-xs text-brand-400 mt-1">
                        Dark Traffic
                      </p>
                    </div>
                    <div className="bg-brand-900/50 border border-emerald-500/30 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-emerald-400">
                        {totalHighIntent}
                      </p>
                      <p className="text-xs text-brand-400 mt-1">
                        High-Intent (Definite/Likely)
                      </p>
                    </div>
                    <div className="bg-brand-900/50 border border-pink-500/30 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-pink-400">
                        {topChannel && topChannel.count > 0
                          ? topChannel.icon
                          : "—"}
                      </p>
                      <p className="text-xs text-brand-400 mt-1">Top Channel</p>
                    </div>
                  </div>

                  {/* Channel Distribution */}
                  <div className="bg-brand-900/50 border border-indigo-500/30 rounded-xl p-4">
                    <h3 className="text-sm font-semibold text-indigo-400 mb-4">
                      Channel Performance
                    </h3>
                    <div className="space-y-3">
                      {channelData.map((channel) => {
                        const barWidth = (channel.count / maxCount) * 100;

                        const colorClasses: Record<
                          string,
                          { bar: string; text: string; badge: string }
                        > = {
                          pink: {
                            bar: "bg-pink-500",
                            text: "text-pink-400",
                            badge: "bg-pink-500/20 text-pink-300",
                          },
                          emerald: {
                            bar: "bg-emerald-500",
                            text: "text-emerald-400",
                            badge: "bg-emerald-500/20 text-emerald-300",
                          },
                          cyan: {
                            bar: "bg-cyan-500",
                            text: "text-cyan-400",
                            badge: "bg-cyan-500/20 text-cyan-300",
                          },
                          slate: {
                            bar: "bg-slate-500",
                            text: "text-slate-400",
                            badge: "bg-slate-500/20 text-slate-300",
                          },
                        };
                        const colors =
                          colorClasses[channel.color] || colorClasses.slate;

                        return (
                          <div key={channel.value}>
                            <div className="flex items-center justify-between mb-1">
                              <span
                                className={`text-sm font-medium ${colors.text}`}
                              >
                                {channel.icon} {channel.label}
                              </span>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`text-xs px-2 py-0.5 rounded ${colors.badge}`}
                                >
                                  {channel.highIntentCount} high-intent
                                </span>
                                <span className="text-white font-bold">
                                  {channel.count}
                                </span>
                              </div>
                            </div>
                            <div className="h-3 bg-brand-800 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${colors.bar} rounded-full transition-all`}
                                style={{ width: `${barWidth}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}

                      {/* Dark Traffic Row */}
                      <div className="mt-4 pt-4 border-t border-brand-700">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-500">
                            ❓ Unattributed (Dark Traffic)
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="text-xs px-2 py-0.5 rounded bg-gray-500/20 text-gray-400">
                              {unattributedVip.length} completed survey
                            </span>
                            <span className="text-gray-400 font-bold">
                              {unattributedContacts.length}
                            </span>
                          </div>
                        </div>
                        <div className="h-3 bg-brand-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gray-600 rounded-full transition-all"
                            style={{
                              width: `${
                                (unattributedContacts.length /
                                  Math.max(
                                    maxCount,
                                    unattributedContacts.length
                                  )) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* High-Intent by Channel */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-brand-900/50 border border-emerald-500/30 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-emerald-400 mb-3">
                        🎯 High-Intent Leads by Channel
                      </h3>
                      <div className="space-y-2">
                        {sortedByIntent
                          .filter((c) => c.highIntentCount > 0)
                          .map((channel) => (
                            <div
                              key={channel.value}
                              className="flex items-center justify-between"
                            >
                              <span className="text-sm text-brand-300">
                                {channel.icon} {channel.label}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-emerald-400 font-bold">
                                  {channel.highIntentCount}
                                </span>
                                <span className="text-brand-500 text-xs">
                                  (
                                  {channel.count > 0
                                    ? Math.round(
                                        (channel.highIntentCount /
                                          channel.count) *
                                          100
                                      )
                                    : 0}
                                  % of channel)
                                </span>
                              </div>
                            </div>
                          ))}
                        {sortedByIntent.filter((c) => c.highIntentCount > 0)
                          .length === 0 && (
                          <p className="text-brand-500 text-sm">
                            No high-intent leads yet
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="bg-brand-900/50 border border-gray-500/30 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-gray-400 mb-3">
                        🔍 Dark Traffic Analysis
                      </h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-brand-400">
                            Total unattributed
                          </span>
                          <span className="text-white font-medium">
                            {unattributedContacts.length}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-brand-400">
                            Completed VIP survey
                          </span>
                          <span className="text-white font-medium">
                            {unattributedVip.length}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-brand-400">
                            Cold (no survey)
                          </span>
                          <span className="text-white font-medium">
                            {unattributedContacts.length -
                              unattributedVip.length}
                          </span>
                        </div>
                        <p className="text-brand-500 text-xs mt-2 pt-2 border-t border-brand-700">
                          💡 Add UTM parameters to track these sources
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Insight */}
                  {totalAttributed > 0 &&
                    topChannel &&
                    topChannel.count > 0 && (
                      <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                        <p className="text-sm text-indigo-200">
                          💡{" "}
                          <span className="font-semibold">
                            {topChannel.icon} {topChannel.label}
                          </span>{" "}
                          is your strongest channel with{" "}
                          <span className="font-semibold">
                            {topChannel.highIntentCount} high-intent leads
                          </span>
                          .
                          {unattributedContacts.length > 0 && (
                            <>
                              {" "}
                              You have{" "}
                              <span className="font-semibold">
                                {unattributedContacts.length} dark traffic
                                contacts
                              </span>{" "}
                              — consider adding UTM tracking to capture source
                              data.
                            </>
                          )}
                        </p>
                      </div>
                    )}
                </div>
              );
            })()}
          </section>
        )}

        {/* Funnel Efficiency by Persona */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="px-2 py-1 rounded bg-cyan-600 text-white text-xs font-bold">
                FUNNEL
              </span>
              <h2 className="text-lg font-semibold text-white">
                Funnel Efficiency by Persona
              </h2>
            </div>
            <button
              onClick={fetchFunnelData}
              disabled={funnelLoading}
              className="px-4 py-2 rounded-lg bg-cyan-700 text-white text-sm font-medium hover:bg-cyan-600 disabled:opacity-50 transition-colors"
            >
              {funnelLoading ? "Loading..." : "Fetch Funnel Data"}
            </button>
          </div>

          {funnelError && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4">
              <p className="text-red-400 text-sm">{funnelError}</p>
              <p className="text-red-400/70 text-xs mt-1">
                Note: Requires POSTHOG_PERSONAL_API_KEY and POSTHOG_PROJECT_ID
                in env
              </p>
            </div>
          )}

          {!funnelData && !funnelLoading && !funnelError && (
            <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-8 text-center">
              <p className="text-brand-400">
                Click &quot;Fetch Funnel Data&quot; to load PostHog events
              </p>
              <p className="text-brand-500 text-sm mt-2">
                Cross-references PostHog events with GHL persona tags
              </p>
            </div>
          )}

          {funnelData && (
            <div className="space-y-4">
              {/* Overall Funnel */}
              <div className="bg-brand-900/50 border border-cyan-500/30 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-cyan-400 mb-4">
                  VIP Survey Funnel (Last 30 Days)
                </h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 text-center p-4 rounded-lg bg-brand-800/50">
                    <p className="text-3xl font-bold text-amber-400">
                      {funnelData.funnel.surveyStarted}
                    </p>
                    <p className="text-xs text-brand-400 mt-1">
                      Survey Started
                    </p>
                  </div>
                  <div className="flex flex-col items-center text-brand-500">
                    <span className="text-lg">→</span>
                    <span className="text-xs text-emerald-400 font-semibold">
                      {funnelData.funnel.conversionRate}%
                    </span>
                  </div>
                  <div className="flex-1 text-center p-4 rounded-lg bg-brand-800/50">
                    <p className="text-3xl font-bold text-emerald-400">
                      {funnelData.funnel.surveyCompleted}
                    </p>
                    <p className="text-xs text-brand-400 mt-1">
                      Survey Completed
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm border-t border-brand-800 pt-4">
                  <div>
                    <p className="text-brand-500 text-xs">Conversion Rate</p>
                    <p className="font-bold text-emerald-400 text-lg">
                      {funnelData.funnel.conversionRate}%
                    </p>
                  </div>
                  <div>
                    <p className="text-brand-500 text-xs">Drop-off Rate</p>
                    <p className="font-bold text-red-400 text-lg">
                      {funnelData.funnel.dropOffRate}%
                    </p>
                    <p className="text-brand-500 text-xs">
                      ({funnelData.funnel.dropOffs} users)
                    </p>
                  </div>
                  <div>
                    <p className="text-brand-500 text-xs">
                      Avg Completion Time
                    </p>
                    <p className="font-bold text-cyan-400 text-lg">
                      {funnelData.funnel.avgCompletionTimeMinutes < 60
                        ? `${funnelData.funnel.avgCompletionTimeMinutes} min`
                        : `${
                            Math.round(
                              (funnelData.funnel.avgCompletionTimeMinutes /
                                60) *
                                10
                            ) / 10
                          } hrs`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Drop-off Users */}
              {funnelData.dropOffUsers.length > 0 && (
                <div className="bg-brand-900/50 border border-red-500/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-red-400">
                      Drop-off Users ({funnelData.dropOffUsers.length})
                    </h3>
                    <span className="text-xs text-brand-500">
                      Started survey but didn&apos;t complete
                    </span>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {funnelData.dropOffUsers.map((user) => (
                      <div
                        key={user.email}
                        className="flex items-center justify-between p-2 rounded-lg bg-brand-800/30 text-sm"
                      >
                        <span className="text-white font-mono text-xs">
                          {user.email}
                        </span>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="text-brand-400">
                            Started:{" "}
                            {new Date(
                              user.surveyStartedAt
                            ).toLocaleDateString()}
                          </span>
                          <span
                            className={`font-medium ${
                              user.daysSinceStart <= 1
                                ? "text-amber-400"
                                : user.daysSinceStart <= 3
                                ? "text-orange-400"
                                : "text-red-400"
                            }`}
                          >
                            {user.daysSinceStart === 0
                              ? `${user.hoursSinceStart}h ago`
                              : `${user.daysSinceStart}d ago`}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-brand-500 mt-3 pt-3 border-t border-brand-800">
                    💡 Recent drop-offs (amber) may still complete. Older ones
                    (red) likely need a nudge email.
                  </p>
                </div>
              )}

              {/* Funnel by Persona */}
              <div className="bg-brand-900/50 border border-cyan-500/30 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-cyan-400 mb-4">
                  Conversion Rate by Persona
                </h3>

                {!segmentLayers && (
                  <p className="text-brand-500 text-sm">
                    Load contacts above to see persona breakdown
                  </p>
                )}

                {segmentLayers &&
                  (() => {
                    // Create a map of email -> journey data
                    const journeyMap = new Map(
                      funnelData.journeys.map((j) => [j.email.toLowerCase(), j])
                    );

                    // Calculate funnel metrics for each persona
                    const personaFunnels = PERSONA_SEGMENTS.map(
                      (personaDef) => {
                        // Get contacts that match this persona
                        const personaContacts = contacts.filter((c) =>
                          contactHasAnyTag(c, personaDef.tags)
                        );

                        // Match with journey data
                        let surveyStarted = 0;
                        let surveyCompleted = 0;
                        const completionTimes: number[] = [];

                        for (const contact of personaContacts) {
                          const email = contact.email?.toLowerCase();
                          if (!email) continue;

                          const journey = journeyMap.get(email);
                          if (!journey) continue;

                          if (journey.hasSurveyStarted) surveyStarted++;
                          if (journey.hasSurveyCompleted) {
                            surveyCompleted++;
                            if (
                              journey.surveyStartedAt &&
                              journey.surveyCompletedAt
                            ) {
                              const start = new Date(
                                journey.surveyStartedAt
                              ).getTime();
                              const end = new Date(
                                journey.surveyCompletedAt
                              ).getTime();
                              completionTimes.push((end - start) / 1000 / 60);
                            }
                          }
                        }

                        // Conversion: completed / started
                        const conversionRate =
                          surveyStarted > 0
                            ? Math.round(
                                (surveyCompleted / surveyStarted) * 100
                              )
                            : 0;
                        const dropOffRate =
                          surveyStarted > 0
                            ? Math.round(
                                ((surveyStarted - surveyCompleted) /
                                  surveyStarted) *
                                  100
                              )
                            : 0;
                        const avgTime =
                          completionTimes.length > 0
                            ? Math.round(
                                completionTimes.reduce((a, b) => a + b, 0) /
                                  completionTimes.length
                              )
                            : 0;

                        return {
                          ...personaDef,
                          surveyStarted,
                          surveyCompleted,
                          conversionRate,
                          dropOffRate,
                          avgTimeMinutes: avgTime,
                        };
                      }
                    ).sort((a, b) => b.conversionRate - a.conversionRate);

                    return (
                      <div className="space-y-3">
                        {personaFunnels.map((persona) => {
                          const colorClasses: Record<
                            string,
                            { text: string; bg: string; bar: string }
                          > = {
                            blue: {
                              text: "text-blue-400",
                              bg: "bg-blue-500/20",
                              bar: "bg-blue-500",
                            },
                            teal: {
                              text: "text-teal-400",
                              bg: "bg-teal-500/20",
                              bar: "bg-teal-500",
                            },
                            purple: {
                              text: "text-purple-400",
                              bg: "bg-purple-500/20",
                              bar: "bg-purple-500",
                            },
                            indigo: {
                              text: "text-indigo-400",
                              bg: "bg-indigo-500/20",
                              bar: "bg-indigo-500",
                            },
                          };
                          const colors =
                            colorClasses[persona.color] || colorClasses.blue;

                          return (
                            <div
                              key={persona.id}
                              className={`p-3 rounded-lg ${colors.bg} border border-white/5`}
                            >
                              <div className="flex items-center justify-between mb-2">
                                <span className={`font-medium ${colors.text}`}>
                                  {persona.name}
                                </span>
                                <div className="flex items-center gap-4 text-sm">
                                  <span className="text-brand-400">
                                    {persona.surveyStarted} started →{" "}
                                    {persona.surveyCompleted} completed
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="flex-1">
                                  <div className="h-2 bg-brand-800 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full ${colors.bar} rounded-full transition-all`}
                                      style={{
                                        width: `${Math.min(
                                          persona.conversionRate,
                                          100
                                        )}%`,
                                      }}
                                    />
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 text-sm min-w-[200px] justify-end">
                                  <span className="text-white font-bold">
                                    {persona.conversionRate}% conv
                                  </span>
                                  <span className="text-red-400">
                                    {persona.dropOffRate}% drop
                                  </span>
                                  <span className="text-brand-400">
                                    {persona.avgTimeMinutes < 60
                                      ? `${persona.avgTimeMinutes}m`
                                      : `${
                                          Math.round(
                                            (persona.avgTimeMinutes / 60) * 10
                                          ) / 10
                                        }h`}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}

                        {/* Insight callout */}
                        {personaFunnels.length > 1 &&
                          personaFunnels[0].conversionRate > 0 && (
                            <div className="mt-4 p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                              <p className="text-cyan-300 text-sm">
                                <span className="font-bold">💡 Insight:</span>{" "}
                                {personaFunnels[0].name} users convert at{" "}
                                <span className="font-bold">
                                  {personaFunnels[0].conversionRate}%
                                </span>
                                {personaFunnels.filter(
                                  (p) => p.conversionRate > 0
                                ).length > 1 && (
                                  <>
                                    {" "}
                                    vs{" "}
                                    {
                                      personaFunnels[personaFunnels.length - 1]
                                        .name
                                    }{" "}
                                    at{" "}
                                    <span className="font-bold">
                                      {
                                        personaFunnels[
                                          personaFunnels.length - 1
                                        ].conversionRate
                                      }
                                      %
                                    </span>
                                  </>
                                )}
                                {personaFunnels[0].avgTimeMinutes > 0 && (
                                  <>
                                    {" "}
                                    with avg completion time of{" "}
                                    <span className="font-bold">
                                      {personaFunnels[0].avgTimeMinutes < 60
                                        ? `${personaFunnels[0].avgTimeMinutes} minutes`
                                        : `${
                                            Math.round(
                                              (personaFunnels[0]
                                                .avgTimeMinutes /
                                                60) *
                                                10
                                            ) / 10
                                          } hours`}
                                    </span>
                                  </>
                                )}
                                .
                              </p>
                            </div>
                          )}
                      </div>
                    );
                  })()}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
