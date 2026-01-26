"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  EXPERIENCE_VALUES,
  REACTION_TAGS,
  EVENT_ENV_VALUES,
  EVENT_FORMAT_VALUES,
  EVENT_INTIMACY_VALUES,
  FOLLOWUP_TAGS,
  type ReactionTagKey,
  type FollowupTagKey,
} from "@/lib/ghl-schema";

// =============================================================================
// TYPES
// =============================================================================

interface Contact {
  id: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
}

interface Event {
  id: string;
  type: string;
  startAt: string | null;
  locationName: string | null;
}

interface Booking {
  id: string;
  status: string;
  contact: Contact;
  event: Event;
}

interface OutcomeFormData {
  experience: string;
  reactions: string[];
  eventEnv: string;
  eventFormat: string;
  eventIntimacy: string;
  followups: string[];
  notes: string;
}

// =============================================================================
// UI CONFIG
// =============================================================================

const EXPERIENCE_CONFIG = [
  { value: "not_tried", label: "Not Tried", emoji: "🤷" },
  { value: "demo_short", label: "Short Demo", emoji: "⏱️" },
  { value: "full_session", label: "Full Session", emoji: "✨" },
  { value: "repeat", label: "Repeat", emoji: "🔄" },
];

const REACTION_CONFIG: { key: ReactionTagKey; label: string; emoji: string }[] = [
  { key: "deep_relaxation", label: "Deep Relaxation", emoji: "😌" },
  { key: "emotional_release", label: "Emotional Release", emoji: "🥹" },
  { key: "energized", label: "Energized", emoji: "⚡" },
  { key: "sleepy", label: "Sleepy", emoji: "😴" },
  { key: "curious_but_unsure", label: "Curious but Unsure", emoji: "🤔" },
  { key: "overstimulated", label: "Overstimulated", emoji: "😵" },
];

const ENV_CONFIG = [
  { value: "public", label: "Public", emoji: "🏛️" },
  { value: "private", label: "Private", emoji: "🏠" },
];

const FORMAT_CONFIG = [
  { value: "guerilla", label: "Guerilla", emoji: "⚡" },
  { value: "scheduled", label: "Scheduled", emoji: "📅" },
  { value: "group", label: "Group", emoji: "👥" },
  { value: "solo", label: "Solo", emoji: "👤" },
];

const INTIMACY_CONFIG = [
  { value: "low", label: "Low", emoji: "🔈" },
  { value: "medium", label: "Medium", emoji: "🔉" },
  { value: "high", label: "High", emoji: "🔊" },
];

const FOLLOWUP_CONFIG: { key: FollowupTagKey; label: string; emoji: string }[] = [
  { key: "requested_info", label: "Wants Info", emoji: "📧" },
  { key: "requested_pricing", label: "Wants Pricing", emoji: "💰" },
  { key: "requested_booking", label: "Wants to Book", emoji: "📅" },
  { key: "needs_partner_approval", label: "Needs Partner OK", emoji: "👫" },
  { key: "needs_time", label: "Needs Time", emoji: "⏳" },
  { key: "needs_longer_session", label: "Wants Longer Session", emoji: "🕐" },
  { key: "keep_warm", label: "Keep Warm", emoji: "🔥" },
  { key: "not_a_fit", label: "Not a Fit", emoji: "❌" },
];

// =============================================================================
// COMPONENT
// =============================================================================

