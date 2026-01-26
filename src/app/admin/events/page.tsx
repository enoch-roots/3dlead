"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Event {
  id: string;
  type: "demo" | "session" | "followup";
  startAt: string | null;
  endAt: string | null;
  locationName: string | null;
  createdAt: string;
  _count: {
    bookings: number;
  };
}

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create event form state
  const [newEvent, setNewEvent] = useState({
    type: "demo" as "demo" | "session" | "followup",
    startAt: "",
    endAt: "",
    locationName: "",
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/events");
      const data = await response.json();
      if (data.success) {
        setEvents(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch events");
    } finally {
      setLoading(false);
    }
  };

  const createScheduledEvent = async () => {
    setCreating(true);
    setError(null);
    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: newEvent.type,
          startAt: newEvent.startAt || null,
          endAt: newEvent.endAt || null,
          locationName: newEvent.locationName || null,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setShowCreateModal(false);
        setNewEvent({ type: "demo", startAt: "", endAt: "", locationName: "" });
        fetchEvents();
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create event");
    } finally {
      setCreating(false);
    }
  };

  const createGuerillaEvent = async () => {
    setCreating(true);
    setError(null);
    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "demo",
          // No startAt/endAt for guerilla events
        }),
      });
      const data = await response.json();
      if (data.success) {
        fetchEvents();
        // Could show QR code modal here
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create event");
    } finally {
      setCreating(false);
    }
  };

  const getJoinUrl = (eventId: string) => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/e/${eventId}/join`;
    }
    return `/e/${eventId}/join`;
  };

  const copyJoinUrl = async (eventId: string) => {
    const url = getJoinUrl(eventId);
    await navigator.clipboard.writeText(url);
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleString();
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-white mb-2">
                Events
              </h1>
              <p className="text-brand-300">
                Manage demo sessions and track bookings.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={createGuerillaEvent}
                disabled={creating}
                className="px-4 py-2 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-[0_4px_20px_rgba(245,158,11,0.4)] transition-all disabled:opacity-50"
              >
                {creating ? "Creating..." : "⚡ Quick Guerilla Event"}
              </button>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 rounded-xl font-semibold text-sm bg-gradient-to-r from-brand-500 to-brand-600 text-white hover:shadow-[0_4px_20px_rgba(99,99,216,0.4)] transition-all"
              >
                + Schedule Event
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-400/30">
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          {/* Events List */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-brand-800/80 to-brand-900/70 backdrop-blur-md overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-6 h-6 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : events.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-brand-400">No events yet</p>
                <p className="text-brand-500 text-sm mt-1">
                  Create a guerilla event or schedule one to get started.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {/* Event type badge */}
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              event.startAt
                                ? "bg-brand-500/20 text-brand-300 border border-brand-400/30"
                                : "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                            }`}
                          >
                            {event.startAt ? "Scheduled" : "Guerilla"}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-white/5 text-brand-400 border border-white/10">
                            {event.type}
                          </span>
                        </div>

                        <div className="text-sm text-brand-200 mb-1">
                          {event.startAt ? (
                            <>
                              <span className="text-white font-medium">
                                {formatDate(event.startAt)}
                              </span>
                              {event.locationName && (
                                <span className="text-brand-400">
                                  {" "}
                                  • {event.locationName}
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="text-brand-400">
                              Created {formatDate(event.createdAt)}
                            </span>
                          )}
                        </div>

                        <div className="text-xs text-brand-500">
                          {event._count.bookings} booking
                          {event._count.bookings !== 1 ? "s" : ""}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => copyJoinUrl(event.id)}
                          className="p-2 rounded-lg text-brand-400 hover:text-white hover:bg-white/10 transition-all"
                          title="Copy join URL"
                        >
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
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                        </button>
                        <Link
                          href={`/e/${event.id}/join`}
                          target="_blank"
                          className="p-2 rounded-lg text-brand-400 hover:text-white hover:bg-white/10 transition-all"
                          title="Open join page"
                        >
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
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </Link>
                        <Link
                          href={`/admin/events/${event.id}`}
                          className="p-2 rounded-lg text-brand-400 hover:text-white hover:bg-white/10 transition-all"
                          title="View details"
                        >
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
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </Link>
                      </div>
                    </div>

                    {/* QR URL preview */}
                    <div className="mt-2 flex items-center gap-2">
                      <code className="text-xs text-brand-500 bg-brand-950/50 px-2 py-1 rounded">
                        /e/{event.id.slice(0, 8)}...
                      </code>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowCreateModal(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-gradient-to-b from-brand-800 to-brand-900 p-6 shadow-2xl">
            <h2 className="text-xl font-semibold text-white mb-4">
              Schedule Event
            </h2>

            <div className="space-y-4">
              {/* Event Type */}
              <div>
                <label className="block text-sm font-medium text-brand-200 mb-1.5">
                  Event Type
                </label>
                <select
                  value={newEvent.type}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, type: e.target.value as "demo" | "session" | "followup" })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white focus:outline-none focus:border-brand-400"
                >
                  <option value="demo">Demo</option>
                  <option value="session">Session</option>
                  <option value="followup">Follow-up</option>
                </select>
              </div>

              {/* Start Time */}
              <div>
                <label className="block text-sm font-medium text-brand-200 mb-1.5">
                  Start Time
                </label>
                <input
                  type="datetime-local"
                  value={newEvent.startAt}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, startAt: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white focus:outline-none focus:border-brand-400"
                />
              </div>

              {/* End Time */}
              <div>
                <label className="block text-sm font-medium text-brand-200 mb-1.5">
                  End Time (optional)
                </label>
                <input
                  type="datetime-local"
                  value={newEvent.endAt}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, endAt: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white focus:outline-none focus:border-brand-400"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-brand-200 mb-1.5">
                  Location (optional)
                </label>
                <input
                  type="text"
                  value={newEvent.locationName}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, locationName: e.target.value })
                  }
                  placeholder="e.g., Showroom, Pop-up at Venice"
                  className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-brand-400"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm text-brand-300 bg-white/5 hover:bg-white/10 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={createScheduledEvent}
                disabled={creating}
                className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-brand-500 to-brand-600 text-white hover:shadow-[0_4px_20px_rgba(99,99,216,0.4)] transition-all disabled:opacity-50"
              >
                {creating ? "Creating..." : "Create Event"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
