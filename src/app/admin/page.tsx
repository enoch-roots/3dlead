"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface DashboardStats {
  events: { total: number; recent: number };
  followups: { pending: number; resolvedToday: number };
  contacts: { total: number };
}

interface QuickLink {
  href: string;
  label: string;
  description: string;
  icon: string;
  color: string;
  badge?: string;
}

const DEMO_SYSTEM_LINKS: QuickLink[] = [
  {
    href: "/admin/events",
    label: "Events",
    description: "Manage demo sessions, create guerilla events",
    icon: "calendar",
    color: "brand",
  },
  {
    href: "/admin/followups",
    label: "Follow-up Queue",
    description: "Pending tasks from demo sessions",
    icon: "clipboard",
    color: "amber",
  },
  {
    href: "/admin/settings",
    label: "GHL Settings",
    description: "GoHighLevel connection & schema sync",
    icon: "cog",
    color: "slate",
  },
];

const PUBLIC_PAGES_LINKS: QuickLink[] = [
  {
    href: "/book-demo",
    label: "Booking Calendar",
    description: "Self-service scheduling for demo sessions",
    icon: "clock",
    color: "emerald",
  },
  {
    href: "/private-demo",
    label: "Private Demo Request",
    description: "VIP request form for private sessions",
    icon: "star",
    color: "amber",
  },
];

const ANALYTICS_LINKS: QuickLink[] = [
  {
    href: "/analytics",
    label: "Funnel Analytics",
    description: "PostHog events, funnel conversion, cohorts",
    icon: "chart",
    color: "emerald",
  },
  {
    href: "/ads",
    label: "Ad Performance",
    description: "Campaign metrics, CPL, CPV, VIP rates",
    icon: "megaphone",
    color: "blue",
  },
  {
    href: "/content",
    label: "Creative Analysis",
    description: "Creative performance, spend tracking, charts",
    icon: "film",
    color: "purple",
  },
  {
    href: "/admin/lifecycle",
    label: "Lifecycle Dashboard",
    description: "Contact stages, funnel progression, backfill",
    icon: "funnel",
    color: "cyan",
  },
];

const TOOLS_LINKS: QuickLink[] = [
  {
    href: "/custom-fields",
    label: "GHL Custom Fields",
    description: "View all GoHighLevel custom field IDs",
    icon: "database",
    color: "slate",
  },
  {
    href: "/brand",
    label: "Brand Kit",
    description: "Color palette, typography, components",
    icon: "palette",
    color: "pink",
  },
];

