"use client";

import { useState, useEffect, useCallback } from "react";

interface Contact {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  dateAdded?: string;
  tags?: string[];
  customFields?: Array<{ id: string; value: string | string[] }>;
}

// Custom field IDs from GHL - Actual field IDs from your account
const FIELD_IDS = {
  // UTM Parameters
  utm_source: "G8qy6sMA1rqeolxeXntO",
  utm_medium: "o95MuAOUhurOnehquCB8",
  utm_campaign: "NJyWJzadgahzHhdcl6E3",
  utm_content: "9BHaPHe2sov30QkcUVJZ",
  utm_term: "LklsUh1wJePuh13hTA6n",
  // Derived fields
  traffic_platform: "Ycy4eijC4UCmzqxKiM1j",
  traffic_type: "fTlBIWSbAwIZzxZcQCLM",
  // Context
  referrer: "FJqJ1UxnJWtgqCuN7MmP",
  landing_page: "WkzZfXjn6phOWKw2KK7n",
  // Survey fields
  source: "vRdUaTDucKWB7y1BF7GE", // Survey "How did you find us?"
  budget: "sFHIAXD1FMc4n7gbTaCI",
  backing: "nvbCoXpGl6QoeTTwC6c2",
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
  if (EXCLUDED_EMAILS.some(e => e.toLowerCase() === emailLower)) return true;
  if (emailLower.includes("test")) return true;
  return false;
};

const filterTestContacts = (contacts: Contact[]): Contact[] => {
  return contacts.filter(c => !isTestEmail(c.email));
};

