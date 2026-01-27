"use client";

import { useState, useEffect, useCallback } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
  CartesianGrid,
} from "recharts";
import {
  LIFECYCLE_STAGES,
  LIFECYCLE_STAGE_ORDER,
  LIFECYCLE_TRANSITIONS,
  type LifecycleStage,
} from "@/lib/ghl-schema";

// Stage display config
const STAGE_CONFIG: Record<
  LifecycleStage | "unset",
  { label: string; color: string; bgColor: string; chartColor: string }
> = {
  anonymous: {
    label: "Anonymous",
    color: "text-gray-400",
    bgColor: "bg-gray-500/20",
    chartColor: "#9CA3AF",
  },
  lead: {
    label: "Lead",
    color: "text-blue-400",
    bgColor: "bg-blue-500/20",
    chartColor: "#60A5FA",
  },
  vip: {
    label: "VIP",
    color: "text-purple-400",
    bgColor: "bg-purple-500/20",
    chartColor: "#C084FC",
  },
  booked_demo: {
    label: "Booked Demo",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/20",
    chartColor: "#22D3EE",
  },
  attended_demo: {
    label: "Attended Demo",
    color: "text-teal-400",
    bgColor: "bg-teal-500/20",
    chartColor: "#2DD4BF",
  },
  post_demo_followup: {
    label: "Post-Demo Followup",
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/20",
    chartColor: "#FACC15",
  },
  kickstarter_backer: {
    label: "Kickstarter Backer",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/20",
    chartColor: "#34D399",
  },
  inactive: {
    label: "Inactive",
    color: "text-red-400",
    bgColor: "bg-red-500/20",
    chartColor: "#F87171",
  },
  unset: {
    label: "Not Set",
    color: "text-gray-500",
    bgColor: "bg-gray-600/20",
    chartColor: "#6B7280",
  },
};

interface Contact {
  id: string;
  email: string | null;
  phone: string | null;
  firstName: string | null;
  lastName: string | null;
  lifecycleStage: string | null;
  tags: string[];
  source: 'ghl';
}

interface TagStat {
  tag: string;
  count: number;
}

interface Stats {
  stages: Record<string, number>;
  tags: TagStat[];
  total: number;
  withStage: number;
  withoutStage: number;
  note?: string;
}

interface BackfillResult {
  contactId: string;
  email: string | null;
  previousStage: string | null;
  newStage: string;
  reason: string;
  updated: boolean;
  error?: string;
}

interface BackfillResponse {
  mode: string;
  totalProcessed: number;
  updated: number;
  skipped: number;
  errors: number;
  stageSummary: Record<string, number>;
  results: BackfillResult[];
  hasMore: boolean;
}

