"use client";

import { useState, useEffect, useCallback } from "react";

interface Contact {
  id: string;
  email?: string;
  firstName?: string;
  dateAdded?: string;
  tags?: string[];
  customFields?: Array<{ id: string; value: string | string[] }>;
}

interface CampaignRow {
  key: string;
  leads: number;
  vips: number;
  vipRate: number;
  spend: number;
  cpl: number | null;
  cpv: number | null;
  contacts: Contact[];
}

// Custom field IDs - Actual GHL field IDs from your account
const FIELD_IDS = {
  // UTM Parameters
  utm_source: "G8qy6sMA1rqeolxeXntO",
  utm_medium: "o95MuAOUhurOnehquCB8",
  utm_campaign: "NJyWJzadgahzHhdcl6E3",
  utm_content: "9BHaPHe2sov30QkcUVJZ",
  utm_term: "LklsUh1wJePuh13hTA6n",
  // Derived fields (already computed on submit)
  traffic_platform: "Ycy4eijC4UCmzqxKiM1j",
  traffic_type: "fTlBIWSbAwIZzxZcQCLM",
  // Context
  referrer: "FJqJ1UxnJWtgqCuN7MmP",
  landing_page: "WkzZfXjn6phOWKw2KK7n",
  page_submitted_from: "jIRxzWlB2Flx3fXqopWW",
  email_submitted_at: "dYYO6kkQC03c00ISadgF",
};

// Target thresholds (adjustable)
const TARGETS = {
  cpl: 5.00,      // Target cost per lead
  cpv: 15.00,     // Target cost per VIP
  vipRate: 40,    // Target VIP rate %
};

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
  // Exclude specific emails
  if (EXCLUDED_EMAILS.some(e => e.toLowerCase() === emailLower)) return true;
  // Exclude any email containing 'test'
  if (emailLower.includes("test")) return true;
  return false;
};

const filterTestContacts = (contacts: Contact[]): Contact[] => {
  return contacts.filter(c => !isTestEmail(c.email));
};

// Mock data for demo mode
const MOCK_CONTACTS: Contact[] = [
  // Campaign A - Good performer
  { id: "1", email: "alice@example.com", firstName: "Alice", dateAdded: "2024-01-15", tags: ["vip", "survey_complete"], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "video_testimonial_a" }
  ]},
  { id: "2", email: "bob@example.com", firstName: "Bob", dateAdded: "2024-01-16", tags: ["vip", "survey_complete"], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "video_testimonial_a" }
  ]},
  { id: "3", email: "carol@example.com", firstName: "Carol", dateAdded: "2024-01-17", tags: [], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "video_testimonial_a" }
  ]},
  { id: "4", email: "dave@example.com", firstName: "Dave", dateAdded: "2024-01-18", tags: ["vip", "survey_complete"], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "video_testimonial_a" }
  ]},
  { id: "5", email: "eve@example.com", firstName: "Eve", dateAdded: "2024-01-19", tags: [], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "video_testimonial_a" }
  ]},
  // Campaign B - Medium performer
  { id: "6", email: "frank@example.com", firstName: "Frank", dateAdded: "2024-01-20", tags: ["vip", "survey_complete"], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "carousel_benefits" }
  ]},
  { id: "7", email: "grace@example.com", firstName: "Grace", dateAdded: "2024-01-21", tags: [], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "carousel_benefits" }
  ]},
  { id: "8", email: "henry@example.com", firstName: "Henry", dateAdded: "2024-01-22", tags: [], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "carousel_benefits" }
  ]},
  { id: "9", email: "iris@example.com", firstName: "Iris", dateAdded: "2024-01-23", tags: ["vip", "survey_complete"], customFields: [
    { id: FIELD_IDS.utm_source, value: "meta" }, { id: FIELD_IDS.utm_campaign, value: "sleep_awareness_q1" }, { id: FIELD_IDS.utm_content, value: "carousel_benefits" }
  ]},
  // Campaign C - Lower performer (different campaign)
  { id: "10", email: "jack@example.com", firstName: "Jack", dateAdded: "2024-01-24", tags: [], customFields: [
    { id: FIELD_IDS.utm_source, value: "google" }, { id: FIELD_IDS.utm_campaign, value: "brand_search" }, { id: FIELD_IDS.utm_content, value: "text_ad_1" }
  ]},
  { id: "11", email: "kate@example.com", firstName: "Kate", dateAdded: "2024-01-25", tags: ["vip", "survey_complete"], customFields: [
    { id: FIELD_IDS.utm_source, value: "google" }, { id: FIELD_IDS.utm_campaign, value: "brand_search" }, { id: FIELD_IDS.utm_content, value: "text_ad_1" }
  ]},
  { id: "12", email: "leo@example.com", firstName: "Leo", dateAdded: "2024-01-26", tags: [], customFields: [
    { id: FIELD_IDS.utm_source, value: "google" }, { id: FIELD_IDS.utm_campaign, value: "brand_search" }, { id: FIELD_IDS.utm_content, value: "text_ad_1" }
  ]},
  // Organic/direct traffic
  { id: "13", email: "mia@example.com", firstName: "Mia", dateAdded: "2024-01-27", tags: ["vip", "survey_complete"], customFields: [] },
  { id: "14", email: "noah@example.com", firstName: "Noah", dateAdded: "2024-01-28", tags: ["vip", "survey_complete"], customFields: [] },
  { id: "15", email: "olivia@example.com", firstName: "Olivia", dateAdded: "2024-01-29", tags: [], customFields: [] },
];

const MOCK_POSTHOG_STATS = {
  pageviews: 2847,
  emailSubmits: 15,
  vipCompletes: 8,
  dateRange: { from: "2024-01-01", to: "2024-01-30", days: 30 },
  source: "posthog" as const,
};

const MOCK_SPEND_DATA: Record<string, number> = {
  // By utm_content (creative level)
  "utm_content:video_testimonial_a": 25.00,
  "utm_content:carousel_benefits": 18.50,
  "utm_content:text_ad_1": 12.00,
  "utm_content:(not set)": 0,
  // By utm_campaign
  "utm_campaign:sleep_awareness_q1": 43.50,
  "utm_campaign:brand_search": 12.00,
  "utm_campaign:(not set)": 0,
  // By utm_term (audience)
  "utm_term:(not set)": 55.50,
  // Platform level
  "platform:meta": 43.50,
  "platform:google": 12.00,
  "platform:(direct)": 0,
};