export default function UTMAnalyticsPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  // Contacts state
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [contactsError, setContactsError] = useState("");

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

  // Helper to get custom field value
  const getCustomField = (contact: Contact, fieldId: string): string | undefined => {
    const field = contact.customFields?.find((f) => f.id === fieldId);
    if (!field) return undefined;
    return Array.isArray(field.value) ? field.value.join(", ") : field.value;
  };

  // Analyze UTM data
  const analyzeData = () => {
    const sourceBreakdown: Record<string, { total: number; vip: number; contacts: Contact[] }> = {};
    const platformBreakdown: Record<string, { total: number; vip: number }> = {};
    const trafficTypeBreakdown: Record<string, { total: number; vip: number }> = {};

    for (const contact of contacts) {
      const tags = contact.tags || [];
      const isVip = tags.includes("vip-survey-complete");
      
      // Get source from survey field or derive from tags
      let source = getCustomField(contact, FIELD_IDS.source);
      if (!source) {
        // Try to derive from tags
        if (tags.some(t => t.includes("source:instagram"))) source = "Instagram";
        else if (tags.some(t => t.includes("source:tiktok"))) source = "TikTok";
        else if (tags.some(t => t.includes("source:referral"))) source = "Referral / Friend";
        else if (tags.some(t => t.includes("source:other"))) source = "Other";
        else source = "Unknown";
      }

      // Source breakdown
      if (!sourceBreakdown[source]) {
        sourceBreakdown[source] = { total: 0, vip: 0, contacts: [] };
      }
      sourceBreakdown[source].total++;
      sourceBreakdown[source].contacts.push(contact);
      if (isVip) sourceBreakdown[source].vip++;

      // Platform (derived)
      let platform = "Direct";
      if (tags.some(t => t.includes("ttclid") || t.includes("tiktok"))) platform = "TikTok";
      else if (tags.some(t => t.includes("fbclid") || t.includes("instagram") || t.includes("facebook"))) platform = "Meta";
      else if (tags.some(t => t.includes("gclid") || t.includes("google"))) platform = "Google";
      else if (tags.some(t => t.includes("msclkid"))) platform = "Microsoft";
      else if (source === "Instagram") platform = "Meta";
      else if (source === "TikTok") platform = "TikTok";
      else if (source === "Referral / Friend") platform = "Referral";

      if (!platformBreakdown[platform]) {
        platformBreakdown[platform] = { total: 0, vip: 0 };
      }
      platformBreakdown[platform].total++;
      if (isVip) platformBreakdown[platform].vip++;

      // Traffic type
      const hasPaidIndicator = tags.some(t => 
        t.includes("fbclid") || t.includes("gclid") || t.includes("ttclid") || t.includes("msclkid")
      );
      const trafficType = hasPaidIndicator ? "Paid" : "Organic";

      if (!trafficTypeBreakdown[trafficType]) {
        trafficTypeBreakdown[trafficType] = { total: 0, vip: 0 };
      }
      trafficTypeBreakdown[trafficType].total++;
      if (isVip) trafficTypeBreakdown[trafficType].vip++;
    }

    return { sourceBreakdown, platformBreakdown, trafficTypeBreakdown };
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
              UTM Analytics Access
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

  const { sourceBreakdown, platformBreakdown, trafficTypeBreakdown } = contacts.length > 0 
    ? analyzeData() 
    : { sourceBreakdown: {}, platformBreakdown: {}, trafficTypeBreakdown: {} };

  const totalContacts = contacts.length;
  const totalVip = contacts.filter(c => c.tags?.includes("vip-survey-complete")).length;

  // Authenticated view
  return (
    <div className="min-h-screen bg-brand-950 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">UTM & Attribution Analytics</h1>
            <p className="text-brand-400 text-sm mt-1">Track acquisition channels and conversion rates</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/analytics"
              className="text-brand-400 hover:text-white text-sm transition-colors"
            >
              Main Analytics →
            </a>
            <button
              onClick={handleLogout}
              className="text-brand-400 hover:text-white text-sm transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Fetch Button */}
        <div className="mb-6">
          <button
            onClick={fetchContacts}
            disabled={contactsLoading}
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 disabled:opacity-50 transition-colors"
          >
            {contactsLoading ? "Loading..." : "Fetch Contact Data"}
          </button>
          {contactsError && (
            <p className="text-red-400 text-sm mt-2">{contactsError}</p>
          )}
        </div>

        {contacts.length > 0 && (
          <>
            {/* Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-white">{totalContacts}</p>
                <p className="text-brand-400 text-sm mt-1">Total Contacts</p>
              </div>
              <div className="bg-brand-900/50 border border-emerald-500/30 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-emerald-400">{totalVip}</p>
                <p className="text-brand-400 text-sm mt-1">VIP Completed</p>
              </div>
              <div className="bg-brand-900/50 border border-purple-500/30 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-purple-400">
                  {totalContacts > 0 ? Math.round((totalVip / totalContacts) * 100) : 0}%
                </p>
                <p className="text-brand-400 text-sm mt-1">VIP Rate</p>
              </div>
              <div className="bg-brand-900/50 border border-amber-500/30 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-amber-400">
                  {Object.keys(sourceBreakdown).length}
                </p>
                <p className="text-brand-400 text-sm mt-1">Sources</p>
              </div>
            </div>

            {/* Source Breakdown */}
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="px-2 py-1 rounded bg-pink-600 text-white text-xs font-bold">SOURCE</span>
                Acquisition Source Breakdown
              </h2>
              <div className="bg-brand-900/50 border border-brand-800 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-brand-800">
                      <th className="text-left text-brand-400 text-sm font-medium p-4">Source</th>
                      <th className="text-right text-brand-400 text-sm font-medium p-4">Total</th>
                      <th className="text-right text-brand-400 text-sm font-medium p-4">VIP</th>
                      <th className="text-right text-brand-400 text-sm font-medium p-4">VIP Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(sourceBreakdown)
                      .sort((a, b) => b[1].total - a[1].total)
                      .map(([source, data]) => (
                        <tr key={source} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                          <td className="p-4 text-white font-medium">{source}</td>
                          <td className="p-4 text-right text-white">{data.total}</td>
                          <td className="p-4 text-right text-emerald-400">{data.vip}</td>
                          <td className="p-4 text-right text-purple-400">
                            {data.total > 0 ? Math.round((data.vip / data.total) * 100) : 0}%
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Platform Breakdown */}
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="px-2 py-1 rounded bg-indigo-600 text-white text-xs font-bold">PLATFORM</span>
                Traffic Platform Breakdown
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(platformBreakdown)
                  .sort((a, b) => b[1].total - a[1].total)
                  .map(([platform, data]) => {
                    const vipRate = data.total > 0 ? Math.round((data.vip / data.total) * 100) : 0;
                    return (
                      <div key={platform} className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                        <p className="text-brand-400 text-sm">{platform}</p>
                        <p className="text-2xl font-bold text-white mt-1">{data.total}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-emerald-400 text-sm">{data.vip} VIP</span>
                          <span className="text-brand-500">•</span>
                          <span className="text-purple-400 text-sm">{vipRate}%</span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </section>

            {/* Traffic Type Breakdown */}
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="px-2 py-1 rounded bg-amber-600 text-white text-xs font-bold">TYPE</span>
                Paid vs Organic
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(trafficTypeBreakdown).map(([type, data]) => {
                  const vipRate = data.total > 0 ? Math.round((data.vip / data.total) * 100) : 0;
                  const percentage = totalContacts > 0 ? Math.round((data.total / totalContacts) * 100) : 0;
                  return (
                    <div 
                      key={type} 
                      className={`rounded-xl p-6 ${
                        type === "Paid" 
                          ? "bg-amber-500/10 border border-amber-500/30" 
                          : "bg-emerald-500/10 border border-emerald-500/30"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`text-lg font-semibold ${type === "Paid" ? "text-amber-400" : "text-emerald-400"}`}>
                            {type}
                          </p>
                          <p className="text-3xl font-bold text-white mt-1">{data.total}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-brand-400 text-sm">{percentage}% of traffic</p>
                          <p className="text-purple-400 text-lg font-semibold mt-1">{vipRate}% VIP rate</p>
                        </div>
                      </div>
                      <div className="mt-4 h-2 bg-brand-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${type === "Paid" ? "bg-amber-500" : "bg-emerald-500"}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Top VIP Contacts by Source */}
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="px-2 py-1 rounded bg-emerald-600 text-white text-xs font-bold">VIP</span>
                VIP Contacts by Source
              </h2>
              <div className="space-y-4">
                {Object.entries(sourceBreakdown)
                  .filter(([, data]) => data.vip > 0)
                  .sort((a, b) => b[1].vip - a[1].vip)
                  .slice(0, 5)
                  .map(([source, data]) => (
                    <div key={source} className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-white font-medium">{source}</h3>
                        <span className="text-emerald-400 font-semibold">{data.vip} VIPs</span>
                      </div>
                      <div className="space-y-2">
                        {data.contacts
                          .filter(c => c.tags?.includes("vip-survey-complete"))
                          .slice(0, 5)
                          .map(contact => (
                            <div key={contact.id} className="flex items-center justify-between text-sm">
                              <span className="text-brand-300">
                                {contact.firstName || contact.email?.split("@")[0] || "Anonymous"}
                              </span>
                              <span className="text-brand-500 font-mono text-xs">
                                {contact.email}
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
              </div>
            </section>

            {/* Insights */}
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4">Key Insights</h2>
              <div className="space-y-3">
                {(() => {
                  const insights: string[] = [];
                  
                  // Best converting source
                  const bestSource = Object.entries(sourceBreakdown)
                    .filter(([, data]) => data.total >= 3)
                    .sort((a, b) => (b[1].vip / b[1].total) - (a[1].vip / a[1].total))[0];
                  
                  if (bestSource) {
                    const rate = Math.round((bestSource[1].vip / bestSource[1].total) * 100);
                    insights.push(`🏆 Best converting source: ${bestSource[0]} (${rate}% VIP rate)`);
                  }

                  // Highest volume source
                  const highestVolume = Object.entries(sourceBreakdown)
                    .sort((a, b) => b[1].total - a[1].total)[0];
                  
                  if (highestVolume) {
                    insights.push(`📈 Highest volume: ${highestVolume[0]} (${highestVolume[1].total} contacts)`);
                  }

                  // Paid vs organic comparison
                  const paid = trafficTypeBreakdown["Paid"];
                  const organic = trafficTypeBreakdown["Organic"];
                  
                  if (paid && organic && paid.total > 0 && organic.total > 0) {
                    const paidRate = Math.round((paid.vip / paid.total) * 100);
                    const organicRate = Math.round((organic.vip / organic.total) * 100);
                    
                    if (paidRate > organicRate) {
                      insights.push(`💰 Paid traffic converts ${paidRate - organicRate}% better than organic`);
                    } else if (organicRate > paidRate) {
                      insights.push(`🌱 Organic traffic converts ${organicRate - paidRate}% better than paid`);
                    }
                  }

                  return insights.map((insight, i) => (
                    <div key={i} className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
                      <p className="text-white">{insight}</p>
                    </div>
                  ));
                })()}
              </div>
            </section>
          </>
        )}

        {contacts.length === 0 && !contactsLoading && (
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-8 text-center">
            <p className="text-brand-400">Click &quot;Fetch Contact Data&quot; to load UTM analytics</p>
          </div>
        )}
      </div>
    </div>
  );
}
