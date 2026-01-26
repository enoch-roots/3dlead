"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getAttribution } from "@/lib/utm-tracking";
import { trackEmailSubmitted, identifyUser } from "@/lib/analytics";

// Meta Pixel fbq type declaration
declare global {
  interface Window {
    fbq?: (
      action: string,
      event: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  timezone: string;
  notes: string;
};

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  preferredDate: "",
  preferredTime: "",
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
  notes: "",
};

// Available time slots for demo scheduling
const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

function PrivateDemoContent() {
  const searchParams = useSearchParams();
  const prefillEmail = searchParams.get("email") || "";

  const [formData, setFormData] = useState<FormData>({
    ...initialFormData,
    email: prefillEmail,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Basic validation
  const canSubmit = () => {
    return (
      formData.firstName.trim().length >= 2 &&
      formData.lastName.trim().length >= 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
      formData.phone.trim().length >= 10
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit()) return;

    setSubmitting(true);
    setError(null);

    try {
      // Get Facebook cookies for CAPI attribution
      const getCookie = (name: string) => {
        const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
        return match ? match[2] : undefined;
      };

      // Generate unique event ID for deduplication
      const eventId = `demo_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;

      // Get attribution data (UTM params + click IDs)
      const attribution = getAttribution();

      const response = await fetch("/api/private-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          fbc: getCookie("_fbc"),
          fbp: getCookie("_fbp"),
          eventId,
          attribution,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);

        // PostHog: Track submission and identify user
        trackEmailSubmitted("private_demo", formData.email);
        identifyUser(formData.email, {
          firstName: formData.firstName,
          lastName: formData.lastName,
        });

        // Fire Meta Pixel Lead event
        if (typeof window !== "undefined" && window.fbq) {
          window.fbq("track", "Lead", {
            content_name: "Private Demo Request",
            content_category: "private_demo",
            eventID: eventId,
          });
        }
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  // Success state
  if (submitted) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-brand-950">
        {/* Background */}
        <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.25)_0%,transparent_60%)] pointer-events-none" />
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(125,211,168,0.2)_0%,transparent_60%)] pointer-events-none" />

        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <div className="text-center max-w-lg animate-scale-in">
            {/* Success Badge */}
            <div className="mb-5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-500/25 to-teal-400/20 border border-emerald-400/40 text-emerald-300 shadow-[0_0_20px_rgba(125,211,168,0.25)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Demo Requested
              </span>
            </div>

            {/* Success icon */}
            <div
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center shadow-[0_0_60px_rgba(125,211,168,0.5)] animate-pulse"
              style={{ animationDuration: "2s" }}
            >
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

            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
              <span className="text-white">Thank you,</span>{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                {formData.firstName}!
              </span>
            </h2>
            <p className="text-lg text-brand-200/90 mb-8 leading-relaxed">
              We&apos;ve received your private demo request. Our team will reach
              out within 24 hours to confirm your session.
            </p>

            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-700/50 to-brand-800/40 border border-brand-400/30 text-brand-200 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
              <svg
                className="w-5 h-5 text-brand-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>Check your inbox for confirmation</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative bg-brand-950">
      {/* === BACKGROUND === */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)]" />

      {/* Ambient glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)] pointer-events-none" />
      <div className="fixed top-1/3 -left-40 w-[500px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.25)_0%,transparent_60%)] pointer-events-none blur-2xl" />
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.15)_0%,transparent_60%)] pointer-events-none" />

      {/* === CONTENT === */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-brand-500/25 to-teal-400/20 border border-brand-400/40 text-brand-300 shadow-[0_0_20px_rgba(99,99,216,0.25)] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              Exclusive Access
            </span>
            <h1 className="text-3xl md:text-4xl font-display font-extrabold mb-3 tracking-tight">
              <span className="text-white">Schedule a</span>{" "}
              <span className="bg-gradient-to-r from-brand-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                Private Demo
              </span>
            </h1>
            <p className="text-brand-200/80 text-base">
              Experience Sound Blanket firsthand with a personalized
              demonstration.
            </p>
          </div>

          {/* Form Card */}
          <form onSubmit={handleSubmit}>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-brand-800/80 to-brand-900/70 backdrop-blur-md p-6 shadow-[0_8px_50px_rgba(0,0,0,0.4),0_0_80px_rgba(99,99,216,0.1),inset_0_1px_0_rgba(255,255,255,0.08)]">
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(125,211,168,0.5)] to-transparent" />

              <div className="space-y-5">
                {/* Name Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-200 mb-1.5">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      autoComplete="given-name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white font-medium placeholder-brand-400/40 focus:outline-none focus:border-[rgba(125,211,168,0.5)] focus:bg-brand-900/50 focus:shadow-[0_0_0_2px_rgba(125,211,168,0.15)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all"
                      placeholder="John"
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-200 mb-1.5">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      autoComplete="family-name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white font-medium placeholder-brand-400/40 focus:outline-none focus:border-[rgba(125,211,168,0.5)] focus:bg-brand-900/50 focus:shadow-[0_0_0_2px_rgba(125,211,168,0.15)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all"
                      placeholder="Doe"
                      required
                      disabled={submitting}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-brand-200 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white font-medium placeholder-brand-400/40 focus:outline-none focus:border-[rgba(125,211,168,0.5)] focus:bg-brand-900/50 focus:shadow-[0_0_0_2px_rgba(125,211,168,0.15)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all"
                    placeholder="you@example.com"
                    required
                    disabled={submitting}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-brand-200 mb-1.5">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white font-medium placeholder-brand-400/40 focus:outline-none focus:border-[rgba(125,211,168,0.5)] focus:bg-brand-900/50 focus:shadow-[0_0_0_2px_rgba(125,211,168,0.15)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all"
                    placeholder="(555) 555-5555"
                    required
                    disabled={submitting}
                  />
                </div>

                {/* Scheduling Section */}
                <div className="pt-2">
                  <h3 className="text-sm font-semibold text-brand-300 mb-3 flex items-center gap-2">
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
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Scheduling Preferences (Optional)
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-brand-400 mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white font-medium placeholder-brand-400/40 focus:outline-none focus:border-[rgba(125,211,168,0.5)] focus:bg-brand-900/50 focus:shadow-[0_0_0_2px_rgba(125,211,168,0.15)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all"
                        disabled={submitting}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-brand-400 mb-1.5">
                        Preferred Time
                      </label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white font-medium focus:outline-none focus:border-[rgba(125,211,168,0.5)] focus:bg-brand-900/50 focus:shadow-[0_0_0_2px_rgba(125,211,168,0.15)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all"
                        disabled={submitting}
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-brand-200 mb-1.5">
                    Questions or Comments
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white font-medium placeholder-brand-400/40 focus:outline-none focus:border-[rgba(125,211,168,0.5)] focus:bg-brand-900/50 focus:shadow-[0_0_0_2px_rgba(125,211,168,0.15)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all resize-none"
                    placeholder="Anything specific you'd like to see in the demo?"
                    disabled={submitting}
                  />
                </div>

                {/* Error message */}
                {error && (
                  <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/30">
                    <p className="text-red-300 text-sm text-center">{error}</p>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting || !canSubmit()}
                  className={`w-full py-3.5 px-6 rounded-xl font-extrabold text-[15px] transition-all duration-300 relative overflow-hidden group ${
                    canSubmit() && !submitting
                      ? "bg-gradient-to-r from-[#34d399] to-[#6ee7b7] text-brand-950/95 shadow-[0_4px_35px_rgba(52,211,153,0.5),0_0_20px_rgba(52,211,153,0.3)] hover:shadow-[0_4px_45px_rgba(52,211,153,0.7),0_0_30px_rgba(52,211,153,0.4)] hover:scale-[1.02] active:scale-[0.99]"
                      : "bg-[#6ee7b7]/20 text-[#6ee7b7]/50 cursor-not-allowed"
                  }`}
                >
                  {/* Shimmer effect */}
                  {canSubmit() && !submitting && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  )}

                  {submitting ? (
                    <span className="flex items-center justify-center gap-2 relative z-10">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Requesting...
                    </span>
                  ) : (
                    <span className="relative z-10 flex items-center justify-center gap-2">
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
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Request Private Demo
                    </span>
                  )}
                </button>

                {/* Footer */}
                <p className="text-center text-xs text-white/40">
                  By submitting, you agree to be contacted about your demo
                  request.
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function PrivateDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-brand-950 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <PrivateDemoContent />
    </Suspense>
  );
}
