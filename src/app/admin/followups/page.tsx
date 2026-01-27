"use client";

import { useState, useEffect, useCallback } from "react";

interface PendingFollowup {
  outcomeId: string;
  bookingId: string;
  contactId: string;
  contactName: string;
  contactEmail: string | null;
  ghlContactId: string | null;
  followups: string[];
  outcomeCreatedAt: string;
  eventType: string;
  eventLocationName: string | null;
  experience: string;
}

interface FollowupStats {
  pending: number;
  resolvedToday: number;
  byType: Record<string, number>;
}

const FOLLOWUP_LABELS: Record<string, { label: string; emoji: string; color: string }> = {
  requested_info: { label: "Wants Info", emoji: "📧", color: "blue" },
  requested_pricing: { label: "Wants Pricing", emoji: "💰", color: "green" },
  requested_booking: { label: "Wants to Book", emoji: "📅", color: "emerald" },
  needs_partner_approval: { label: "Needs Partner OK", emoji: "👫", color: "purple" },
  needs_time: { label: "Needs Time", emoji: "⏳", color: "amber" },
  needs_longer_session: { label: "Wants Longer Session", emoji: "🕐", color: "cyan" },
  keep_warm: { label: "Keep Warm", emoji: "🔥", color: "orange" },
  not_a_fit: { label: "Not a Fit", emoji: "❌", color: "red" },
};

// Mock data for testing the UI
const MOCK_FOLLOWUPS: PendingFollowup[] = [
  {
    outcomeId: "mock-1",
    bookingId: "booking-1",
    contactId: "contact-1",
    contactName: "Sarah Johnson",
    contactEmail: "sarah.j@email.com",
    ghlContactId: "ghl-123",
    followups: ["requested_pricing", "requested_booking"],
    outcomeCreatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    eventType: "demo",
    eventLocationName: "Austin Pop-up",
    experience: "full_session",
  },
  {
    outcomeId: "mock-2",
    bookingId: "booking-2",
    contactId: "contact-2",
    contactName: "Michael Chen",
    contactEmail: "m.chen@company.com",
    ghlContactId: "ghl-456",
    followups: ["needs_partner_approval", "keep_warm"],
    outcomeCreatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // Yesterday
    eventType: "demo",
    eventLocationName: "Private Demo",
    experience: "demo_short",
  },
  {
    outcomeId: "mock-3",
    bookingId: "booking-3",
    contactId: "contact-3",
    contactName: "Emma Williams",
    contactEmail: "emma.w@gmail.com",
    ghlContactId: null, // Not linked to GHL
    followups: ["requested_info", "needs_time"],
    outcomeCreatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    eventType: "session",
    eventLocationName: "Wellness Expo",
    experience: "full_session",
  },
  {
    outcomeId: "mock-4",
    bookingId: "booking-4",
    contactId: "contact-4",
    contactName: "David Park",
    contactEmail: "dpark@startup.io",
    ghlContactId: "ghl-789",
    followups: ["needs_longer_session"],
    outcomeCreatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5 days ago
    eventType: "demo",
    eventLocationName: null,
    experience: "demo_short",
  },
];

const MOCK_STATS: FollowupStats = {
  pending: 4,
  resolvedToday: 2,
  byType: {
    requested_pricing: 1,
    requested_booking: 1,
    needs_partner_approval: 1,
    keep_warm: 1,
    requested_info: 1,
    needs_time: 1,
    needs_longer_session: 1,
  },
};

