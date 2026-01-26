"use client";

import { useState, useEffect, use, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getAttribution } from "@/lib/utm-tracking";

interface EventInfo {
  id: string;
  type: string;
  startAt: string | null;
  locationName: string | null;
}

function JoinEventContent({ eventId }: { eventId: string }) {
  const searchParams = useSearchParams();
  
  const [event, setEvent] = useState<EventInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: searchParams.get("email") || "",
    phone: "",
    consentPhoto: false,
    consentLiability: false,
  });

  // Fetch event info on mount
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`/api/events/${eventId}`);
        const data = await response.json();
        if (data.success) {
          setEvent(data.data);
        } else {
          setError(data.message || "Event not found");
        }
      } catch {
        setError("Failed to load event");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const canSubmit = () => {
    return (
      formData.firstName.trim().length >= 1 &&
      formData.lastName.trim().length >= 1 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
      formData.consentLiability
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit()) return;

    setSubmitting(true);
    setError(null);

    try {
      const attribution = getAttribution();

      const response = await fetch(`/api/events/${eventId}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          utmSource: attribution.utm_source,
          utmMedium: attribution.utm_medium,
          utmCampaign: attribution.utm_campaign,
          utmContent: attribution.utm_content,
          utmTerm: attribution.utm_term,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.message || "Failed to join event");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Error state (event not found)
  if (error && !event) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-white mb-2">Event Not Found</h1>
          <p className="text-brand-400">{error}</p>
        </div>
      </div>
    );
  }

  // Success state
  if (submitted) {
    const isGuerilla = !event?.startAt;
    return (
      <div className="min-h-screen relative bg-brand-950">
        <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(125,211,168,0.2)_0%,transparent_60%)] pointer-events-none" />

        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center shadow-[0_0_60px_rgba(125,211,168,0.5)]">
              <svg
                className="w-10 h-10 text-brand-950"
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

            <h1 className="text-3xl font-display font-bold text-white mb-3">
              You&apos;re {isGuerilla ? "Checked In" : "Signed Up"}!
            </h1>
            <p className="text-lg text-brand-200/90 mb-6">
              {isGuerilla
                ? "Thanks for joining! Get ready for an amazing experience."
                : "We've confirmed your spot. See you there!"}
            </p>

            {event?.locationName && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-800/50 border border-brand-700/50 text-brand-300">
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
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {event.locationName}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Form state
  const isGuerilla = !event?.startAt;

  return (
    <div className="min-h-screen relative bg-brand-950">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)]" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <span
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
                isGuerilla
                  ? "bg-gradient-to-r from-amber-500/25 to-orange-400/20 border border-amber-400/40 text-amber-300"
                  : "bg-gradient-to-r from-brand-500/25 to-teal-400/20 border border-brand-400/40 text-brand-300"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                  isGuerilla ? "bg-amber-400" : "bg-brand-400"
                }`}
              />
              {isGuerilla ? "Live Demo" : "Scheduled Demo"}
            </span>

            <h1 className="text-3xl font-display font-extrabold mb-2 text-white">
              {isGuerilla ? "Join the Experience" : "Confirm Your Spot"}
            </h1>

            {event?.locationName && (
              <p className="text-brand-300 flex items-center justify-center gap-1">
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
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                </svg>
                {event.locationName}
              </p>
            )}

            {event?.startAt && (
              <p className="text-brand-400 text-sm mt-1">
                {new Date(event.startAt).toLocaleString()}
              </p>
            )}
          </div>

          {/* Form Card */}
          <form onSubmit={handleSubmit}>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-brand-800/80 to-brand-900/70 backdrop-blur-md p-6 shadow-[0_8px_50px_rgba(0,0,0,0.4)]">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(125,211,168,0.5)] to-transparent" />

              <div className="space-y-4">
                {/* Name Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-brand-200 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      autoComplete="given-name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                      placeholder="John"
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-200 mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      autoComplete="family-name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                      placeholder="Doe"
                      required
                      disabled={submitting}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-brand-200 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                    placeholder="you@example.com"
                    required
                    disabled={submitting}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-brand-200 mb-1">
                    Phone{" "}
                    <span className="text-brand-500 font-normal">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                    placeholder="(555) 555-5555"
                    disabled={submitting}
                  />
                </div>

                {/* Consents */}
                <div className="space-y-3 pt-2">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="consentLiability"
                      checked={formData.consentLiability}
                      onChange={handleInputChange}
                      className="mt-0.5 w-5 h-5 rounded border-2 border-brand-600 bg-brand-950 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0 cursor-pointer"
                      disabled={submitting}
                    />
                    <span className="text-sm text-brand-300 group-hover:text-brand-200 transition-colors">
                      I understand this is a wellness experience and I
                      participate at my own risk. *
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="consentPhoto"
                      checked={formData.consentPhoto}
                      onChange={handleInputChange}
                      className="mt-0.5 w-5 h-5 rounded border-2 border-brand-600 bg-brand-950 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0 cursor-pointer"
                      disabled={submitting}
                    />
                    <span className="text-sm text-brand-300 group-hover:text-brand-200 transition-colors">
                      I consent to photos/videos for marketing purposes.
                    </span>
                  </label>
                </div>

                {/* Error */}
                {error && (
                  <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/30">
                    <p className="text-red-300 text-sm text-center">{error}</p>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting || !canSubmit()}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-[15px] transition-all duration-300 ${
                    canSubmit() && !submitting
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_4px_30px_rgba(52,211,153,0.4)] hover:shadow-[0_4px_40px_rgba(52,211,153,0.6)] hover:scale-[1.02] active:scale-[0.99]"
                      : "bg-emerald-500/20 text-emerald-300/50 cursor-not-allowed"
                  }`}
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {isGuerilla ? "Checking In..." : "Signing Up..."}
                    </span>
                  ) : isGuerilla ? (
                    "Check In Now"
                  ) : (
                    "Confirm My Spot"
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function JoinEventPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const resolvedParams = use(params);
  
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-brand-950 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <JoinEventContent eventId={resolvedParams.eventId} />
    </Suspense>
  );
}
