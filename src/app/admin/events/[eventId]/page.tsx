"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";

interface Contact {
  id: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
}

interface Booking {
  id: string;
  status: string;
  consentPhoto: boolean;
  consentLiability: boolean;
  createdAt: string;
  contact: Contact;
}

interface Event {
  id: string;
  type: string;
  startAt: string | null;
  endAt: string | null;
  locationName: string | null;
  createdAt: string;
  bookings: Booking[];
  _count: {
    bookings: number;
  };
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const resolvedParams = use(params);
  const eventId = resolvedParams.eventId;

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`/api/events/${eventId}`);
        const data = await response.json();
        if (data.success) {
          setEvent(data.data);
        } else {
          setError(data.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch event");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  const getJoinUrl = () => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/e/${eventId}/join`;
    }
    return `/e/${eventId}/join`;
  };

  const copyJoinUrl = async () => {
    await navigator.clipboard.writeText(getJoinUrl());
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-red-400">{error || "Event not found"}</p>
          <Link
            href="/admin/events"
            className="text-brand-400 hover:text-white mt-4 inline-block"
          >
            ← Back to events
          </Link>
        </div>
      </div>
    );
  }

  const isGuerilla = !event.startAt;

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <Link
              href="/admin/events"
              className="inline-flex items-center gap-1 text-sm text-brand-400 hover:text-white mb-3"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Events
            </Link>

            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      isGuerilla
                        ? "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                        : "bg-brand-500/20 text-brand-300 border border-brand-400/30"
                    }`}
                  >
                    {isGuerilla ? "Guerilla" : "Scheduled"}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-white/5 text-brand-400 border border-white/10">
                    {event.type}
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-white">
                  {event.locationName || "Demo Event"}
                </h1>
                <p className="text-sm text-brand-400 mt-1">
                  {event.startAt
                    ? new Date(event.startAt).toLocaleString()
                    : `Created ${new Date(event.createdAt).toLocaleString()}`}
                </p>
              </div>
              <button
                onClick={copyJoinUrl}
                className="px-3 py-2 rounded-lg text-sm font-medium bg-white/5 text-brand-300 hover:bg-white/10 transition-all flex items-center gap-2"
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
                Copy Link
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-4 rounded-xl bg-brand-800/50 border border-white/5">
              <p className="text-2xl font-bold text-white">
                {event._count.bookings}
              </p>
              <p className="text-sm text-brand-400">Attendees</p>
            </div>
            <Link
              href={`/e/${eventId}/join`}
              target="_blank"
              className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 hover:border-emerald-400/50 transition-all"
            >
              <p className="text-sm font-medium text-emerald-300">Join Page</p>
              <p className="text-xs text-emerald-400/70 mt-1 truncate">
                /e/{eventId.slice(0, 8)}...
              </p>
            </Link>
          </div>

          {/* Bookings List */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-brand-800/80 to-brand-900/70 overflow-hidden">
            <div className="p-4 border-b border-white/5">
              <h2 className="font-semibold text-white">Attendees</h2>
            </div>

            {event.bookings.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-brand-500">No attendees yet</p>
                <p className="text-xs text-brand-600 mt-1">
                  Share the join link to get sign-ups
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {event.bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-white truncate">
                          {booking.contact.firstName} {booking.contact.lastName}
                        </p>
                        <p className="text-sm text-brand-400 truncate">
                          {booking.contact.email}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`text-xs px-1.5 py-0.5 rounded ${
                              booking.status === "attended"
                                ? "bg-emerald-500/20 text-emerald-300"
                                : booking.status === "confirmed"
                                ? "bg-brand-500/20 text-brand-300"
                                : "bg-white/10 text-brand-400"
                            }`}
                          >
                            {booking.status}
                          </span>
                          {booking.consentPhoto && (
                            <span className="text-xs text-brand-500">
                              📷 photo ok
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Record Outcome Button */}
                      <Link
                        href={`/admin/outcome/${booking.id}`}
                        className="ml-4 px-3 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-brand-500/80 to-brand-600/80 text-white hover:from-brand-500 hover:to-brand-600 transition-all flex items-center gap-1.5"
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
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                        Outcome
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
  );
}