export default function AdsPerformancePage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  // Mock mode state
  const [mockMode, setMockMode] = useState(false);

  // Data state
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [contactsError, setContactsError] = useState("");

  // Spend inputs (keyed by campaign/creative/audience)
  const [spendInputs, setSpendInputs] = useState<Record<string, number>>({});

  // Group by selection
  const [groupBy, setGroupBy] = useState<"utm_content" | "utm_campaign" | "utm_term">("utm_content");

  // Funnel stats (from PostHog API or manual input)
  const [pageviewCount, setPageviewCount] = useState<number>(0);
  const [posthogStats, setPosthogStats] = useState<{
    pageviews: number;
    emailSubmits: number;
    vipCompletes: number;
    dateRange?: { from: string; to: string; days: number };
    source: "posthog" | "manual";
  } | null>(null);
  const [posthogLoading, setPosthogLoading] = useState(false);
  const [posthogError, setPosthogError] = useState<string | null>(null);
  const [funnelDays, setFunnelDays] = useState(30);

  // Time series total spend
  const [totalPeriodSpend, setTotalPeriodSpend] = useState<number>(0);

  // Check auth
  useEffect(() => {
    const stored = localStorage.getItem("sb_analytics_auth");
    if (stored === "true") {
      setIsAuthenticated(true);
    }
    setChecking(false);
  }, []);

  // Load saved spend data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("sb_ads_spend");
    if (saved) {
      try {
        setSpendInputs(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
    // Load pageview count
    const savedPageviews = localStorage.getItem("sb_ads_pageviews");
    if (savedPageviews) {
      try {
        setPageviewCount(parseInt(savedPageviews, 10) || 0);
      } catch {
        // ignore
      }
    }
    // Load total period spend
    const savedTotalSpend = localStorage.getItem("sb_ads_total_spend");
    if (savedTotalSpend) {
      try {
        setTotalPeriodSpend(parseFloat(savedTotalSpend) || 0);
      } catch {
        // ignore
      }
    }
  }, []);

  // Save spend data to localStorage
  const saveSpend = useCallback((data: Record<string, number>) => {
    localStorage.setItem("sb_ads_spend", JSON.stringify(data));
  }, []);

  // Handle pageview count change (manual override)
  const handlePageviewChange = useCallback((value: number) => {
    setPageviewCount(value);
    localStorage.setItem("sb_ads_pageviews", value.toString());
    // Clear PostHog stats when manually overriding
    setPosthogStats(null);
  }, []);

  // Handle total period spend change
  const handleTotalSpendChange = useCallback((value: number) => {
    setTotalPeriodSpend(value);
    localStorage.setItem("sb_ads_total_spend", value.toString());
  }, []);

  // Fetch PostHog stats
  const fetchPosthogStats = useCallback(async (days: number = 30) => {
    setPosthogLoading(true);
    setPosthogError(null);
    try {
      const res = await fetch(`/api/posthog-stats?days=${days}`);
      const data = await res.json();
      
      if (data.error) {
        if (data.manual) {
          // API not configured, fall back to manual mode
          setPosthogError(data.message || "PostHog API not configured - use manual input");
          setPosthogStats(null);
        } else {
          setPosthogError(data.error);
        }
      } else {
        setPosthogStats({
          pageviews: data.pageviews,
          emailSubmits: data.emailSubmits,
          vipCompletes: data.vipCompletes,
          dateRange: data.dateRange,
          source: "posthog",
        });
        // Also update the pageview count state
        setPageviewCount(data.pageviews);
      }
    } catch (err) {
      setPosthogError("Failed to fetch PostHog stats");
      console.error(err);
    } finally {
      setPosthogLoading(false);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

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

  const fetchContacts = useCallback(async () => {
    setContactsLoading(true);
    setContactsError("");
    try {
      const res = await fetch("/api/contacts");
      const data = await res.json();
      if (res.ok) {
        // Filter out test emails
        const filteredContacts = filterTestContacts(data.contacts || []);
        setContacts(filteredContacts);
      } else {
        setContactsError(data.error || "Failed to fetch contacts");
      }
    } catch {
      setContactsError("Network error");
    } finally {
      setContactsLoading(false);
    }
  }, []);

  // Load mock data
  const loadMockData = useCallback(() => {
    setContacts([...MOCK_CONTACTS]);
    setPosthogStats({ ...MOCK_POSTHOG_STATS });
    setPageviewCount(MOCK_POSTHOG_STATS.pageviews);
    setSpendInputs({ ...MOCK_SPEND_DATA });
    setTotalPeriodSpend(55.50); // Sum of mock spend
    setContactsLoading(false);
    setPosthogLoading(false);
  }, []);

  // Toggle mock mode effect
  useEffect(() => {
    if (mockMode) {
      loadMockData();
    }
  }, [mockMode, loadMockData]);

  // Reset mock data
  const resetMockData = useCallback(() => {
    loadMockData();
  }, [loadMockData]);

  // Helper to get UTM value from contact using mapped GHL field IDs
  const getUtmValue = (contact: Contact, field: string): string | undefined => {
    if (!contact.customFields) return undefined;
    
    // Get the actual GHL field ID from our mapping
    const fieldId = FIELD_IDS[field as keyof typeof FIELD_IDS];
    
    if (fieldId) {
      // Look up by the mapped field ID
      const customField = contact.customFields.find((f) => f.id === fieldId);
      if (customField) {
        return Array.isArray(customField.value) ? customField.value[0] : customField.value;
      }
    }
    
    // Fallback: check tags for utm patterns
    const tags = contact.tags || [];
    const prefix = field.replace("utm_", "") + ":";
    const tag = tags.find(t => t.startsWith(prefix) || t.startsWith(`utm-${field.replace("utm_", "")}:`));
    if (tag) {
      return tag.split(":")[1];
    }

    // Check for source tag patterns
    if (field === "utm_content") {
      const contentTag = tags.find(t => t.startsWith("content:") || t.startsWith("creative:"));
      if (contentTag) return contentTag.split(":")[1];
    }
    if (field === "utm_campaign") {
      const campaignTag = tags.find(t => t.startsWith("campaign:"));
      if (campaignTag) return campaignTag.split(":")[1];
    }

    return undefined;
  };

  // Get traffic platform - prefer stored field, then derive from utm_source
  const getTrafficPlatform = (contact: Contact): string => {
    // First: Check if we have a stored traffic_platform field
    const storedPlatform = getUtmValue(contact, "traffic_platform");
    if (storedPlatform) {
      return storedPlatform;
    }

    // Fall back: derive from utm_source
    const source = getUtmValue(contact, "utm_source")?.toLowerCase();
    if (source) {
      if (source.includes("facebook") || source.includes("fb") || source.includes("meta") || source.includes("instagram") || source.includes("ig")) {
        return "Meta";
      }
      if (source.includes("tiktok") || source.includes("tt")) {
        return "TikTok";
      }
      if (source.includes("google") || source.includes("youtube") || source.includes("yt")) {
        return "Google";
      }
      if (source.includes("bing") || source.includes("microsoft")) {
        return "Microsoft";
      }
      if (source.includes("twitter") || source.includes("x.com")) {
        return "X/Twitter";
      }
      if (source.includes("linkedin")) {
        return "LinkedIn";
      }
      if (source.includes("pinterest")) {
        return "Pinterest";
      }
      // Return capitalized source as platform
      return source.charAt(0).toUpperCase() + source.slice(1);
    }

    return "Direct/Unknown";
  };

  // Analyze data grouped by selected field
  const analyzeData = (): CampaignRow[] => {
    const groups: Record<string, { leads: Contact[]; vips: Contact[] }> = {};

    for (const contact of contacts) {
      const value = getUtmValue(contact, groupBy) || "(not set)";
      const isVip = contact.tags?.includes("vip-survey-complete");

      if (!groups[value]) {
        groups[value] = { leads: [], vips: [] };
      }
      groups[value].leads.push(contact);
      if (isVip) {
        groups[value].vips.push(contact);
      }
    }

    return Object.entries(groups)
      .map(([key, data]) => {
        const leads = data.leads.length;
        const vips = data.vips.length;
        const vipRate = leads > 0 ? Math.round((vips / leads) * 100) : 0;
        const spend = spendInputs[`${groupBy}:${key}`] || 0;
        const cpl = spend > 0 && leads > 0 ? spend / leads : null;
        const cpv = spend > 0 && vips > 0 ? spend / vips : null;

        return {
          key,
          leads,
          vips,
          vipRate,
          spend,
          cpl,
          cpv,
          contacts: data.leads,
        };
      })
      .sort((a, b) => b.leads - a.leads);
  };

  // Get performance status
  const getStatus = (row: CampaignRow): { label: string; color: string; action: string } => {
    if (row.spend === 0) {
      return { label: "No spend data", color: "gray", action: "Enter spend to analyze" };
    }

    const cplGood = row.cpl !== null && row.cpl < TARGETS.cpl;
    const vipRateGood = row.vipRate >= TARGETS.vipRate;

    if (cplGood && vipRateGood) {
      return { label: "SCALE", color: "emerald", action: "Increase budget" };
    }
    if (cplGood && !vipRateGood) {
      return { label: "BAD TRAFFIC", color: "red", action: "Cheap leads, low quality - review targeting" };
    }
    if (!cplGood && vipRateGood) {
      return { label: "OPTIMIZE", color: "amber", action: "Good quality, optimize creative for lower CPL" };
    }
    return { label: "REVIEW", color: "orange", action: "High cost, low quality - consider pausing" };
  };

  const handleSpendChange = (key: string, value: number) => {
    const newSpend = { ...spendInputs, [key]: value };
    setSpendInputs(newSpend);
    saveSpend(newSpend);
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="bg-brand-900/50 border border-brand-800 rounded-2xl p-6">
            <h1 className="text-xl font-bold text-white mb-4 text-center">
              Ad Performance Access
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
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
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

  const rows = contacts.length > 0 ? analyzeData() : [];
  const totals = rows.reduce(
    (acc, row) => ({
      leads: acc.leads + row.leads,
      vips: acc.vips + row.vips,
      spend: acc.spend + row.spend,
    }),
    { leads: 0, vips: 0, spend: 0 }
  );

  return (
    <div className="min-h-screen bg-brand-950 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Ad Test Performance</h1>
            <p className="text-brand-400 text-sm mt-1">CPL / CPV / Email→VIP Analysis</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMockMode(!mockMode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                mockMode
                  ? "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                  : "bg-brand-800/50 text-brand-400 border border-brand-700/50 hover:text-brand-300"
              }`}
            >
              {mockMode ? "🧪 Mock Mode" : "Mock Mode"}
            </button>
            <a href="/analytics" className="text-brand-400 hover:text-white text-sm">Main Analytics →</a>
            <a href="/admin/lifecycle" className="text-brand-400 hover:text-white text-sm">Lifecycle →</a>
            <button onClick={handleLogout} className="text-brand-400 hover:text-white text-sm">Logout</button>
          </div>
        </div>

        {/* Mock Mode Banner */}
        {mockMode && (
          <div className="mb-6 p-3 rounded-lg bg-amber-500/10 border border-amber-400/20">
            <p className="text-xs text-amber-300">
              <span className="font-semibold">Mock Mode Active:</span> Using sample data for demonstration.
              Spend inputs and data changes won&apos;t affect real analytics.
              <button
                onClick={resetMockData}
                className="ml-2 underline hover:no-underline"
              >
                Reset mock data
              </button>
            </p>
          </div>
        )}

        {/* Targets Reference */}
        <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4 mb-6">
          <p className="text-brand-400 text-sm mb-2">Current Targets:</p>
          <div className="flex gap-6 text-sm">
            <span className="text-white">CPL Target: <span className="text-emerald-400">${TARGETS.cpl.toFixed(2)}</span></span>
            <span className="text-white">CPV Target: <span className="text-emerald-400">${TARGETS.cpv.toFixed(2)}</span></span>
            <span className="text-white">VIP Rate Target: <span className="text-emerald-400">{TARGETS.vipRate}%</span></span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={mockMode ? resetMockData : fetchContacts}
            disabled={contactsLoading}
            className={`px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-50 ${
              mockMode 
                ? "bg-amber-600 text-white hover:bg-amber-500" 
                : "bg-indigo-600 text-white hover:bg-indigo-500"
            }`}
          >
            {contactsLoading ? "Loading..." : mockMode ? "Reset Mock Data" : "Fetch Data"}
          </button>

          <div className="flex items-center gap-2">
            <span className="text-brand-400 text-sm">Group by:</span>
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as typeof groupBy)}
              className="px-4 py-2 rounded-lg bg-brand-900 border border-brand-700 text-white text-sm focus:outline-none focus:border-brand-500"
            >
              <option value="utm_content">Creative (utm_content)</option>
              <option value="utm_campaign">Campaign (utm_campaign)</option>
              <option value="utm_term">Audience (utm_term)</option>
            </select>
          </div>
        </div>

        {contactsError && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
            <p className="text-red-400 text-sm">{contactsError}</p>
          </div>
        )}

        {/* Debug: Custom Fields Breakdown */}
        {contacts.length > 0 && (
          <details className="mb-6 bg-brand-900/50 border border-brand-800 rounded-xl">
            <summary className="p-4 cursor-pointer text-brand-400 hover:text-white transition-colors">
              🔍 Debug: Custom Field Mapping ({contacts.length} contacts)
            </summary>
            <div className="p-4 border-t border-brand-800">
              {(() => {
                // Collect all unique custom field IDs and their values
                const fieldStats: Record<string, { count: number; sampleValues: string[] }> = {};
                
                for (const contact of contacts) {
                  if (contact.customFields) {
                    for (const field of contact.customFields) {
                      const value = Array.isArray(field.value) ? field.value[0] : field.value;
                      if (!fieldStats[field.id]) {
                        fieldStats[field.id] = { count: 0, sampleValues: [] };
                      }
                      fieldStats[field.id].count++;
                      if (value && fieldStats[field.id].sampleValues.length < 3 && !fieldStats[field.id].sampleValues.includes(value)) {
                        fieldStats[field.id].sampleValues.push(value);
                      }
                    }
                  }
                }

                const sortedFields = Object.entries(fieldStats).sort((a, b) => b[1].count - a[1].count);
                
                // Check for UTM-like fields
                const utmFields = sortedFields.filter(([id, data]) => 
                  id.toLowerCase().includes('utm') || 
                  data.sampleValues.some(v => 
                    v.includes('facebook') || v.includes('instagram') || v.includes('tiktok') ||
                    v.includes('paid') || v.includes('organic') || v.includes('cpc')
                  )
                );

                return (
                  <div className="space-y-4">
                    <div className="text-sm text-brand-300 mb-4">
                      <p>This shows all custom field IDs found in your GHL contacts.</p>
                      <p className="text-amber-400 mt-2">⚠️ If UTM fields aren&apos;t showing data, you may need to map the correct field IDs below.</p>
                    </div>
                    
                    {utmFields.length > 0 && (
                      <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                        <div className="text-emerald-400 font-medium mb-2">Likely UTM Fields Detected:</div>
                        {utmFields.map(([id, data]) => (
                          <div key={id} className="text-sm text-brand-300">
                            <code className="text-emerald-300">{id}</code>: {data.count} contacts, samples: {data.sampleValues.join(", ") || "(empty)"}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="text-white font-medium mb-2">All Custom Fields ({sortedFields.length} unique fields):</div>
                    <div className="max-h-64 overflow-y-auto space-y-1 text-xs font-mono">
                      {sortedFields.map(([id, data]) => (
                        <div key={id} className="flex items-start gap-2 p-2 bg-brand-800/50 rounded">
                          <span className="text-brand-400 w-8 text-right">{data.count}x</span>
                          <code className="text-cyan-400 break-all flex-1">{id}</code>
                          <span className="text-brand-500 truncate max-w-xs" title={data.sampleValues.join(", ")}>
                            {data.sampleValues.length > 0 ? data.sampleValues.join(", ") : "(no values)"}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    {sortedFields.length === 0 && (
                      <div className="text-amber-400 text-sm">
                        No custom fields found in contacts. UTM data may not be saving to GHL.
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </details>
        )}

        {contacts.length > 0 && (
          <>
            {/* Summary */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-white">{totals.leads}</p>
                <p className="text-brand-400 text-xs mt-1">Total Leads</p>
              </div>
              <div className="bg-brand-900/50 border border-emerald-500/30 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-emerald-400">{totals.vips}</p>
                <p className="text-brand-400 text-xs mt-1">Total VIPs</p>
              </div>
              <div className="bg-brand-900/50 border border-purple-500/30 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-purple-400">
                  {totals.leads > 0 ? Math.round((totals.vips / totals.leads) * 100) : 0}%
                </p>
                <p className="text-brand-400 text-xs mt-1">Overall VIP Rate</p>
              </div>
              <div className="bg-brand-900/50 border border-amber-500/30 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-amber-400">${totals.spend.toFixed(2)}</p>
                <p className="text-brand-400 text-xs mt-1">Total Spend</p>
              </div>
              <div className="bg-brand-900/50 border border-cyan-500/30 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-cyan-400">
                  {totals.spend > 0 && totals.leads > 0 
                    ? `$${(totals.spend / totals.leads).toFixed(2)}` 
                    : "—"}
                </p>
                <p className="text-brand-400 text-xs mt-1">Blended CPL</p>
              </div>
            </div>

            {/* Performance Table */}
            <div className="bg-brand-900/50 border border-brand-800 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-brand-800 bg-brand-900/50">
                      <th className="text-left text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">
                        {groupBy.replace("utm_", "")}
                      </th>
                      <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Leads</th>
                      <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">VIPs</th>
                      <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">VIP %</th>
                      <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Spend</th>
                      <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">CPL</th>
                      <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">CPV</th>
                      <th className="text-center text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const status = getStatus(row);
                      const statusColors: Record<string, string> = {
                        emerald: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
                        red: "bg-red-500/20 text-red-400 border-red-500/30",
                        amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
                        orange: "bg-orange-500/20 text-orange-400 border-orange-500/30",
                        gray: "bg-gray-500/20 text-gray-400 border-gray-500/30",
                      };

                      return (
                        <tr key={row.key} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                          <td className="p-4">
                            <span className="text-white font-medium">{row.key}</span>
                          </td>
                          <td className="p-4 text-right text-white">{row.leads}</td>
                          <td className="p-4 text-right text-emerald-400">{row.vips}</td>
                          <td className="p-4 text-right">
                            <span className={row.vipRate >= TARGETS.vipRate ? "text-emerald-400" : "text-amber-400"}>
                              {row.vipRate}%
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <input
                              type="number"
                              value={row.spend || ""}
                              onChange={(e) => handleSpendChange(`${groupBy}:${row.key}`, parseFloat(e.target.value) || 0)}
                              placeholder="0.00"
                              className="w-24 px-2 py-1 rounded bg-brand-950 border border-brand-700 text-white text-right text-sm focus:outline-none focus:border-brand-500"
                              step="0.01"
                              min="0"
                            />
                          </td>
                          <td className="p-4 text-right">
                            {row.cpl !== null ? (
                              <span className={row.cpl < TARGETS.cpl ? "text-emerald-400" : "text-red-400"}>
                                ${row.cpl.toFixed(2)}
                              </span>
                            ) : (
                              <span className="text-brand-500">—</span>
                            )}
                          </td>
                          <td className="p-4 text-right">
                            {row.cpv !== null ? (
                              <span className={row.cpv < TARGETS.cpv ? "text-emerald-400" : "text-red-400"}>
                                ${row.cpv.toFixed(2)}
                              </span>
                            ) : (
                              <span className="text-brand-500">—</span>
                            )}
                          </td>
                          <td className="p-4 text-center">
                            <span 
                              className={`px-2 py-1 rounded text-xs font-semibold border ${statusColors[status.color]}`}
                              title={status.action}
                            >
                              {status.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Decision Rules Legend */}
            <div className="mt-6 bg-brand-900/50 border border-brand-800 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-3">Decision Rules</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">SCALE</span>
                  <span className="text-brand-300">CPL &lt; ${TARGETS.cpl} AND VIP% &gt; {TARGETS.vipRate}% → Increase budget</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-semibold bg-red-500/20 text-red-400 border border-red-500/30">BAD TRAFFIC</span>
                  <span className="text-brand-300">Cheap CPL but low VIP% → Review targeting</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30">OPTIMIZE</span>
                  <span className="text-brand-300">High CPL but good VIP% → Optimize creative</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-semibold bg-orange-500/20 text-orange-400 border border-orange-500/30">REVIEW</span>
                  <span className="text-brand-300">High cost, low quality → Consider pausing</span>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="mt-4 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <p className="text-sm text-indigo-200">
                💡 <span className="font-semibold">Tip:</span> Enter your ad spend per {groupBy.replace("utm_", "")} to calculate CPL and CPV. 
                Spend data is saved locally in your browser.
              </p>
            </div>

            {/* Creative Leaderboard Section */}
            <div className="mt-12 pt-8 border-t border-brand-800">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded bg-purple-600 text-white text-sm font-bold">LEADERBOARD</span>
                <h2 className="text-xl font-bold text-white">Creative Leaderboard</h2>
              </div>
              <p className="text-brand-400 text-sm mb-6">Scale / Hold / Kill decisions based on Creative Score</p>

              {(() => {
                // Get creative-specific data (always grouped by utm_content)
                const creativeGroups: Record<string, { leads: Contact[]; vips: Contact[] }> = {};

                for (const contact of contacts) {
                  const creative = getUtmValue(contact, "utm_content") || "(not set)";
                  const isVip = contact.tags?.includes("vip-survey-complete");

                  if (!creativeGroups[creative]) {
                    creativeGroups[creative] = { leads: [], vips: [] };
                  }
                  creativeGroups[creative].leads.push(contact);
                  if (isVip) {
                    creativeGroups[creative].vips.push(contact);
                  }
                }

                const creativeRows = Object.entries(creativeGroups)
                  .map(([key, data]) => {
                    const leads = data.leads.length;
                    const vips = data.vips.length;
                    const vipRate = leads > 0 ? Math.round((vips / leads) * 100) : 0;
                    const spend = spendInputs[`utm_content:${key}`] || 0;
                    const cpl = spend > 0 && leads > 0 ? spend / leads : null;
                    const cpv = spend > 0 && vips > 0 ? spend / vips : null;

                    return { key, leads, vips, vipRate, spend, cpl, cpv };
                  })
                  .filter(row => row.leads > 0); // Only show creatives with leads

                // Calculate CPV percentiles for scoring
                const cpvValues = creativeRows
                  .filter(r => r.cpv !== null)
                  .map(r => r.cpv as number)
                  .sort((a, b) => a - b);
                const cpvTop30Threshold = cpvValues.length > 0 
                  ? cpvValues[Math.floor(cpvValues.length * 0.3)] 
                  : Infinity;

                // Calculate Creative Score and add decision
                const scoredRows = creativeRows.map(row => {
                  let score = 0;
                  const reasons: string[] = [];

                  // +1 if CPL below benchmark
                  if (row.cpl !== null && row.cpl < TARGETS.cpl) {
                    score += 1;
                    reasons.push("CPL below target");
                  }

                  // +1 if VIP rate > 45%
                  if (row.vipRate > 45) {
                    score += 1;
                    reasons.push("VIP rate >45%");
                  }

                  // +1 if CPV in top 30%
                  if (row.cpv !== null && row.cpv <= cpvTop30Threshold) {
                    score += 1;
                    reasons.push("Top 30% CPV");
                  }

                  // Decision based on score
                  let decision: "SCALE" | "HOLD" | "KILL" | "NEEDS DATA";
                  if (row.spend === 0) {
                    decision = "NEEDS DATA";
                  } else if (score >= 2) {
                    decision = "SCALE";
                  } else if (score === 1) {
                    decision = "HOLD";
                  } else {
                    decision = "KILL";
                  }

                  return { ...row, score, reasons, decision };
                }).sort((a, b) => b.score - a.score || b.vipRate - a.vipRate);

                const decisionColors: Record<string, string> = {
                  "SCALE": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
                  "HOLD": "bg-amber-500/20 text-amber-400 border-amber-500/30",
                  "KILL": "bg-red-500/20 text-red-400 border-red-500/30",
                  "NEEDS DATA": "bg-gray-500/20 text-gray-400 border-gray-500/30",
                };

                return (
                  <>
                    <div className="bg-brand-900/50 border border-brand-800 rounded-xl overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-brand-800 bg-brand-900/50">
                              <th className="text-left text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Creative</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Spend</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Leads</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">VIPs</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">CPL</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">CPV</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">VIP %</th>
                              <th className="text-center text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Score</th>
                              <th className="text-center text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Decision</th>
                            </tr>
                          </thead>
                          <tbody>
                            {scoredRows.map((row, idx) => (
                              <tr 
                                key={row.key} 
                                className={`border-b border-brand-800/50 hover:bg-brand-800/30 ${idx === 0 && row.score >= 2 ? "bg-emerald-500/5" : ""}`}
                              >
                                <td className="p-4">
                                  <div className="flex items-center gap-2">
                                    {idx === 0 && row.score >= 2 && <span className="text-lg">🏆</span>}
                                    <span className="text-white font-medium">{row.key}</span>
                                  </div>
                                </td>
                                <td className="p-4 text-right">
                                  <input
                                    type="number"
                                    value={row.spend || ""}
                                    onChange={(e) => handleSpendChange(`utm_content:${row.key}`, parseFloat(e.target.value) || 0)}
                                    placeholder="0.00"
                                    className="w-24 px-2 py-1 rounded bg-brand-950 border border-brand-700 text-white text-right text-sm focus:outline-none focus:border-brand-500"
                                    step="0.01"
                                    min="0"
                                  />
                                </td>
                                <td className="p-4 text-right text-white">{row.leads}</td>
                                <td className="p-4 text-right text-emerald-400">{row.vips}</td>
                                <td className="p-4 text-right">
                                  {row.cpl !== null ? (
                                    <span className={row.cpl < TARGETS.cpl ? "text-emerald-400" : "text-red-400"}>
                                      ${row.cpl.toFixed(2)}
                                    </span>
                                  ) : (
                                    <span className="text-brand-500">—</span>
                                  )}
                                </td>
                                <td className="p-4 text-right">
                                  {row.cpv !== null ? (
                                    <span className={row.cpv <= cpvTop30Threshold ? "text-emerald-400" : "text-amber-400"}>
                                      ${row.cpv.toFixed(2)}
                                    </span>
                                  ) : (
                                    <span className="text-brand-500">—</span>
                                  )}
                                </td>
                                <td className="p-4 text-right">
                                  <span className={row.vipRate > 45 ? "text-emerald-400" : row.vipRate > 30 ? "text-amber-400" : "text-red-400"}>
                                    {row.vipRate}%
                                  </span>
                                </td>
                                <td className="p-4 text-center">
                                  <div 
                                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-800 text-white font-bold"
                                    title={row.reasons.join(", ") || "No points earned"}
                                  >
                                    {row.score}
                                  </div>
                                </td>
                                <td className="p-4 text-center">
                                  <span className={`px-3 py-1 rounded text-xs font-bold border ${decisionColors[row.decision]}`}>
                                    {row.decision}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Scoring Legend */}
                    <div className="mt-4 bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                      <h3 className="text-white font-semibold mb-3">Creative Score Calculation</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-brand-800 text-white text-xs font-bold flex items-center justify-center">+1</span>
                          <span className="text-brand-300">CPL below ${TARGETS.cpl.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-brand-800 text-white text-xs font-bold flex items-center justify-center">+1</span>
                          <span className="text-brand-300">VIP rate above 45%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-brand-800 text-white text-xs font-bold flex items-center justify-center">+1</span>
                          <span className="text-brand-300">CPV in top 30%</span>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-brand-800 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">SCALE</span>
                          <span className="text-brand-300">Score 2-3 → Increase budget</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">HOLD</span>
                          <span className="text-brand-300">Score 1 → Monitor performance</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30">KILL</span>
                          <span className="text-brand-300">Score 0 → Consider pausing</span>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Audience Quality Section */}
            <div className="mt-12 pt-8 border-t border-brand-800">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded bg-cyan-600 text-white text-sm font-bold">AUDIENCE</span>
                <h2 className="text-xl font-bold text-white">Audience Quality</h2>
              </div>
              <p className="text-brand-400 text-sm mb-6">Are we buying the right people? Group by utm_term (audience/targeting)</p>

              {(() => {
                // Get audience-specific data (grouped by utm_term)
                const audienceGroups: Record<string, { leads: Contact[]; vips: Contact[] }> = {};

                for (const contact of contacts) {
                  const audience = getUtmValue(contact, "utm_term") || "(not set)";
                  const isVip = contact.tags?.includes("vip-survey-complete");

                  if (!audienceGroups[audience]) {
                    audienceGroups[audience] = { leads: [], vips: [] };
                  }
                  audienceGroups[audience].leads.push(contact);
                  if (isVip) {
                    audienceGroups[audience].vips.push(contact);
                  }
                }

                const audienceRows = Object.entries(audienceGroups)
                  .map(([key, data]) => {
                    const leads = data.leads.length;
                    const vips = data.vips.length;
                    const vipRate = leads > 0 ? Math.round((vips / leads) * 100) : 0;
                    const spend = spendInputs[`utm_term:${key}`] || 0;
                    const cpv = spend > 0 && vips > 0 ? spend / vips : null;

                    // Categorize audience type based on naming patterns
                    let audienceType: "broad" | "interest" | "retarget" | "lookalike" | "unknown" = "unknown";
                    const keyLower = key.toLowerCase();
                    if (keyLower.includes("broad") || keyLower.includes("open")) {
                      audienceType = "broad";
                    } else if (keyLower.includes("retarget") || keyLower.includes("remarket") || keyLower.includes("engaged") || keyLower.includes("visitor")) {
                      audienceType = "retarget";
                    } else if (keyLower.includes("lookalike") || keyLower.includes("lal") || keyLower.includes("similar")) {
                      audienceType = "lookalike";
                    } else if (keyLower.includes("interest") || keyLower.includes("sleep") || keyLower.includes("wellness") || keyLower.includes("anxiety") || keyLower.includes("meditation")) {
                      audienceType = "interest";
                    }

                    return { key, leads, vips, vipRate, spend, cpv, audienceType };
                  })
                  .filter(row => row.leads > 0)
                  .sort((a, b) => b.vipRate - a.vipRate || b.vips - a.vips);

                // Find best performers
                const bestVipRate = Math.max(...audienceRows.map(r => r.vipRate));
                const bestCpv = audienceRows.filter(r => r.cpv !== null).length > 0
                  ? Math.min(...audienceRows.filter(r => r.cpv !== null).map(r => r.cpv as number))
                  : null;
                const mostVolume = Math.max(...audienceRows.map(r => r.leads));

                const audienceTypeColors: Record<string, string> = {
                  "broad": "bg-blue-500/20 text-blue-400 border-blue-500/30",
                  "interest": "bg-purple-500/20 text-purple-400 border-purple-500/30",
                  "retarget": "bg-amber-500/20 text-amber-400 border-amber-500/30",
                  "lookalike": "bg-pink-500/20 text-pink-400 border-pink-500/30",
                  "unknown": "bg-gray-500/20 text-gray-400 border-gray-500/30",
                };

                const audienceTypeLabels: Record<string, string> = {
                  "broad": "BROAD",
                  "interest": "INTEREST",
                  "retarget": "RETARGET",
                  "lookalike": "LOOKALIKE",
                  "unknown": "OTHER",
                };

                // Generate insights
                const insights: string[] = [];
                const broadRows = audienceRows.filter(r => r.audienceType === "broad");
                const interestRows = audienceRows.filter(r => r.audienceType === "interest");
                const retargetRows = audienceRows.filter(r => r.audienceType === "retarget");

                if (broadRows.length > 0 && broadRows.some(r => r.leads === mostVolume)) {
                  insights.push("Broad audiences are driving volume — good for top-of-funnel scale");
                }
                if (interestRows.length > 0) {
                  const avgInterestVipRate = Math.round(interestRows.reduce((sum, r) => sum + r.vipRate, 0) / interestRows.length);
                  if (avgInterestVipRate > 40) {
                    insights.push(`Interest targeting averaging ${avgInterestVipRate}% VIP rate — high intent traffic`);
                  }
                }
                if (retargetRows.length > 0) {
                  const retargetWithCpv = retargetRows.filter(r => r.cpv !== null);
                  if (retargetWithCpv.length > 0 && retargetWithCpv.some(r => r.cpv === bestCpv)) {
                    insights.push("Retargeting has best CPV — consider increasing retarget budget");
                  }
                }

                return (
                  <>
                    <div className="bg-brand-900/50 border border-brand-800 rounded-xl overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-brand-800 bg-brand-900/50">
                              <th className="text-left text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Audience (utm_term)</th>
                              <th className="text-center text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Type</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Spend</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Leads</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">VIPs</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">VIP %</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">CPV</th>
                            </tr>
                          </thead>
                          <tbody>
                            {audienceRows.map((row) => (
                              <tr 
                                key={row.key} 
                                className={`border-b border-brand-800/50 hover:bg-brand-800/30 ${row.vipRate === bestVipRate && bestVipRate > 0 ? "bg-cyan-500/5" : ""}`}
                              >
                                <td className="p-4">
                                  <div className="flex items-center gap-2">
                                    {row.vipRate === bestVipRate && bestVipRate > 0 && <span className="text-lg">🎯</span>}
                                    {row.leads === mostVolume && mostVolume > 1 && <span className="text-lg">📊</span>}
                                    {row.cpv === bestCpv && bestCpv !== null && <span className="text-lg">💰</span>}
                                    <span className="text-white font-medium">{row.key}</span>
                                  </div>
                                </td>
                                <td className="p-4 text-center">
                                  <span className={`px-2 py-1 rounded text-xs font-semibold border ${audienceTypeColors[row.audienceType]}`}>
                                    {audienceTypeLabels[row.audienceType]}
                                  </span>
                                </td>
                                <td className="p-4 text-right">
                                  <input
                                    type="number"
                                    value={row.spend || ""}
                                    onChange={(e) => handleSpendChange(`utm_term:${row.key}`, parseFloat(e.target.value) || 0)}
                                    placeholder="0.00"
                                    className="w-24 px-2 py-1 rounded bg-brand-950 border border-brand-700 text-white text-right text-sm focus:outline-none focus:border-brand-500"
                                    step="0.01"
                                    min="0"
                                  />
                                </td>
                                <td className="p-4 text-right">
                                  <span className={row.leads === mostVolume && mostVolume > 1 ? "text-blue-400 font-semibold" : "text-white"}>
                                    {row.leads}
                                  </span>
                                </td>
                                <td className="p-4 text-right text-emerald-400">{row.vips}</td>
                                <td className="p-4 text-right">
                                  <span className={row.vipRate === bestVipRate && bestVipRate > 0 ? "text-cyan-400 font-semibold" : row.vipRate > 45 ? "text-emerald-400" : row.vipRate > 30 ? "text-amber-400" : "text-red-400"}>
                                    {row.vipRate}%
                                  </span>
                                </td>
                                <td className="p-4 text-right">
                                  {row.cpv !== null ? (
                                    <span className={row.cpv === bestCpv ? "text-amber-400 font-semibold" : row.cpv < TARGETS.cpv ? "text-emerald-400" : "text-red-400"}>
                                      ${row.cpv.toFixed(2)}
                                    </span>
                                  ) : (
                                    <span className="text-brand-500">—</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Insights */}
                    {insights.length > 0 && (
                      <div className="mt-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4">
                        <h3 className="text-cyan-400 font-semibold mb-2">Audience Insights</h3>
                        <ul className="space-y-1">
                          {insights.map((insight, idx) => (
                            <li key={idx} className="text-sm text-brand-300 flex items-start gap-2">
                              <span className="text-cyan-400">→</span>
                              {insight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Legend */}
                    <div className="mt-4 bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                      <h3 className="text-white font-semibold mb-3">Audience Type Patterns</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-start gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30">BROAD</span>
                          <span className="text-brand-300">Wins on volume — good for scale</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/30">INTEREST</span>
                          <span className="text-brand-300">Wins on intent — higher VIP rates</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30">RETARGET</span>
                          <span className="text-brand-300">Almost always best CPV</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-semibold bg-pink-500/20 text-pink-400 border border-pink-500/30">LOOKALIKE</span>
                          <span className="text-brand-300">Balance of volume + quality</span>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-brand-800 flex flex-wrap gap-4 text-sm text-brand-400">
                        <span>🎯 = Best VIP %</span>
                        <span>📊 = Most Volume</span>
                        <span>💰 = Best CPV</span>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Platform Performance Section */}
            <div className="mt-12 pt-8 border-t border-brand-800">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded bg-orange-600 text-white text-sm font-bold">PLATFORM</span>
                <h2 className="text-xl font-bold text-white">Platform Performance</h2>
              </div>
              <p className="text-brand-400 text-sm mb-6">Meta vs TikTok reality check — where is your money actually working?</p>

              {(() => {
                // Get platform-specific data
                const platformGroups: Record<string, { leads: Contact[]; vips: Contact[] }> = {};

                for (const contact of contacts) {
                  const platform = getTrafficPlatform(contact);
                  const isVip = contact.tags?.includes("vip-survey-complete");

                  if (!platformGroups[platform]) {
                    platformGroups[platform] = { leads: [], vips: [] };
                  }
                  platformGroups[platform].leads.push(contact);
                  if (isVip) {
                    platformGroups[platform].vips.push(contact);
                  }
                }

                const platformRows = Object.entries(platformGroups)
                  .map(([key, data]) => {
                    const leads = data.leads.length;
                    const vips = data.vips.length;
                    const vipRate = leads > 0 ? Math.round((vips / leads) * 100) : 0;
                    const spend = spendInputs[`platform:${key}`] || 0;
                    const cpl = spend > 0 && leads > 0 ? spend / leads : null;
                    const cpv = spend > 0 && vips > 0 ? spend / vips : null;

                    return { key, leads, vips, vipRate, spend, cpl, cpv };
                  })
                  .filter(row => row.leads > 0)
                  .sort((a, b) => b.leads - a.leads);

                // Find best performers
                const bestVipRate = Math.max(...platformRows.map(r => r.vipRate));
                const bestCpl = platformRows.filter(r => r.cpl !== null).length > 0
                  ? Math.min(...platformRows.filter(r => r.cpl !== null).map(r => r.cpl as number))
                  : null;
                const bestCpv = platformRows.filter(r => r.cpv !== null).length > 0
                  ? Math.min(...platformRows.filter(r => r.cpv !== null).map(r => r.cpv as number))
                  : null;
                const mostVolume = Math.max(...platformRows.map(r => r.leads));

                // Platform colors
                const platformColors: Record<string, string> = {
                  "Meta": "bg-blue-600",
                  "TikTok": "bg-black",
                  "Google": "bg-red-600",
                  "Microsoft": "bg-cyan-600",
                  "X/Twitter": "bg-gray-800",
                  "LinkedIn": "bg-blue-800",
                  "Pinterest": "bg-red-700",
                  "Direct/Unknown": "bg-brand-700",
                };

                // Platform icons
                const platformIcons: Record<string, string> = {
                  "Meta": "📘",
                  "TikTok": "🎵",
                  "Google": "🔍",
                  "Microsoft": "🪟",
                  "X/Twitter": "𝕏",
                  "LinkedIn": "💼",
                  "Pinterest": "📌",
                  "Direct/Unknown": "🔗",
                };

                // Generate insights
                const insights: string[] = [];
                const metaRow = platformRows.find(r => r.key === "Meta");
                const tiktokRow = platformRows.find(r => r.key === "TikTok");

                if (metaRow && tiktokRow) {
                  if (metaRow.cpl !== null && tiktokRow.cpl !== null) {
                    if (tiktokRow.cpl < metaRow.cpl && metaRow.vipRate > tiktokRow.vipRate) {
                      insights.push("TikTok has cheaper CPL but Meta has better VIP conversion — classic volume vs quality tradeoff");
                    } else if (metaRow.cpl < tiktokRow.cpl && tiktokRow.vipRate > metaRow.vipRate) {
                      insights.push("Meta has cheaper CPL but TikTok converts better — consider shifting budget to TikTok");
                    }
                  }
                  if (metaRow.vipRate > 45 && tiktokRow.vipRate < 30) {
                    insights.push("Meta traffic quality significantly higher — TikTok may be 'cheap but trash'");
                  }
                  if (tiktokRow.vipRate > 45 && metaRow.vipRate < 30) {
                    insights.push("TikTok traffic quality significantly higher — Meta may need creative refresh");
                  }
                }

                // Single platform insights
                for (const row of platformRows) {
                  if (row.key !== "Direct/Unknown" && row.cpl !== null && row.cpv !== null) {
                    if (row.cpl < TARGETS.cpl && row.cpv < TARGETS.cpv && row.vipRate > 40) {
                      insights.push(`${row.key} hitting all targets — consider increasing ${row.key} budget`);
                    }
                    if (row.cpl < TARGETS.cpl && row.vipRate < 25) {
                      insights.push(`${row.key} looks cheap but converts poorly — possible bad traffic quality`);
                    }
                  }
                }

                return (
                  <>
                    <div className="bg-brand-900/50 border border-brand-800 rounded-xl overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-brand-800 bg-brand-900/50">
                              <th className="text-left text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Platform</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Spend</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Leads</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">VIPs</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">CPL</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">CPV</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">VIP %</th>
                              <th className="text-center text-brand-400 text-xs font-medium p-4 uppercase tracking-wider">Verdict</th>
                            </tr>
                          </thead>
                          <tbody>
                            {platformRows.map((row) => {
                              // Determine verdict
                              let verdict = { label: "NEEDS DATA", color: "bg-gray-500/20 text-gray-400 border-gray-500/30" };
                              if (row.spend > 0 && row.cpl !== null) {
                                const goodCpl = row.cpl < TARGETS.cpl;
                                const goodVip = row.vipRate > TARGETS.vipRate;
                                
                                if (goodCpl && goodVip) {
                                  verdict = { label: "WINNER", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" };
                                } else if (goodCpl && !goodVip) {
                                  verdict = { label: "CHEAP TRASH", color: "bg-red-500/20 text-red-400 border-red-500/30" };
                                } else if (!goodCpl && goodVip) {
                                  verdict = { label: "EXPENSIVE GOLD", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" };
                                } else {
                                  verdict = { label: "LOSING", color: "bg-red-500/20 text-red-400 border-red-500/30" };
                                }
                              }

                              return (
                                <tr 
                                  key={row.key} 
                                  className="border-b border-brand-800/50 hover:bg-brand-800/30"
                                >
                                  <td className="p-4">
                                    <div className="flex items-center gap-3">
                                      <span 
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${platformColors[row.key] || "bg-brand-700"}`}
                                      >
                                        {platformIcons[row.key] || "🌐"}
                                      </span>
                                      <div>
                                        <span className="text-white font-semibold">{row.key}</span>
                                        <div className="flex gap-1 mt-0.5">
                                          {row.cpl === bestCpl && bestCpl !== null && (
                                            <span className="text-xs text-emerald-400">💸 Best CPL</span>
                                          )}
                                          {row.cpv === bestCpv && bestCpv !== null && (
                                            <span className="text-xs text-amber-400">💰 Best CPV</span>
                                          )}
                                          {row.vipRate === bestVipRate && bestVipRate > 0 && (
                                            <span className="text-xs text-cyan-400">🎯 Best Quality</span>
                                          )}
                                          {row.leads === mostVolume && mostVolume > 1 && (
                                            <span className="text-xs text-blue-400">📊 Most Volume</span>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="p-4 text-right">
                                    <input
                                      type="number"
                                      value={row.spend || ""}
                                      onChange={(e) => handleSpendChange(`platform:${row.key}`, parseFloat(e.target.value) || 0)}
                                      placeholder="0.00"
                                      className="w-24 px-2 py-1 rounded bg-brand-950 border border-brand-700 text-white text-right text-sm focus:outline-none focus:border-brand-500"
                                      step="0.01"
                                      min="0"
                                    />
                                  </td>
                                  <td className="p-4 text-right text-white">{row.leads}</td>
                                  <td className="p-4 text-right text-emerald-400">{row.vips}</td>
                                  <td className="p-4 text-right">
                                    {row.cpl !== null ? (
                                      <span className={row.cpl === bestCpl ? "text-emerald-400 font-semibold" : row.cpl < TARGETS.cpl ? "text-emerald-400" : "text-red-400"}>
                                        ${row.cpl.toFixed(2)}
                                      </span>
                                    ) : (
                                      <span className="text-brand-500">—</span>
                                    )}
                                  </td>
                                  <td className="p-4 text-right">
                                    {row.cpv !== null ? (
                                      <span className={row.cpv === bestCpv ? "text-amber-400 font-semibold" : row.cpv < TARGETS.cpv ? "text-emerald-400" : "text-red-400"}>
                                        ${row.cpv.toFixed(2)}
                                      </span>
                                    ) : (
                                      <span className="text-brand-500">—</span>
                                    )}
                                  </td>
                                  <td className="p-4 text-right">
                                    <span className={row.vipRate === bestVipRate && bestVipRate > 0 ? "text-cyan-400 font-semibold" : row.vipRate > 45 ? "text-emerald-400" : row.vipRate > 30 ? "text-amber-400" : "text-red-400"}>
                                      {row.vipRate}%
                                    </span>
                                  </td>
                                  <td className="p-4 text-center">
                                    <span className={`px-3 py-1 rounded text-xs font-bold border ${verdict.color}`}>
                                      {verdict.label}
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Insights */}
                    {insights.length > 0 && (
                      <div className="mt-4 bg-orange-500/10 border border-orange-500/20 rounded-xl p-4">
                        <h3 className="text-orange-400 font-semibold mb-2">Platform Insights</h3>
                        <ul className="space-y-1">
                          {insights.map((insight, idx) => (
                            <li key={idx} className="text-sm text-brand-300 flex items-start gap-2">
                              <span className="text-orange-400">→</span>
                              {insight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Verdict Legend */}
                    <div className="mt-4 bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                      <h3 className="text-white font-semibold mb-3">Verdict Meanings</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-start gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">WINNER</span>
                          <span className="text-brand-300">Low CPL + High VIP% → Scale aggressively</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">EXPENSIVE GOLD</span>
                          <span className="text-brand-300">High CPL but great VIP% → Worth the premium</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30">CHEAP TRASH</span>
                          <span className="text-brand-300">Low CPL but poor VIP% → Vanity metrics trap</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30">LOSING</span>
                          <span className="text-brand-300">High CPL + Low VIP% → Cut or fix fast</span>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-brand-800 text-sm text-brand-400">
                        <p>💡 <span className="font-semibold">Reality check:</span> A platform with cheap CPL but low VIP% is burning money on non-buyers. 
                        A platform with expensive CPL but high VIP% might be your most profitable channel.</p>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Funnel Health Section */}
            <div className="mt-12 pt-8 border-t border-brand-800">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded bg-rose-600 text-white text-sm font-bold">FUNNEL</span>
                <h2 className="text-xl font-bold text-white">Funnel Health</h2>
              </div>
              <p className="text-brand-400 text-sm mb-6">Where are we leaking intent? Diagnose conversion problems.</p>

              {(() => {
                // Use PostHog stats if available, otherwise use GHL data
                const totalLeads = posthogStats?.source === "posthog" 
                  ? posthogStats.emailSubmits 
                  : contacts.length;
                const totalVips = posthogStats?.source === "posthog"
                  ? posthogStats.vipCompletes
                  : contacts.filter(c => c.tags?.includes("vip-survey-complete")).length;
                const effectivePageviews = posthogStats?.source === "posthog"
                  ? posthogStats.pageviews
                  : pageviewCount;
                
                // Calculate conversion rates
                const landingToEmailRate = effectivePageviews > 0 ? Math.round((totalLeads / effectivePageviews) * 100) : null;
                const emailToVipRate = totalLeads > 0 ? Math.round((totalVips / totalLeads) * 100) : 0;
                const overallRate = effectivePageviews > 0 ? Math.round((totalVips / effectivePageviews) * 100) : null;

                // Calculate drop-offs
                const landingDropoff = effectivePageviews > 0 ? effectivePageviews - totalLeads : null;
                const emailDropoff = totalLeads - totalVips;

                // Diagnose issues
                const issues: { type: "warning" | "critical" | "good"; message: string; suggestion: string }[] = [];

                if (landingToEmailRate !== null) {
                  if (landingToEmailRate < 5) {
                    issues.push({
                      type: "critical",
                      message: `Landing → Email at ${landingToEmailRate}% (very low)`,
                      suggestion: "Check: landing page load speed, headline clarity, form visibility, mobile experience"
                    });
                  } else if (landingToEmailRate < 15) {
                    issues.push({
                      type: "warning",
                      message: `Landing → Email at ${landingToEmailRate}% (below average)`,
                      suggestion: "Test: different headlines, social proof placement, form field reduction"
                    });
                  } else if (landingToEmailRate >= 25) {
                    issues.push({
                      type: "good",
                      message: `Landing → Email at ${landingToEmailRate}% (excellent)`,
                      suggestion: "Landing page is converting well — focus optimization elsewhere"
                    });
                  }
                }

                if (emailToVipRate < 30) {
                  issues.push({
                    type: "critical",
                    message: `Email → VIP at ${emailToVipRate}% (low)`,
                    suggestion: "Check: survey length, question relevance, mobile experience, email timing"
                  });
                } else if (emailToVipRate < 45) {
                  issues.push({
                    type: "warning",
                    message: `Email → VIP at ${emailToVipRate}% (room to improve)`,
                    suggestion: "Test: survey incentive, progress indicator, question ordering"
                  });
                } else {
                  issues.push({
                    type: "good",
                    message: `Email → VIP at ${emailToVipRate}% (strong)`,
                    suggestion: "Survey flow is healthy — leads are engaged"
                  });
                }

                // Check for funnel imbalance
                if (landingToEmailRate !== null && landingToEmailRate > 30 && emailToVipRate < 30) {
                  issues.push({
                    type: "warning",
                    message: "Funnel imbalance detected",
                    suggestion: "Landing converts well but survey doesn't — possible audience/offer mismatch"
                  });
                }

                const issueColors = {
                  critical: "bg-red-500/20 text-red-400 border-red-500/30",
                  warning: "bg-amber-500/20 text-amber-400 border-amber-500/30",
                  good: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
                };

                const issueIcons = {
                  critical: "🚨",
                  warning: "⚠️",
                  good: "✅",
                };

                return (
                  <>
                    {/* PostHog Stats Controls */}
                    <div className="mb-6 bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                      <div className="flex flex-col md:flex-row md:items-end gap-4">
                        {/* Fetch from PostHog */}
                        <div>
                          <label className="text-sm text-brand-400 block mb-2">Fetch from PostHog</label>
                          <div className="flex items-center gap-2">
                            <select
                              value={funnelDays}
                              onChange={(e) => setFunnelDays(parseInt(e.target.value, 10))}
                              className="px-3 py-2 rounded bg-brand-950 border border-brand-700 text-white text-sm focus:outline-none focus:border-brand-500"
                            >
                              <option value={7}>Last 7 days</option>
                              <option value={14}>Last 14 days</option>
                              <option value={30}>Last 30 days</option>
                              <option value={60}>Last 60 days</option>
                              <option value={90}>Last 90 days</option>
                            </select>
                            <button
                              onClick={() => mockMode ? resetMockData() : fetchPosthogStats(funnelDays)}
                              disabled={posthogLoading || mockMode}
                              className={`px-4 py-2 rounded text-white text-sm font-medium transition-colors disabled:opacity-50 ${
                                mockMode ? "bg-amber-600/50 cursor-not-allowed" : "bg-rose-600 hover:bg-rose-500"
                              }`}
                            >
                              {posthogLoading ? "Loading..." : mockMode ? "Using Mock Data" : "Fetch Stats"}
                            </button>
                          </div>
                        </div>

                        {/* Divider */}
                        <div className="hidden md:flex items-center px-4">
                          <span className="text-brand-600">or</span>
                        </div>

                        {/* Manual Input */}
                        <div>
                          <label className="text-sm text-brand-400 block mb-2">Manual Pageview Count</label>
                          <input
                            type="number"
                            value={posthogStats?.source === "posthog" ? "" : (pageviewCount || "")}
                            onChange={(e) => handlePageviewChange(parseInt(e.target.value, 10) || 0)}
                            placeholder={posthogStats?.source === "posthog" ? "Using PostHog data" : "Enter pageview count"}
                            className="w-48 px-3 py-2 rounded bg-brand-950 border border-brand-700 text-white text-sm focus:outline-none focus:border-brand-500 disabled:opacity-50"
                            min="0"
                            disabled={posthogStats?.source === "posthog"}
                          />
                        </div>

                        {/* Status */}
                        <div className="flex-1 text-sm">
                          {posthogStats?.source === "posthog" && posthogStats.dateRange && (
                            <div className="text-emerald-400">
                              ✓ Using PostHog data ({posthogStats.dateRange.from} to {posthogStats.dateRange.to})
                            </div>
                          )}
                          {posthogError && (
                            <div className="text-amber-400">{posthogError}</div>
                          )}
                          {!posthogStats && !posthogError && !posthogLoading && (
                            <div className="text-brand-500">
                              Click &quot;Fetch Stats&quot; to load from PostHog, or enter manually
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Funnel Visualization */}
                    <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-6">
                      <div className="flex flex-col md:flex-row items-stretch gap-4">
                        {/* Step 1: Pageviews */}
                        <div className="flex-1 bg-brand-800/50 rounded-xl p-4 text-center">
                          <div className="text-3xl mb-2">👁️</div>
                          <div className="text-sm text-brand-400 uppercase tracking-wider mb-1">Pageviews</div>
                          <div className="text-3xl font-bold text-white">
                            {effectivePageviews > 0 ? effectivePageviews.toLocaleString() : "—"}
                          </div>
                          <div className="text-xs text-brand-500 mt-1">$pageview events</div>
                        </div>

                        {/* Arrow 1 */}
                        <div className="flex items-center justify-center">
                          <div className="flex flex-col items-center">
                            <div className="text-2xl text-brand-600 hidden md:block">→</div>
                            <div className="text-2xl text-brand-600 md:hidden">↓</div>
                            {landingToEmailRate !== null && (
                              <div className={`text-sm font-semibold mt-1 ${landingToEmailRate >= 20 ? "text-emerald-400" : landingToEmailRate >= 10 ? "text-amber-400" : "text-red-400"}`}>
                                {landingToEmailRate}%
                              </div>
                            )}
                            {landingDropoff !== null && landingDropoff > 0 && (
                              <div className="text-xs text-red-400/70">-{landingDropoff.toLocaleString()}</div>
                            )}
                          </div>
                        </div>

                        {/* Step 2: Leads */}
                        <div className="flex-1 bg-brand-800/50 rounded-xl p-4 text-center">
                          <div className="text-3xl mb-2">📧</div>
                          <div className="text-sm text-brand-400 uppercase tracking-wider mb-1">Email Leads</div>
                          <div className="text-3xl font-bold text-white">{totalLeads.toLocaleString()}</div>
                          <div className="text-xs text-brand-500 mt-1">lead_created events</div>
                        </div>

                        {/* Arrow 2 */}
                        <div className="flex items-center justify-center">
                          <div className="flex flex-col items-center">
                            <div className="text-2xl text-brand-600 hidden md:block">→</div>
                            <div className="text-2xl text-brand-600 md:hidden">↓</div>
                            <div className={`text-sm font-semibold mt-1 ${emailToVipRate >= 45 ? "text-emerald-400" : emailToVipRate >= 30 ? "text-amber-400" : "text-red-400"}`}>
                              {emailToVipRate}%
                            </div>
                            {emailDropoff > 0 && (
                              <div className="text-xs text-red-400/70">-{emailDropoff.toLocaleString()}</div>
                            )}
                          </div>
                        </div>

                        {/* Step 3: VIPs */}
                        <div className="flex-1 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center">
                          <div className="text-3xl mb-2">⭐</div>
                          <div className="text-sm text-emerald-400 uppercase tracking-wider mb-1">VIP Leads</div>
                          <div className="text-3xl font-bold text-emerald-400">{totalVips.toLocaleString()}</div>
                          <div className="text-xs text-emerald-500/70 mt-1">vip_survey_completed</div>
                        </div>
                      </div>

                      {/* Overall conversion */}
                      {overallRate !== null && (
                        <div className="mt-4 pt-4 border-t border-brand-800 text-center">
                          <span className="text-brand-400 text-sm">Overall Pageview → VIP: </span>
                          <span className={`font-bold ${overallRate >= 10 ? "text-emerald-400" : overallRate >= 5 ? "text-amber-400" : "text-red-400"}`}>
                            {overallRate}%
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Conversion Benchmarks */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                        <div className="text-sm text-brand-400 mb-2">Landing → Email</div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-brand-800 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-full ${(landingToEmailRate ?? 0) >= 20 ? "bg-emerald-500" : (landingToEmailRate ?? 0) >= 10 ? "bg-amber-500" : "bg-red-500"}`}
                              style={{ width: `${Math.min(landingToEmailRate ?? 0, 100)}%` }}
                            />
                          </div>
                          <span className="text-white font-semibold text-sm w-12 text-right">
                            {landingToEmailRate !== null ? `${landingToEmailRate}%` : "—"}
                          </span>
                        </div>
                        <div className="text-xs text-brand-500 mt-2">Benchmark: 15-25%</div>
                      </div>

                      <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                        <div className="text-sm text-brand-400 mb-2">Email → VIP</div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-brand-800 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-full ${emailToVipRate >= 45 ? "bg-emerald-500" : emailToVipRate >= 30 ? "bg-amber-500" : "bg-red-500"}`}
                              style={{ width: `${Math.min(emailToVipRate, 100)}%` }}
                            />
                          </div>
                          <span className="text-white font-semibold text-sm w-12 text-right">{emailToVipRate}%</span>
                        </div>
                        <div className="text-xs text-brand-500 mt-2">Benchmark: 40-60%</div>
                      </div>

                      <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                        <div className="text-sm text-brand-400 mb-2">Overall (PV → VIP)</div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-brand-800 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-full ${(overallRate ?? 0) >= 10 ? "bg-emerald-500" : (overallRate ?? 0) >= 5 ? "bg-amber-500" : "bg-red-500"}`}
                              style={{ width: `${Math.min((overallRate ?? 0) * 2, 100)}%` }}
                            />
                          </div>
                          <span className="text-white font-semibold text-sm w-12 text-right">
                            {overallRate !== null ? `${overallRate}%` : "—"}
                          </span>
                        </div>
                        <div className="text-xs text-brand-500 mt-2">Benchmark: 8-15%</div>
                      </div>
                    </div>

                    {/* Diagnostic Issues */}
                    {issues.length > 0 && (
                      <div className="mt-4 bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                        <h3 className="text-white font-semibold mb-3">Funnel Diagnostics</h3>
                        <div className="space-y-3">
                          {issues.map((issue, idx) => (
                            <div key={idx} className={`p-3 rounded-lg border ${issueColors[issue.type]}`}>
                              <div className="flex items-start gap-2">
                                <span>{issueIcons[issue.type]}</span>
                                <div>
                                  <div className="font-medium">{issue.message}</div>
                                  <div className="text-sm opacity-80 mt-1">{issue.suggestion}</div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Troubleshooting Guide */}
                    <div className="mt-4 bg-rose-500/10 border border-rose-500/20 rounded-xl p-4">
                      <h3 className="text-rose-400 font-semibold mb-3">Quick Troubleshooting Guide</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-white font-medium mb-2">Landing → Email drops suddenly?</div>
                          <ul className="space-y-1 text-brand-300">
                            <li>• Page load speed degraded</li>
                            <li>• New ad creative/audience mismatch</li>
                            <li>• Form broken on mobile</li>
                            <li>• Tracking pixel issues</li>
                          </ul>
                        </div>
                        <div>
                          <div className="text-white font-medium mb-2">Email → VIP drops suddenly?</div>
                          <ul className="space-y-1 text-brand-300">
                            <li>• Survey too long / friction</li>
                            <li>• Email deliverability issues</li>
                            <li>• Wrong audience expectations</li>
                            <li>• Survey link broken</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Cost Efficiency Over Time Section */}
            <div className="mt-12 pt-8 border-t border-brand-800">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded bg-emerald-600 text-white text-sm font-bold">TRENDS</span>
                <h2 className="text-xl font-bold text-white">Cost Efficiency Over Time</h2>
              </div>
              <p className="text-brand-400 text-sm mb-6">Are ads improving as we learn? Track directional improvement over time.</p>

              {(() => {
                // Group contacts by date
                const dailyData: Record<string, { leads: number; vips: number }> = {};
                
                for (const contact of contacts) {
                  if (!contact.dateAdded) continue;
                  const date = contact.dateAdded.split("T")[0]; // Extract YYYY-MM-DD
                  const isVip = contact.tags?.includes("vip-survey-complete");
                  
                  if (!dailyData[date]) {
                    dailyData[date] = { leads: 0, vips: 0 };
                  }
                  dailyData[date].leads++;
                  if (isVip) {
                    dailyData[date].vips++;
                  }
                }

                // Sort dates and create rows
                const sortedDates = Object.keys(dailyData).sort();
                const totalDays = sortedDates.length;
                const dailySpend = totalDays > 0 && totalPeriodSpend > 0 
                  ? totalPeriodSpend / totalDays 
                  : 0;

                const rows = sortedDates.map(date => {
                  const data = dailyData[date];
                  const vipRate = data.leads > 0 ? Math.round((data.vips / data.leads) * 100) : 0;
                  const cpl = dailySpend > 0 && data.leads > 0 ? dailySpend / data.leads : null;
                  const cpv = dailySpend > 0 && data.vips > 0 ? dailySpend / data.vips : null;
                  
                  return { date, ...data, vipRate, cpl, cpv };
                });

                // Calculate averages for comparison
                const totalLeads = rows.reduce((sum, r) => sum + r.leads, 0);
                const totalVips = rows.reduce((sum, r) => sum + r.vips, 0);
                const avgVipRate = totalLeads > 0 ? Math.round((totalVips / totalLeads) * 100) : 0;
                const avgCpl = totalPeriodSpend > 0 && totalLeads > 0 ? totalPeriodSpend / totalLeads : null;
                const avgCpv = totalPeriodSpend > 0 && totalVips > 0 ? totalPeriodSpend / totalVips : null;

                // Calculate trend (compare last 7 days vs previous 7 days if enough data)
                const calculateTrend = () => {
                  if (rows.length < 7) return null;
                  
                  const recent = rows.slice(-7);
                  const previous = rows.slice(-14, -7);
                  
                  if (previous.length < 7) return null;
                  
                  const recentVipRate = recent.reduce((sum, r) => sum + r.leads, 0) > 0
                    ? Math.round((recent.reduce((sum, r) => sum + r.vips, 0) / recent.reduce((sum, r) => sum + r.leads, 0)) * 100)
                    : 0;
                  const previousVipRate = previous.reduce((sum, r) => sum + r.leads, 0) > 0
                    ? Math.round((previous.reduce((sum, r) => sum + r.vips, 0) / previous.reduce((sum, r) => sum + r.leads, 0)) * 100)
                    : 0;
                  
                  const recentLeadsPerDay = recent.reduce((sum, r) => sum + r.leads, 0) / 7;
                  const previousLeadsPerDay = previous.reduce((sum, r) => sum + r.leads, 0) / 7;
                  
                  return {
                    vipRateChange: recentVipRate - previousVipRate,
                    volumeChange: Math.round(((recentLeadsPerDay - previousLeadsPerDay) / (previousLeadsPerDay || 1)) * 100),
                  };
                };

                const trend = calculateTrend();

                // Find best and worst days
                const bestVipRateDay = rows.length > 0 
                  ? rows.reduce((best, row) => row.vipRate > best.vipRate ? row : best, rows[0])
                  : null;
                const worstVipRateDay = rows.filter(r => r.leads >= 3).length > 0
                  ? rows.filter(r => r.leads >= 3).reduce((worst, row) => row.vipRate < worst.vipRate ? row : worst, rows.filter(r => r.leads >= 3)[0])
                  : null;

                // Calculate max values for chart scaling
                const maxLeads = Math.max(...rows.map(r => r.leads), 1);

                return (
                  <>
                    {/* Spend Input */}
                    <div className="mb-6 bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                      <div className="flex flex-col md:flex-row md:items-end gap-4">
                        <div>
                          <label className="text-sm text-brand-400 block mb-2">Total Ad Spend (for this period)</label>
                          <div className="flex items-center gap-2">
                            <span className="text-brand-400">$</span>
                            <input
                              type="number"
                              value={totalPeriodSpend || ""}
                              onChange={(e) => handleTotalSpendChange(parseFloat(e.target.value) || 0)}
                              placeholder="0.00"
                              className="w-32 px-3 py-2 rounded bg-brand-950 border border-brand-700 text-white text-sm focus:outline-none focus:border-brand-500"
                              step="0.01"
                              min="0"
                            />
                          </div>
                        </div>
                        <div className="text-sm text-brand-500">
                          <p>Enter your total ad spend for the period shown ({totalDays} days)</p>
                          <p>Daily spend will be averaged: ${dailySpend.toFixed(2)}/day</p>
                        </div>
                      </div>
                    </div>

                    {/* Trend Summary */}
                    {trend && (
                      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className={`p-4 rounded-xl border ${trend.vipRateChange >= 0 ? "bg-emerald-500/10 border-emerald-500/20" : "bg-red-500/10 border-red-500/20"}`}>
                          <div className="text-sm text-brand-400 mb-1">VIP Rate Trend (7d vs prev 7d)</div>
                          <div className={`text-2xl font-bold ${trend.vipRateChange >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                            {trend.vipRateChange >= 0 ? "+" : ""}{trend.vipRateChange}%
                          </div>
                          <div className="text-xs text-brand-500 mt-1">
                            {trend.vipRateChange >= 0 ? "Quality is improving" : "Quality declining — investigate"}
                          </div>
                        </div>
                        <div className={`p-4 rounded-xl border ${trend.volumeChange >= 0 ? "bg-blue-500/10 border-blue-500/20" : "bg-amber-500/10 border-amber-500/20"}`}>
                          <div className="text-sm text-brand-400 mb-1">Volume Trend (7d vs prev 7d)</div>
                          <div className={`text-2xl font-bold ${trend.volumeChange >= 0 ? "text-blue-400" : "text-amber-400"}`}>
                            {trend.volumeChange >= 0 ? "+" : ""}{trend.volumeChange}%
                          </div>
                          <div className="text-xs text-brand-500 mt-1">
                            {trend.volumeChange >= 0 ? "Volume increasing" : "Volume decreasing"}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Visual Chart */}
                    {rows.length > 0 && (
                      <div className="mb-6 bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-white font-semibold">Daily Performance</h3>
                          <div className="flex gap-4 text-xs">
                            <span className="flex items-center gap-1">
                              <span className="w-3 h-3 rounded bg-blue-500"></span> Leads
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="w-3 h-3 rounded bg-emerald-500"></span> VIP %
                            </span>
                          </div>
                        </div>
                        
                        {/* Chart */}
                        <div className="relative h-48 flex items-end gap-1">
                          {rows.slice(-30).map((row) => (
                            <div key={row.date} className="flex-1 flex flex-col items-center gap-1 group relative">
                              {/* Tooltip */}
                              <div className="absolute bottom-full mb-2 hidden group-hover:block z-10">
                                <div className="bg-brand-800 border border-brand-700 rounded-lg p-2 text-xs whitespace-nowrap shadow-lg">
                                  <div className="text-white font-medium">{row.date}</div>
                                  <div className="text-brand-300">Leads: {row.leads}</div>
                                  <div className="text-brand-300">VIPs: {row.vips}</div>
                                  <div className="text-brand-300">VIP %: {row.vipRate}%</div>
                                  {row.cpl && <div className="text-brand-300">CPL: ${row.cpl.toFixed(2)}</div>}
                                  {row.cpv && <div className="text-brand-300">CPV: ${row.cpv.toFixed(2)}</div>}
                                </div>
                              </div>
                              
                              {/* VIP Rate dot */}
                              <div 
                                className="absolute w-2 h-2 rounded-full bg-emerald-500 z-10"
                                style={{ bottom: `${(row.vipRate / 100) * 100}%` }}
                              />
                              
                              {/* Leads bar */}
                              <div 
                                className="w-full bg-blue-500/60 rounded-t hover:bg-blue-500 transition-colors"
                                style={{ height: `${(row.leads / maxLeads) * 100}%`, minHeight: row.leads > 0 ? "4px" : "0" }}
                              />
                            </div>
                          ))}
                        </div>
                        
                        {/* X-axis labels */}
                        <div className="flex justify-between mt-2 text-xs text-brand-500">
                          <span>{rows.slice(-30)[0]?.date}</span>
                          <span>{rows.slice(-30).slice(-1)[0]?.date}</span>
                        </div>
                      </div>
                    )}

                    {/* Data Table */}
                    <div className="bg-brand-900/50 border border-brand-800 rounded-xl overflow-hidden">
                      <div className="overflow-x-auto max-h-96 overflow-y-auto">
                        <table className="w-full">
                          <thead className="sticky top-0 bg-brand-900">
                            <tr className="border-b border-brand-800">
                              <th className="text-left text-brand-400 text-xs font-medium p-3 uppercase tracking-wider">Date</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-3 uppercase tracking-wider">Leads</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-3 uppercase tracking-wider">VIPs</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-3 uppercase tracking-wider">VIP %</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-3 uppercase tracking-wider">CPL</th>
                              <th className="text-right text-brand-400 text-xs font-medium p-3 uppercase tracking-wider">CPV</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.slice().reverse().map((row) => (
                              <tr 
                                key={row.date} 
                                className={`border-b border-brand-800/50 hover:bg-brand-800/30 ${
                                  bestVipRateDay?.date === row.date ? "bg-emerald-500/5" : 
                                  worstVipRateDay?.date === row.date ? "bg-red-500/5" : ""
                                }`}
                              >
                                <td className="p-3 text-white">
                                  <div className="flex items-center gap-2">
                                    {bestVipRateDay?.date === row.date && <span title="Best VIP rate">🏆</span>}
                                    {worstVipRateDay?.date === row.date && <span title="Lowest VIP rate (3+ leads)">⚠️</span>}
                                    {row.date}
                                  </div>
                                </td>
                                <td className="p-3 text-right text-white">{row.leads}</td>
                                <td className="p-3 text-right text-emerald-400">{row.vips}</td>
                                <td className="p-3 text-right">
                                  <span className={row.vipRate >= avgVipRate ? "text-emerald-400" : "text-amber-400"}>
                                    {row.vipRate}%
                                  </span>
                                </td>
                                <td className="p-3 text-right">
                                  {row.cpl !== null ? (
                                    <span className={avgCpl && row.cpl <= avgCpl ? "text-emerald-400" : "text-amber-400"}>
                                      ${row.cpl.toFixed(2)}
                                    </span>
                                  ) : (
                                    <span className="text-brand-500">—</span>
                                  )}
                                </td>
                                <td className="p-3 text-right">
                                  {row.cpv !== null ? (
                                    <span className={avgCpv && row.cpv <= avgCpv ? "text-emerald-400" : "text-amber-400"}>
                                      ${row.cpv.toFixed(2)}
                                    </span>
                                  ) : (
                                    <span className="text-brand-500">—</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          {/* Totals row */}
                          <tfoot className="sticky bottom-0 bg-brand-900 border-t-2 border-brand-700">
                            <tr>
                              <td className="p-3 text-white font-semibold">TOTAL / AVG</td>
                              <td className="p-3 text-right text-white font-semibold">{totalLeads}</td>
                              <td className="p-3 text-right text-emerald-400 font-semibold">{totalVips}</td>
                              <td className="p-3 text-right text-white font-semibold">{avgVipRate}%</td>
                              <td className="p-3 text-right text-white font-semibold">
                                {avgCpl !== null ? `$${avgCpl.toFixed(2)}` : "—"}
                              </td>
                              <td className="p-3 text-right text-white font-semibold">
                                {avgCpv !== null ? `$${avgCpv.toFixed(2)}` : "—"}
                              </td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    </div>

                    {/* Insights */}
                    <div className="mt-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                      <h3 className="text-emerald-400 font-semibold mb-3">Time-Based Insights</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-white font-medium mb-2">Why track over time?</div>
                          <ul className="space-y-1 text-brand-300">
                            <li>• Early days are always noisy</li>
                            <li>• Look for directional improvement</li>
                            <li>• Avoid killing ads too early</li>
                            <li>• Spot learning phase patterns</li>
                          </ul>
                        </div>
                        <div>
                          <div className="text-white font-medium mb-2">What to look for</div>
                          <ul className="space-y-1 text-brand-300">
                            <li>• VIP % trending up = learning is working</li>
                            <li>• CPL dropping = algorithms optimizing</li>
                            <li>• Sudden drops = something broke</li>
                            <li>• Weekend dips = normal for B2C</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Leads Verification Section */}
            <div className="mt-12 pt-8 border-t border-brand-800">
              <details className="bg-brand-900/50 border border-brand-800 rounded-xl">
                <summary className="p-4 cursor-pointer text-brand-400 hover:text-white transition-colors font-medium">
                  📋 All Leads ({contacts.length} total, {contacts.filter(c => c.tags?.includes("vip-survey-complete")).length} VIPs) — Click to verify data
                </summary>
                <div className="p-4 border-t border-brand-800">
                  {/* Filter tabs */}
                  {(() => {
                    const vipLeads = contacts.filter(c => c.tags?.includes("vip-survey-complete"));
                    const nonVipLeads = contacts.filter(c => !c.tags?.includes("vip-survey-complete"));

                    return (
                      <div className="space-y-6">
                        {/* VIP Leads */}
                        <div>
                          <h4 className="text-emerald-400 font-semibold mb-3 flex items-center gap-2">
                            <span>⭐</span> VIP Leads ({vipLeads.length})
                          </h4>
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="border-b border-brand-800 text-left">
                                  <th className="p-2 text-brand-400 font-medium">Email</th>
                                  <th className="p-2 text-brand-400 font-medium">Date</th>
                                  <th className="p-2 text-brand-400 font-medium">Source</th>
                                  <th className="p-2 text-brand-400 font-medium">Medium</th>
                                  <th className="p-2 text-brand-400 font-medium">Campaign</th>
                                  <th className="p-2 text-brand-400 font-medium">Content</th>
                                  <th className="p-2 text-brand-400 font-medium">Term</th>
                                  <th className="p-2 text-brand-400 font-medium">Platform</th>
                                </tr>
                              </thead>
                              <tbody>
                                {vipLeads.length === 0 ? (
                                  <tr>
                                    <td colSpan={8} className="p-4 text-center text-brand-500">No VIP leads yet</td>
                                  </tr>
                                ) : (
                                  vipLeads.map((contact) => (
                                    <tr key={contact.id} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                                      <td className="p-2 text-white font-mono text-xs">{contact.email || "—"}</td>
                                      <td className="p-2 text-brand-300 text-xs">{contact.dateAdded?.split("T")[0] || "—"}</td>
                                      <td className="p-2 text-cyan-400">{getUtmValue(contact, "utm_source") || "—"}</td>
                                      <td className="p-2 text-brand-300">{getUtmValue(contact, "utm_medium") || "—"}</td>
                                      <td className="p-2 text-brand-300">{getUtmValue(contact, "utm_campaign") || "—"}</td>
                                      <td className="p-2 text-purple-400">{getUtmValue(contact, "utm_content") || "—"}</td>
                                      <td className="p-2 text-amber-400">{getUtmValue(contact, "utm_term") || "—"}</td>
                                      <td className="p-2 text-blue-400">{getTrafficPlatform(contact)}</td>
                                    </tr>
                                  ))
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Non-VIP Leads */}
                        <div>
                          <h4 className="text-brand-300 font-semibold mb-3 flex items-center gap-2">
                            <span>📧</span> Email Leads (Not VIP) ({nonVipLeads.length})
                          </h4>
                          <div className="overflow-x-auto max-h-64 overflow-y-auto">
                            <table className="w-full text-sm">
                              <thead className="sticky top-0 bg-brand-900">
                                <tr className="border-b border-brand-800 text-left">
                                  <th className="p-2 text-brand-400 font-medium">Email</th>
                                  <th className="p-2 text-brand-400 font-medium">Date</th>
                                  <th className="p-2 text-brand-400 font-medium">Source</th>
                                  <th className="p-2 text-brand-400 font-medium">Medium</th>
                                  <th className="p-2 text-brand-400 font-medium">Campaign</th>
                                  <th className="p-2 text-brand-400 font-medium">Content</th>
                                  <th className="p-2 text-brand-400 font-medium">Term</th>
                                  <th className="p-2 text-brand-400 font-medium">Platform</th>
                                </tr>
                              </thead>
                              <tbody>
                                {nonVipLeads.length === 0 ? (
                                  <tr>
                                    <td colSpan={8} className="p-4 text-center text-brand-500">No non-VIP leads</td>
                                  </tr>
                                ) : (
                                  nonVipLeads.map((contact) => (
                                    <tr key={contact.id} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                                      <td className="p-2 text-white font-mono text-xs">{contact.email || "—"}</td>
                                      <td className="p-2 text-brand-300 text-xs">{contact.dateAdded?.split("T")[0] || "—"}</td>
                                      <td className="p-2 text-cyan-400">{getUtmValue(contact, "utm_source") || "—"}</td>
                                      <td className="p-2 text-brand-300">{getUtmValue(contact, "utm_medium") || "—"}</td>
                                      <td className="p-2 text-brand-300">{getUtmValue(contact, "utm_campaign") || "—"}</td>
                                      <td className="p-2 text-purple-400">{getUtmValue(contact, "utm_content") || "—"}</td>
                                      <td className="p-2 text-amber-400">{getUtmValue(contact, "utm_term") || "—"}</td>
                                      <td className="p-2 text-blue-400">{getTrafficPlatform(contact)}</td>
                                    </tr>
                                  ))
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Data Source Note */}
                        <div className="text-xs text-brand-500 p-3 bg-brand-800/30 rounded-lg">
                          <strong>Data Source:</strong> GHL Contacts API<br/>
                          <strong>VIP Criteria:</strong> Tag &quot;vip-survey-complete&quot;<br/>
                          <strong>UTM Fields:</strong> Reading from GHL custom fields (IDs mapped in FIELD_IDS)
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </details>
            </div>
          </>
        )}

        {contacts.length === 0 && !contactsLoading && (
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-8 text-center">
            <p className="text-brand-400">Click &quot;Fetch Data&quot; to load ad performance metrics</p>
          </div>
        )}
      </div>
    </div>
  );
}