export default function OutcomeCapturePage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const resolvedParams = use(params);
  const bookingId = resolvedParams.bookingId;
  const router = useRouter();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<OutcomeFormData>({
    experience: "",
    reactions: [],
    eventEnv: "",
    eventFormat: "",
    eventIntimacy: "",
    followups: [],
    notes: "",
  });

  // Fetch booking info
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        // We need to get booking details - let's use the outcomes endpoint with bookingId filter
        // Or we can call events endpoint. For now, let's create a simple fetch
        const response = await fetch(`/api/bookings/${bookingId}`);
        const data = await response.json();
        if (data.success) {
          setBooking(data.data);
          // Pre-fill format based on event type
          if (data.data.event && !data.data.event.startAt) {
            setFormData((prev) => ({ ...prev, eventFormat: "guerilla" }));
          }
        } else {
          setError(data.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load booking");
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  const toggleArrayValue = (
    field: "reactions" | "followups",
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value],
    }));
  };

  const canSubmit = () => {
    return (
      formData.experience !== "" &&
      formData.eventEnv !== "" &&
      formData.eventFormat !== "" &&
      formData.eventIntimacy !== ""
    );
  };

  const handleSubmit = async () => {
    if (!canSubmit()) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/outcomes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId,
          experience: formData.experience,
          reactions: formData.reactions,
          eventEnv: formData.eventEnv,
          eventFormat: formData.eventFormat,
          eventIntimacy: formData.eventIntimacy,
          followups: formData.followups,
          notes: formData.notes || undefined,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save outcome");
    } finally {
      setSubmitting(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Error
  if (error && !booking) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={() => router.back()}
            className="text-brand-400 hover:text-white"
          >
            ← Go back
          </button>
        </div>
      </div>
    );
  }

  // Success
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-brand-950"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            Outcome Saved!
          </h1>
          <p className="text-brand-300 mb-6">
            {booking?.contact.firstName}&apos;s session has been recorded.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => router.back()}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-white/10 text-white hover:bg-white/20 transition-all"
            >
              ← Back to Event
            </button>
            <Link
              href="/admin/events"
              className="px-4 py-2 rounded-lg text-sm font-medium bg-brand-500 text-white hover:bg-brand-600 transition-all"
            >
              All Events
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-brand-950/95 backdrop-blur-sm border-b border-white/5 px-4 py-3">
          <div className="max-w-lg mx-auto flex items-center gap-3">
            <button
              onClick={() => router.back()}
              className="p-2 -ml-2 rounded-lg text-brand-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <svg
                className="w-5 h-5"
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
            </button>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold text-white truncate">
                {booking?.contact.firstName} {booking?.contact.lastName}
              </h1>
              <p className="text-xs text-brand-400 truncate">
                {booking?.contact.email}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
          {/* Experience (Required) */}
          <section>
            <h2 className="text-sm font-semibold text-brand-200 mb-3 flex items-center gap-2">
              <span className="text-base">✨</span>
              Experience Level *
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {EXPERIENCE_CONFIG.map(({ value, label, emoji }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFormData({ ...formData, experience: value })}
                  className={`flex items-center gap-2 p-3 rounded-xl text-left transition-all border ${
                    formData.experience === value
                      ? "bg-emerald-500/20 border-emerald-500/50 shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                      : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                  }`}
                >
                  <span className="text-xl">{emoji}</span>
                  <span
                    className={`text-sm font-medium ${
                      formData.experience === value
                        ? "text-emerald-200"
                        : "text-brand-300"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Reactions (Multi) */}
          <section>
            <h2 className="text-sm font-semibold text-brand-200 mb-3 flex items-center gap-2">
              <span className="text-base">💭</span>
              Reactions
              <span className="text-brand-500 font-normal">(select all)</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {REACTION_CONFIG.map(({ key, label, emoji }) => {
                const isSelected = formData.reactions.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleArrayValue("reactions", key)}
                    className={`flex items-center gap-2 p-3 rounded-xl text-left transition-all border ${
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-500/50"
                        : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                    }`}
                  >
                    <span className="text-lg">{emoji}</span>
                    <span
                      className={`text-sm font-medium ${
                        isSelected ? "text-emerald-200" : "text-brand-300"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Event Context */}
          <section>
            <h2 className="text-sm font-semibold text-brand-200 mb-3 flex items-center gap-2">
              <span className="text-base">📍</span>
              Event Context *
            </h2>

            {/* Environment */}
            <p className="text-xs text-brand-500 mb-2">Environment</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {ENV_CONFIG.map(({ value, label, emoji }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFormData({ ...formData, eventEnv: value })}
                  className={`flex items-center gap-2 p-3 rounded-xl text-left transition-all border ${
                    formData.eventEnv === value
                      ? "bg-brand-500/20 border-brand-500/50"
                      : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                  }`}
                >
                  <span className="text-lg">{emoji}</span>
                  <span
                    className={`text-sm font-medium ${
                      formData.eventEnv === value
                        ? "text-brand-200"
                        : "text-brand-300"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>

            {/* Format */}
            <p className="text-xs text-brand-500 mb-2">Format</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {FORMAT_CONFIG.map(({ value, label, emoji }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, eventFormat: value })
                  }
                  className={`flex items-center gap-2 p-3 rounded-xl text-left transition-all border ${
                    formData.eventFormat === value
                      ? "bg-brand-500/20 border-brand-500/50"
                      : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                  }`}
                >
                  <span className="text-lg">{emoji}</span>
                  <span
                    className={`text-sm font-medium ${
                      formData.eventFormat === value
                        ? "text-brand-200"
                        : "text-brand-300"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>

            {/* Intimacy */}
            <p className="text-xs text-brand-500 mb-2">Intimacy Level</p>
            <div className="grid grid-cols-3 gap-2">
              {INTIMACY_CONFIG.map(({ value, label, emoji }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, eventIntimacy: value })
                  }
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all border ${
                    formData.eventIntimacy === value
                      ? "bg-brand-500/20 border-brand-500/50"
                      : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                  }`}
                >
                  <span className="text-lg">{emoji}</span>
                  <span
                    className={`text-xs font-medium ${
                      formData.eventIntimacy === value
                        ? "text-brand-200"
                        : "text-brand-400"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Follow-ups */}
          <section>
            <h2 className="text-sm font-semibold text-brand-200 mb-3 flex items-center gap-2">
              <span className="text-base">📋</span>
              Follow-up Actions
              <span className="text-brand-500 font-normal">(optional)</span>
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {FOLLOWUP_CONFIG.map(({ key, label, emoji }) => {
                const isSelected = formData.followups.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleArrayValue("followups", key)}
                    className={`flex items-center gap-2 p-3 rounded-xl text-left transition-all border ${
                      isSelected
                        ? "bg-amber-500/20 border-amber-500/50"
                        : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                    }`}
                  >
                    <span className="text-lg">{emoji}</span>
                    <span
                      className={`text-sm font-medium ${
                        isSelected ? "text-amber-200" : "text-brand-300"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Notes */}
          <section>
            <h2 className="text-sm font-semibold text-brand-200 mb-3 flex items-center gap-2">
              <span className="text-base">📝</span>
              Notes
              <span className="text-brand-500 font-normal">(recommended)</span>
            </h2>
            <textarea
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              rows={4}
              placeholder="What stood out? Any specific feedback or observations..."
              className="w-full px-4 py-3 rounded-xl bg-brand-900/50 border border-brand-700/50 text-white placeholder-brand-500 focus:outline-none focus:border-brand-400 resize-none"
            />
          </section>

          {/* Error */}
          {error && (
            <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/30">
              <p className="text-red-300 text-sm text-center">{error}</p>
            </div>
          )}
        </div>

        {/* Sticky Submit */}
        <div className="fixed bottom-0 left-0 right-0 z-20 bg-brand-950/95 backdrop-blur-sm border-t border-white/5 p-4">
          <div className="max-w-lg mx-auto">
            <button
              onClick={handleSubmit}
              disabled={!canSubmit() || submitting}
              className={`w-full py-3.5 px-6 rounded-xl font-bold text-[15px] transition-all ${
                canSubmit() && !submitting
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_4px_20px_rgba(52,211,153,0.3)] hover:shadow-[0_4px_30px_rgba(52,211,153,0.5)] active:scale-[0.99]"
                  : "bg-brand-800/50 text-brand-500 cursor-not-allowed"
              }`}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving...
                </span>
              ) : (
                "Save Outcome"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