export default function LifecycleDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [transitioning, setTransitioning] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Backfill state
  const [showBackfill, setShowBackfill] = useState(false);
  const [backfillLoading, setBackfillLoading] = useState(false);
  const [backfillPreview, setBackfillPreview] = useState<BackfillResponse | null>(null);
  const [backfillResult, setBackfillResult] = useState<BackfillResponse | null>(null);
  
  // Chart visibility state
  const [showConversionRates, setShowConversionRates] = useState(false);
  const [showFunnel, setShowFunnel] = useState(false);
  const [showTagDistribution, setShowTagDistribution] = useState(false);
  const [showTransitionMap, setShowTransitionMap] = useState(false);

  // Fetch stats
  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/lifecycle?view=stats");
      const data = await res.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  }, []);

  // Fetch contacts
  const fetchContacts = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedStage) params.set("stage", selectedStage);
      if (search) params.set("search", search);
      params.set("limit", "100");

      const res = await fetch(`/api/admin/lifecycle?${params}`);
      const data = await res.json();
      if (data.success) {
        setContacts(data.data.contacts);
      }
    } catch (err) {
      console.error("Failed to fetch contacts:", err);
    } finally {
      setLoading(false);
    }
  }, [selectedStage, search]);

  useEffect(() => {
    fetchStats();
    fetchContacts();
  }, [fetchStats, fetchContacts]);

  // Transition contact
  const transitionContact = async (
    contactId: string,
    newStage: LifecycleStage,
    allowBackward = false
  ) => {
    setTransitioning(contactId);
    setError(null);

    try {
      const res = await fetch(`/api/admin/lifecycle/${contactId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage: newStage, allowBackward }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message || "Transition failed");
        return;
      }

      // Refresh data
      await Promise.all([fetchStats(), fetchContacts()]);
    } catch (err) {
      setError("Network error");
      console.error(err);
    } finally {
      setTransitioning(null);
    }
  };

  // Get valid next stages for a contact
  const getValidNextStages = (currentStage: string | null): LifecycleStage[] => {
    if (!currentStage) return [...LIFECYCLE_STAGES];

    const currentOrder =
      LIFECYCLE_STAGE_ORDER[currentStage as LifecycleStage] ?? -1;

    return LIFECYCLE_STAGES.filter((stage) => {
      if (stage === "inactive") return true;
      return LIFECYCLE_STAGE_ORDER[stage] > currentOrder;
    });
  };

  // Backfill functions
  const runBackfillPreview = async () => {
    setBackfillLoading(true);
    setBackfillPreview(null);
    setBackfillResult(null);
    setError(null);

    try {
      const res = await fetch("/api/admin/lifecycle/backfill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "preview", onlyUnset: true }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message || "Preview failed");
        return;
      }

      setBackfillPreview(data.data);
    } catch (err) {
      setError("Network error");
      console.error(err);
    } finally {
      setBackfillLoading(false);
    }
  };

  const executeBackfill = async (syncToGhl: boolean) => {
    setBackfillLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/lifecycle/backfill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "execute", syncToGhl, onlyUnset: true }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.message || "Backfill failed");
        return;
      }

      setBackfillResult(data.data);
      setBackfillPreview(null);
      
      // Refresh the main data
      await Promise.all([fetchStats(), fetchContacts()]);
    } catch (err) {
      setError("Network error");
      console.error(err);
    } finally {
      setBackfillLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-white mb-2">
            Lifecycle Dashboard
          </h1>
          <p className="text-brand-300">
            Manage contact lifecycle stages and track funnel progression
          </p>
          <p className="text-sm text-brand-500 mt-1">
            Source of truth: GoHighLevel contacts
          </p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300">
            {error}
            <button
              onClick={() => setError(null)}
              className="ml-4 text-red-400 hover:text-white"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Backfill Tool */}
        {stats && stats.withoutStage > 0 && (
          <div className="mb-8">
            <button
              onClick={() => setShowBackfill(!showBackfill)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300 hover:bg-amber-500/30 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              {stats.withoutStage} contacts without lifecycle stage
              <svg className={`w-4 h-4 transition-transform ${showBackfill ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showBackfill && (
              <div className="mt-4 p-6 rounded-xl border border-white/10 bg-brand-800/30">
                <h3 className="text-lg font-semibold text-white mb-2">Smart Backfill Tool</h3>
                <p className="text-sm text-brand-400 mb-4">
                  Automatically assign lifecycle stages to contacts based on their booking history and data.
                </p>

                {/* Preview / Execute Buttons */}
                {!backfillPreview && !backfillResult && (
                  <button
                    onClick={runBackfillPreview}
                    disabled={backfillLoading}
                    className="px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-500 disabled:opacity-50 transition-all"
                  >
                    {backfillLoading ? "Analyzing..." : "Preview Changes"}
                  </button>
                )}

                {/* Preview Results */}
                {backfillPreview && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-brand-900/50 border border-white/5">
                      <h4 className="text-sm font-semibold text-white mb-3">Preview: {backfillPreview.updated} contacts will be updated</h4>
                      
                      {/* Stage Summary */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                        {Object.entries(backfillPreview.stageSummary)
                          .filter(([, count]) => count > 0)
                          .map(([stage, count]) => (
                            <div key={stage} className="flex items-center justify-between px-3 py-2 rounded-lg bg-brand-800/50">
                              <span className={`text-sm ${STAGE_CONFIG[stage as LifecycleStage]?.color || 'text-white'}`}>
                                {STAGE_CONFIG[stage as LifecycleStage]?.label || stage}
                              </span>
                              <span className="text-white font-medium">{count}</span>
                            </div>
                          ))}
                      </div>

                      {/* Sample Results */}
                      {backfillPreview.results.length > 0 && (
                        <div className="mb-4">
                          <h5 className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">
                            Sample ({Math.min(5, backfillPreview.results.length)} of {backfillPreview.results.length})
                          </h5>
                          <div className="space-y-1 text-sm">
                            {backfillPreview.results.slice(0, 5).map((result) => (
                              <div key={result.contactId} className="flex items-center gap-2 text-brand-300">
                                <span className="truncate max-w-[200px]">{result.email || 'No email'}</span>
                                <span className="text-brand-500">→</span>
                                <span className={STAGE_CONFIG[result.newStage as LifecycleStage]?.color}>
                                  {STAGE_CONFIG[result.newStage as LifecycleStage]?.label}
                                </span>
                                <span className="text-brand-500 text-xs">({result.reason})</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => executeBackfill(true)}
                        disabled={backfillLoading}
                        className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50 transition-all"
                      >
                        {backfillLoading ? "Updating GHL..." : "Execute Backfill"}
                      </button>
                      <button
                        onClick={() => setBackfillPreview(null)}
                        disabled={backfillLoading}
                        className="px-4 py-2 rounded-lg bg-brand-700/50 text-brand-300 hover:text-white transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Execution Results */}
                {backfillResult && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
                      <h4 className="text-sm font-semibold text-emerald-300 mb-2">
                        Backfill Complete
                      </h4>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-brand-400">Updated:</span>{" "}
                          <span className="text-white font-medium">{backfillResult.updated}</span>
                        </div>
                        <div>
                          <span className="text-brand-400">Skipped:</span>{" "}
                          <span className="text-white font-medium">{backfillResult.skipped}</span>
                        </div>
                        <div>
                          <span className="text-brand-400">Errors:</span>{" "}
                          <span className={backfillResult.errors > 0 ? "text-red-400 font-medium" : "text-white font-medium"}>
                            {backfillResult.errors}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setBackfillResult(null);
                        setShowBackfill(false);
                      }}
                      className="px-4 py-2 rounded-lg bg-brand-700/50 text-brand-300 hover:text-white transition-all"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Funnel Stats */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">
            Lifecycle Funnel
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-3">
            {/* Unset first */}
            <button
              onClick={() =>
                setSelectedStage(selectedStage === "unset" ? null : "unset")
              }
              className={`p-4 rounded-xl border transition-all ${
                selectedStage === "unset"
                  ? "border-white/30 bg-white/10"
                  : "border-white/10 bg-brand-800/50 hover:border-white/20"
              }`}
            >
              <div className="text-2xl font-bold text-gray-500">
                {stats?.stages.unset ?? 0}
              </div>
              <div className="text-xs text-gray-500 truncate">Not Set</div>
            </button>

            {LIFECYCLE_STAGES.map((stage) => {
              const config = STAGE_CONFIG[stage];
              const count = stats?.stages[stage] ?? 0;
              const isSelected = selectedStage === stage;

              return (
                <button
                  key={stage}
                  onClick={() =>
                    setSelectedStage(isSelected ? null : stage)
                  }
                  className={`p-4 rounded-xl border transition-all ${
                    isSelected
                      ? "border-white/30 bg-white/10"
                      : "border-white/10 bg-brand-800/50 hover:border-white/20"
                  }`}
                >
                  <div className={`text-2xl font-bold ${config.color}`}>
                    {count}
                  </div>
                  <div className={`text-xs ${config.color} truncate`}>
                    {config.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Summary */}
          {stats && (
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-brand-400">
              <span>Total: {stats.total}</span>
              <span>With Stage: {stats.withStage}</span>
              <span>Without Stage: {stats.withoutStage}</span>
              {stats.note && (
                <span className="text-brand-500 italic">({stats.note})</span>
              )}
            </div>
          )}

          {/* Pipeline Bar Chart */}
          {stats && stats.total > 0 && (
            <div className="mt-6 p-6 pb-4 rounded-2xl border border-white/10 bg-gradient-to-br from-brand-800/50 to-brand-900/50 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    Pipeline Distribution
                  </h3>
                  <p className="text-sm text-brand-400 mt-0.5">
                    Contacts by lifecycle stage
                  </p>
                </div>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-700/40">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: STAGE_CONFIG.inactive.chartColor }}
                    />
                    <span className="text-brand-300 font-medium">
                      Inactive: <span className="text-white">{stats.stages.inactive ?? 0}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-700/40">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: STAGE_CONFIG.unset.chartColor }}
                    />
                    <span className="text-brand-300 font-medium">
                      Not Set: <span className="text-white">{stats.stages.unset ?? 0}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      ...LIFECYCLE_STAGES.filter(
                        (stage) => stage !== "inactive"
                      ).map((stage) => ({
                        name: STAGE_CONFIG[stage].label,
                        value: stats.stages[stage] ?? 0,
                        stage,
                      })),
                    ]}
                    layout="horizontal"
                    margin={{ top: 25, right: 10, left: 0, bottom: 10 }}
                    barCategoryGap="15%"
                  >
                    <defs>
                      {LIFECYCLE_STAGES.filter((stage) => stage !== "inactive").map((stage) => (
                        <linearGradient
                          key={`gradient-${stage}`}
                          id={`gradient-${stage}`}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor={STAGE_CONFIG[stage].chartColor}
                            stopOpacity={1}
                          />
                          <stop
                            offset="100%"
                            stopColor={STAGE_CONFIG[stage].chartColor}
                            stopOpacity={0.6}
                          />
                        </linearGradient>
                      ))}
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.06)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      tick={({ x, y, payload }) => {
                        const words = payload.value.split(" ");
                        return (
                          <text
                            x={x}
                            y={y + 8}
                            textAnchor="middle"
                            fill="#94A3B8"
                            fontSize={11}
                            fontWeight={500}
                          >
                            {words.map((word: string, i: number) => (
                              <tspan key={i} x={x} dy={i === 0 ? 0 : 14}>
                                {word}
                              </tspan>
                            ))}
                          </text>
                        );
                      }}
                      tickLine={false}
                      axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                      height={50}
                      interval={0}
                    />
                    <YAxis
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      allowDecimals={false}
                      width={35}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(255,255,255,0.05)", radius: 4 }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          const config = STAGE_CONFIG[data.stage as LifecycleStage];
                          return (
                            <div className="px-3 py-2 rounded-lg bg-brand-900/95 border border-white/10 shadow-xl backdrop-blur-sm">
                              <p className="text-xs text-brand-400 mb-0.5">{data.name}</p>
                              <p className="text-lg font-bold" style={{ color: config.chartColor }}>
                                {data.value} <span className="text-sm font-normal text-brand-400">contacts</span>
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={70}>
                      {LIFECYCLE_STAGES.filter(
                        (stage) => stage !== "inactive"
                      ).map((stage) => (
                        <Cell
                          key={stage}
                          fill={`url(#gradient-${stage})`}
                        />
                      ))}
                      <LabelList
                        dataKey="value"
                        position="top"
                        fill="#E2E8F0"
                        fontSize={14}
                        fontWeight={600}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Chart Toggle Buttons */}
          {stats && stats.withStage > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setShowConversionRates(!showConversionRates)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                  showConversionRates
                    ? "border-brand-400/50 bg-brand-600/30 text-white"
                    : "border-white/10 bg-brand-800/30 text-brand-300 hover:border-white/20 hover:text-white"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Conversion Rates
                <svg className={`w-4 h-4 transition-transform ${showConversionRates ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <button
                onClick={() => setShowFunnel(!showFunnel)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                  showFunnel
                    ? "border-brand-400/50 bg-brand-600/30 text-white"
                    : "border-white/10 bg-brand-800/30 text-brand-300 hover:border-white/20 hover:text-white"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Conversion Funnel
                <svg className={`w-4 h-4 transition-transform ${showFunnel ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <button
                onClick={() => setShowTagDistribution(!showTagDistribution)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                  showTagDistribution
                    ? "border-brand-400/50 bg-brand-600/30 text-white"
                    : "border-white/10 bg-brand-800/30 text-brand-300 hover:border-white/20 hover:text-white"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                Tag Distribution
                <svg className={`w-4 h-4 transition-transform ${showTagDistribution ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <button
                onClick={() => setShowTransitionMap(!showTransitionMap)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                  showTransitionMap
                    ? "border-emerald-400/50 bg-emerald-600/30 text-white"
                    : "border-white/10 bg-brand-800/30 text-brand-300 hover:border-white/20 hover:text-white"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Transition Rules
                <svg className={`w-4 h-4 transition-transform ${showTransitionMap ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}

          {/* Transition Map Documentation */}
          {showTransitionMap && (
            <div className="mt-4 p-6 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-900/20 to-brand-900/50 backdrop-blur-sm">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Lifecycle Transition Rules
                </h3>
                <p className="text-sm text-brand-400 mt-1">
                  Source of truth for when contacts move between stages. All tags, workflows, and analytics hang off this.
                </p>
              </div>
              
              {/* Rules summary */}
              <div className="mb-4 p-3 rounded-lg bg-brand-900/50 border border-white/5">
                <h4 className="text-xs font-semibold text-brand-300 uppercase tracking-wider mb-2">Core Rules</h4>
                <ul className="text-sm text-brand-400 space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <span>Forward movement only (except admin override)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <span><code className="text-xs bg-brand-800 px-1 rounded">inactive</code> can be reached from any stage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <span><code className="text-xs bg-brand-800 px-1 rounded">kickstarter_backer</code> can be reached from any stage (conversion event)</span>
                  </li>
                </ul>
              </div>

              {/* Transition table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-3 py-2 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">Trigger</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">From</th>
                      <th className="px-3 py-2 text-center text-xs font-semibold text-brand-300 uppercase tracking-wider"></th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">To</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">Auto?</th>
                      <th className="px-3 py-2 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {LIFECYCLE_TRANSITIONS.map((transition, i) => {
                      const fromConfig = transition.from === 'any' 
                        ? { label: 'Any', color: 'text-brand-400', bgColor: 'bg-brand-700/30' }
                        : STAGE_CONFIG[transition.from as LifecycleStage];
                      const toConfig = STAGE_CONFIG[transition.to as LifecycleStage];
                      
                      return (
                        <tr key={i} className="hover:bg-white/5">
                          <td className="px-3 py-3">
                            <span className="font-medium text-white">{transition.trigger}</span>
                          </td>
                          <td className="px-3 py-3">
                            <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${fromConfig.bgColor} ${fromConfig.color}`}>
                              {fromConfig.label}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-center">
                            <span className="text-brand-500">→</span>
                          </td>
                          <td className="px-3 py-3">
                            <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${toConfig.bgColor} ${toConfig.color}`}>
                              {toConfig.label}
                            </span>
                          </td>
                          <td className="px-3 py-3">
                            {transition.automated ? (
                              <span className="inline-flex px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400">
                                Auto
                              </span>
                            ) : (
                              <span className="inline-flex px-2 py-0.5 rounded text-xs font-medium bg-amber-500/20 text-amber-400">
                                Manual
                              </span>
                            )}
                          </td>
                          <td className="px-3 py-3 text-brand-400 text-xs">
                            {transition.description}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 text-xs text-brand-500">
                <p>
                  <strong className="text-brand-400">Note:</strong> This transition map is defined in{" "}
                  <code className="bg-brand-800 px-1 rounded">src/lib/ghl-schema.ts</code> as{" "}
                  <code className="bg-brand-800 px-1 rounded">LIFECYCLE_TRANSITIONS</code>.
                  Update the code to modify these rules.
                </p>
              </div>
            </div>
          )}

          {/* Conversion Rate Cards */}
          {stats && stats.withStage > 0 && showConversionRates && (
            <div className="mt-4 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-brand-800/50 to-brand-900/50 backdrop-blur-sm">
              <h3 className="text-lg font-semibold text-white tracking-tight mb-4">
                Stage Conversion Rates
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {(() => {
                  const funnelStages = LIFECYCLE_STAGES.filter(s => s !== "inactive" && s !== "anonymous");
                  return funnelStages.slice(0, -1).map((stage, i) => {
                    const nextStage = funnelStages[i + 1];
                    const currentCount = stats.stages[stage] ?? 0;
                    const nextCount = stats.stages[nextStage] ?? 0;
                    const rate = currentCount > 0 ? Math.round((nextCount / currentCount) * 100) : 0;
                    const config = STAGE_CONFIG[stage];
                    const nextConfig = STAGE_CONFIG[nextStage];
                    
                    return (
                      <div
                        key={stage}
                        className="p-4 rounded-xl border border-white/10 bg-brand-900/30"
                      >
                        <div className="flex items-center gap-1 mb-2">
                          <span className={`text-xs font-medium ${config.color}`}>
                            {config.label.split(" ")[0]}
                          </span>
                          <span className="text-brand-500">→</span>
                          <span className={`text-xs font-medium ${nextConfig.color}`}>
                            {nextConfig.label.split(" ")[0]}
                          </span>
                        </div>
                        <div className="text-2xl font-bold text-white">
                          {rate}%
                        </div>
                        <div className="text-xs text-brand-500 mt-1">
                          {currentCount} → {nextCount}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          )}

          {/* Conversion Funnel */}
          {stats && stats.withStage > 0 && showFunnel && (
            <div className="mt-6 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-brand-800/50 to-brand-900/50 backdrop-blur-sm">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white tracking-tight">
                  Conversion Funnel
                </h3>
                <p className="text-sm text-brand-400 mt-0.5">
                  Drop-off between stages
                </p>
              </div>
              <div className="space-y-3">
                {(() => {
                  const funnelStages = LIFECYCLE_STAGES.filter(s => s !== "inactive");
                  const maxCount = Math.max(...funnelStages.map(s => stats.stages[s] ?? 0), 1);
                  
                  return funnelStages.map((stage, i) => {
                    const count = stats.stages[stage] ?? 0;
                    const width = Math.max((count / maxCount) * 100, 2);
                    const config = STAGE_CONFIG[stage];
                    const prevCount = i > 0 ? (stats.stages[funnelStages[i - 1]] ?? 0) : count;
                    const dropOff = i > 0 && prevCount > 0 
                      ? Math.round(((prevCount - count) / prevCount) * 100)
                      : 0;
                    
                    return (
                      <div key={stage} className="flex items-center gap-4">
                        <div className="w-32 text-right">
                          <span className={`text-sm font-medium ${config.color}`}>
                            {config.label}
                          </span>
                        </div>
                        <div className="flex-1 relative">
                          <div className="h-10 bg-brand-900/50 rounded-lg overflow-hidden">
                            <div
                              className="h-full rounded-lg transition-all duration-500 flex items-center justify-end pr-3"
                              style={{
                                width: `${width}%`,
                                background: `linear-gradient(90deg, ${config.chartColor}99 0%, ${config.chartColor} 100%)`,
                              }}
                            >
                              <span className="text-sm font-bold text-white drop-shadow-md">
                                {count}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="w-20 text-left">
                          {i > 0 && dropOff > 0 && (
                            <span className="text-xs text-red-400">
                              -{dropOff}% drop
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          )}

          {/* Tag Distribution */}
          {stats && stats.tags && stats.tags.length > 0 && showTagDistribution && (
            <div className="mt-6 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-brand-800/50 to-brand-900/50 backdrop-blur-sm">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white tracking-tight">
                  Tag Distribution
                </h3>
                <p className="text-sm text-brand-400 mt-0.5">
                  Most common tags across contacts (top {stats.tags.length})
                </p>
              </div>
              <div className="space-y-2">
                {(() => {
                  const maxTagCount = Math.max(...stats.tags.map(t => t.count), 1);
                  
                  // Color tags based on their prefix
                  const getTagColor = (tag: string) => {
                    if (tag.startsWith("experience:")) return "#60A5FA";
                    if (tag.startsWith("reaction:")) return "#C084FC";
                    if (tag.startsWith("followup:")) return "#FACC15";
                    if (tag.startsWith("event_")) return "#2DD4BF";
                    return "#94A3B8";
                  };
                  
                  return stats.tags.map((tagStat) => {
                    const width = (tagStat.count / maxTagCount) * 100;
                    const color = getTagColor(tagStat.tag);
                    const percentage = Math.round((tagStat.count / stats.total) * 100);
                    
                    return (
                      <div key={tagStat.tag} className="flex items-center gap-3">
                        <div className="w-48 truncate text-right">
                          <span className="text-sm text-brand-300 font-mono">
                            {tagStat.tag}
                          </span>
                        </div>
                        <div className="flex-1 relative">
                          <div className="h-6 bg-brand-900/50 rounded overflow-hidden">
                            <div
                              className="h-full rounded transition-all duration-300 flex items-center px-2"
                              style={{
                                width: `${Math.max(width, 3)}%`,
                                backgroundColor: color,
                              }}
                            >
                              {width > 15 && (
                                <span className="text-xs font-semibold text-white">
                                  {tagStat.count}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="w-16 text-left">
                          <span className="text-xs text-brand-400">
                            {tagStat.count} ({percentage}%)
                          </span>
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
              {/* Tag color legend */}
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded" style={{ backgroundColor: "#60A5FA" }} />
                  <span className="text-brand-400">experience:</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded" style={{ backgroundColor: "#C084FC" }} />
                  <span className="text-brand-400">reaction:</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded" style={{ backgroundColor: "#FACC15" }} />
                  <span className="text-brand-400">followup:</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded" style={{ backgroundColor: "#2DD4BF" }} />
                  <span className="text-brand-400">event_*</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded" style={{ backgroundColor: "#94A3B8" }} />
                  <span className="text-brand-400">other</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Search & Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by email or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl bg-brand-800/50 border border-white/10 text-white placeholder-brand-400 focus:outline-none focus:border-brand-400"
          />
          {selectedStage && (
            <button
              onClick={() => setSelectedStage(null)}
              className="px-4 py-2 rounded-xl bg-brand-700/50 border border-white/10 text-brand-300 hover:text-white"
            >
              Clear Filter: {STAGE_CONFIG[selectedStage as LifecycleStage]?.label || selectedStage}
            </button>
          )}
        </div>

        {/* Contacts Table */}
        <div className="rounded-xl border border-white/10 bg-brand-800/30 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">
                    Current Stage
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">
                    Tags
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-brand-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-brand-400">
                      Loading from GHL...
                    </td>
                  </tr>
                ) : contacts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-brand-400">
                      No contacts found
                    </td>
                  </tr>
                ) : (
                  contacts.map((contact) => {
                    const stage = contact.lifecycleStage as LifecycleStage | null;
                    const config = stage ? STAGE_CONFIG[stage] : STAGE_CONFIG.unset;
                    const validNextStages = getValidNextStages(stage);
                    const isTransitioning = transitioning === contact.id;

                    return (
                      <tr key={contact.id} className="hover:bg-white/5">
                        <td className="px-4 py-3">
                          <div>
                            <div className="font-medium text-white">
                              {contact.firstName || contact.lastName
                                ? `${contact.firstName || ""} ${contact.lastName || ""}`.trim()
                                : "—"}
                            </div>
                            <div className="text-sm text-brand-400">
                              {contact.email || contact.phone || "No contact info"}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.color}`}
                          >
                            {config.label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            {contact.tags.length > 0 ? (
                              contact.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="inline-flex px-2 py-0.5 rounded text-xs bg-brand-700/50 text-brand-300"
                                >
                                  {tag}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-brand-500">—</span>
                            )}
                            {contact.tags.length > 3 && (
                              <span className="text-xs text-brand-500">
                                +{contact.tags.length - 3}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {isTransitioning ? (
                              <span className="text-xs text-brand-400">
                                Updating...
                              </span>
                            ) : (
                              <select
                                onChange={(e) => {
                                  if (e.target.value) {
                                    const newStage = e.target.value as LifecycleStage;
                                    const isBackward =
                                      stage &&
                                      LIFECYCLE_STAGE_ORDER[newStage] <
                                        LIFECYCLE_STAGE_ORDER[stage];
                                    transitionContact(
                                      contact.id,
                                      newStage,
                                      isBackward || false
                                    );
                                  }
                                }}
                                value=""
                                className="px-2 py-1 rounded-lg bg-brand-700/50 border border-white/10 text-sm text-white focus:outline-none focus:border-brand-400"
                              >
                                <option value="">Move to...</option>
                                {validNextStages.map((s) => (
                                  <option key={s} value={s}>
                                    → {STAGE_CONFIG[s].label}
                                  </option>
                                ))}
                                {stage && (
                                  <>
                                    <option disabled>───────────</option>
                                    <option value="" disabled>
                                      ↓ Admin Override ↓
                                    </option>
                                    {LIFECYCLE_STAGES.filter(
                                      (s) =>
                                        s !== stage &&
                                        !validNextStages.includes(s)
                                    ).map((s) => (
                                      <option key={`back-${s}`} value={s}>
                                        ← {STAGE_CONFIG[s].label}
                                      </option>
                                    ))}
                                  </>
                                )}
                              </select>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 p-4 rounded-xl bg-brand-800/30 border border-white/10">
          <h3 className="text-sm font-semibold text-white mb-3">
            Lifecycle Stage Order (Forward Only)
          </h3>
          <div className="flex flex-wrap gap-2 items-center">
            {LIFECYCLE_STAGES.map((stage, i) => (
              <div key={stage} className="flex items-center gap-2">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${STAGE_CONFIG[stage].bgColor} ${STAGE_CONFIG[stage].color}`}
                >
                  {STAGE_CONFIG[stage].label}
                </span>
                {i < LIFECYCLE_STAGES.length - 1 && (
                  <span className="text-brand-500">→</span>
                )}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-brand-500">
            Contacts can only move forward in the lifecycle. Backward transitions
            require admin override (shown in dropdown).
          </p>
        </div>
      </div>
    </div>
  );
}