export default function FollowupsPage() {
  const [followups, setFollowups] = useState<PendingFollowup[]>([]);
  const [stats, setStats] = useState<FollowupStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [resolving, setResolving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mockMode, setMockMode] = useState(false);

  const loadMockData = useCallback(() => {
    setFollowups([...MOCK_FOLLOWUPS]);
    setStats({ ...MOCK_STATS });
    setLoading(false);
  }, []);

  useEffect(() => {
    if (mockMode) {
      loadMockData();
    } else {
      fetchData();
    }
  }, [mockMode, loadMockData]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [followupsRes, statsRes] = await Promise.all([
        fetch("/api/followups"),
        fetch("/api/followups?view=stats"),
      ]);

      const [followupsData, statsData] = await Promise.all([
        followupsRes.json(),
        statsRes.json(),
      ]);

      if (followupsData.success) {
        setFollowups(followupsData.data);
      }
      if (statsData.success) {
        setStats(statsData.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const resolveAll = async (outcomeId: string) => {
    setResolving(outcomeId);
    
    if (mockMode) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      setFollowups((prev) => prev.filter((f) => f.outcomeId !== outcomeId));
      if (stats) {
        setStats({
          ...stats,
          pending: stats.pending - 1,
          resolvedToday: stats.resolvedToday + 1,
        });
      }
      setResolving(null);
      return;
    }

    try {
      const response = await fetch(`/api/followups/${outcomeId}/resolve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      if (data.success) {
        // Remove from list
        setFollowups((prev) => prev.filter((f) => f.outcomeId !== outcomeId));
        // Update stats
        if (stats) {
          setStats({
            ...stats,
            pending: stats.pending - 1,
            resolvedToday: stats.resolvedToday + 1,
          });
        }
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resolve");
    } finally {
      setResolving(null);
    }
  };

  const resolveSingle = async (outcomeId: string, followup: string) => {
    setResolving(`${outcomeId}-${followup}`);

    if (mockMode) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 300));
      setFollowups((prev) =>
        prev
          .map((f) => {
            if (f.outcomeId === outcomeId) {
              const newFollowups = f.followups.filter((fu) => fu !== followup);
              return { ...f, followups: newFollowups };
            }
            return f;
          })
          .filter((f) => f.followups.length > 0)
      );
      if (stats) {
        setStats({
          ...stats,
          pending: followups.find(f => f.outcomeId === outcomeId)?.followups.length === 1 
            ? stats.pending - 1 
            : stats.pending,
        });
      }
      setResolving(null);
      return;
    }

    try {
      const response = await fetch(`/api/followups/${outcomeId}/resolve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ followup }),
      });
      const data = await response.json();
      if (data.success) {
        // Update the followup in list
        setFollowups((prev) =>
          prev
            .map((f) => {
              if (f.outcomeId === outcomeId) {
                const newFollowups = f.followups.filter((fu) => fu !== followup);
                return { ...f, followups: newFollowups };
              }
              return f;
            })
            .filter((f) => f.followups.length > 0)
        );
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resolve");
    } finally {
      setResolving(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">
                Follow-up Queue
              </h1>
              <p className="text-brand-400 text-sm">
                Pending tasks from demo sessions
              </p>
            </div>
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
          </div>
          {mockMode && (
            <div className="mt-3 p-3 rounded-lg bg-amber-500/10 border border-amber-400/20">
              <p className="text-xs text-amber-300">
                <span className="font-semibold">Mock Mode Active:</span> Using sample data. 
                Resolve actions are simulated and don&apos;t affect real data.
                <button
                  onClick={loadMockData}
                  className="ml-2 underline hover:no-underline"
                >
                  Reset mock data
                </button>
              </p>
            </div>
          )}
        </div>

          {/* Stats */}
          {stats && (
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/20">
                <p className="text-2xl font-bold text-amber-300">
                  {stats.pending}
                </p>
                <p className="text-sm text-amber-400/80">Pending</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
                <p className="text-2xl font-bold text-emerald-300">
                  {stats.resolvedToday}
                </p>
                <p className="text-sm text-emerald-400/80">Resolved Today</p>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-400/30">
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-6 h-6 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : followups.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-emerald-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <p className="text-white font-medium">All caught up!</p>
              <p className="text-brand-500 text-sm mt-1">
                No pending follow-ups
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {followups.map((item) => (
                <div
                  key={item.outcomeId}
                  className="rounded-xl border border-white/10 bg-gradient-to-b from-brand-800/60 to-brand-900/50 overflow-hidden"
                >
                  {/* Header */}
                  <div className="p-4 border-b border-white/5">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-white truncate">
                          {item.contactName}
                        </p>
                        {item.contactEmail && (
                          <p className="text-sm text-brand-400 truncate">
                            {item.contactEmail}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-brand-500">
                            {formatDate(item.outcomeCreatedAt)}
                          </span>
                          <span className="text-brand-700">•</span>
                          <span className="text-xs text-brand-500">
                            {item.experience.replace("_", " ")}
                          </span>
                          {item.eventLocationName && (
                            <>
                              <span className="text-brand-700">•</span>
                              <span className="text-xs text-brand-500">
                                {item.eventLocationName}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Resolve All Button */}
                      <button
                        onClick={() => resolveAll(item.outcomeId)}
                        disabled={resolving === item.outcomeId}
                        className="ml-3 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 hover:bg-emerald-500/30 transition-all disabled:opacity-50"
                      >
                        {resolving === item.outcomeId ? (
                          <span className="flex items-center gap-1">
                            <div className="w-3 h-3 border border-emerald-300 border-t-transparent rounded-full animate-spin" />
                          </span>
                        ) : (
                          "Resolve All"
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Followup Items */}
                  <div className="p-3 space-y-2">
                    {item.followups.map((followup) => {
                      const config = FOLLOWUP_LABELS[followup] || {
                        label: followup,
                        emoji: "📋",
                        color: "gray",
                      };
                      const isResolving =
                        resolving === `${item.outcomeId}-${followup}`;

                      return (
                        <div
                          key={followup}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-brand-950/50"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{config.emoji}</span>
                            <span className="text-sm font-medium text-brand-200">
                              {config.label}
                            </span>
                          </div>
                          <button
                            onClick={() =>
                              resolveSingle(item.outcomeId, followup)
                            }
                            disabled={isResolving}
                            className="p-1.5 rounded-lg text-brand-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all disabled:opacity-50"
                            title="Mark as resolved"
                          >
                            {isResolving ? (
                              <div className="w-4 h-4 border border-brand-400 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* GHL Link Status */}
                  {!item.ghlContactId && (
                    <div className="px-4 py-2 bg-amber-500/5 border-t border-amber-400/10">
                      <p className="text-xs text-amber-400/80">
                        ⚠️ Contact not linked to GHL - tags won&apos;t be
                        removed
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
  );
}