const ICONS: Record<string, (color: string) => JSX.Element> = {
  calendar: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  clock: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  star: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
  clipboard: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  cog: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  chart: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  megaphone: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
    </svg>
  ),
  film: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
    </svg>
  ),
  link: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  ),
  funnel: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
  ),
  database: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
  ),
  palette: (color) => (
    <svg className={`w-6 h-6 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  ),
};

const COLOR_CLASSES: Record<string, { bg: string; border: string; iconBg: string }> = {
  brand: {
    bg: "bg-brand-500/10",
    border: "border-brand-500/20 hover:border-brand-500/40",
    iconBg: "bg-brand-500/20",
  },
  amber: {
    bg: "bg-amber-500/10",
    border: "border-amber-500/20 hover:border-amber-500/40",
    iconBg: "bg-amber-500/20",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20 hover:border-emerald-500/40",
    iconBg: "bg-emerald-500/20",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/20 hover:border-blue-500/40",
    iconBg: "bg-blue-500/20",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/20 hover:border-purple-500/40",
    iconBg: "bg-purple-500/20",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20 hover:border-cyan-500/40",
    iconBg: "bg-cyan-500/20",
  },
  pink: {
    bg: "bg-pink-500/10",
    border: "border-pink-500/20 hover:border-pink-500/40",
    iconBg: "bg-pink-500/20",
  },
  slate: {
    bg: "bg-slate-500/10",
    border: "border-slate-500/20 hover:border-slate-500/40",
    iconBg: "bg-slate-500/20",
  },
};

function DashboardCard({ link, badge }: { link: QuickLink; badge?: number }) {
  const colors = COLOR_CLASSES[link.color] || COLOR_CLASSES.brand;
  const IconComponent = ICONS[link.icon];

  return (
    <Link
      href={link.href}
      className={`block p-5 rounded-xl border ${colors.border} ${colors.bg} transition-all hover:scale-[1.02] active:scale-[0.98]`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${colors.iconBg}`}>
          {IconComponent && IconComponent(link.color)}
        </div>
        {badge !== undefined && badge > 0 && (
          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white">
            {badge}
          </span>
        )}
      </div>
      <h3 className="font-semibold text-white mb-1">{link.label}</h3>
      <p className="text-sm text-brand-400">{link.description}</p>
    </Link>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [eventsRes, followupsRes] = await Promise.all([
          fetch("/api/events?limit=100"),
          fetch("/api/followups?view=stats"),
        ]);

        const eventsData = await eventsRes.json();
        const followupsData = await followupsRes.json();

        const now = new Date();
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        setStats({
          events: {
            total: eventsData.data?.length || 0,
            recent: eventsData.data?.filter(
              (e: { createdAt: string }) => new Date(e.createdAt) > weekAgo
            ).length || 0,
          },
          followups: {
            pending: followupsData.data?.pending || 0,
            resolvedToday: followupsData.data?.resolvedToday || 0,
          },
          contacts: { total: 0 },
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900 -z-10" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)] -z-10" />

      {/* Content */}
      <div className="p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-brand-400">
              Manage demos, track analytics, and configure integrations.
            </p>
          </div>

          {/* Quick Actions */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-amber-500 rounded-full" />
              Quick Actions
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/e/mock/join"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-[0_4px_20px_rgba(245,158,11,0.3)] transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                🧪 Try Demo Flow
              </Link>
              <Link
                href="/admin/events"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-brand-500/20 text-brand-300 border border-brand-500/30 hover:bg-brand-500/30 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Start Guerilla Event
              </Link>
              <Link
                href="/admin/events"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-white/5 text-brand-300 border border-white/10 hover:bg-white/10 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Schedule Event
              </Link>
              <Link
                href="/admin/settings"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-white/5 text-brand-300 border border-white/10 hover:bg-white/10 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Sync GHL Schema
              </Link>
            </div>
          </section>

          {/* Quick Stats */}
          {!loading && stats && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-brand-800/30 border border-white/5">
                <p className="text-2xl font-bold text-white">{stats.events.total}</p>
                <p className="text-sm text-brand-400">Total Events</p>
              </div>
              <div className="p-4 rounded-xl bg-brand-800/30 border border-white/5">
                <p className="text-2xl font-bold text-white">{stats.events.recent}</p>
                <p className="text-sm text-brand-400">Events This Week</p>
              </div>
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <p className="text-2xl font-bold text-amber-300">{stats.followups.pending}</p>
                <p className="text-sm text-amber-400/80">Pending Follow-ups</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-2xl font-bold text-emerald-300">{stats.followups.resolvedToday}</p>
                <p className="text-sm text-emerald-400/80">Resolved Today</p>
              </div>
            </div>
          )}

          {/* Demo System Section */}
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-brand-500 rounded-full" />
              Demo System
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DEMO_SYSTEM_LINKS.map((link) => (
                <DashboardCard
                  key={link.href}
                  link={link}
                  badge={link.label === "Follow-up Queue" ? stats?.followups.pending : undefined}
                />
              ))}
            </div>
          </section>

          {/* Public Pages Section */}
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-500 rounded-full" />
              Public Pages
              <span className="text-xs font-normal text-brand-500 ml-2">(shareable links)</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PUBLIC_PAGES_LINKS.map((link) => (
                <DashboardCard key={link.href} link={link} />
              ))}
              {/* Event Join URL - Mock Demo */}
              <Link
                href="/e/mock/join"
                className="block p-5 rounded-xl border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 hover:border-amber-500/50 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-amber-500/20">
                    <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-amber-300">QR Check-In Demo</h3>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400">
                        MOCK
                      </span>
                    </div>
                    <p className="text-sm text-brand-400">
                      Try the guest check-in flow with mock data
                    </p>
                    <p className="text-xs text-brand-500 mt-1 group-hover:text-brand-400 transition-colors">
                      Real events generate URLs at <code className="text-brand-400">/e/&#123;id&#125;/join</code>
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-amber-400/50 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </div>
          </section>

          {/* Analytics Section */}
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-emerald-500 rounded-full" />
              Analytics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {ANALYTICS_LINKS.map((link) => (
                <DashboardCard key={link.href} link={link} />
              ))}
            </div>
          </section>

          {/* Tools Section */}
          <section className="mb-10">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-slate-500 rounded-full" />
              Tools & Reference
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TOOLS_LINKS.map((link) => (
                <DashboardCard key={link.href} link={link} />
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
