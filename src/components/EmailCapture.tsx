"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { getAttribution } from "@/lib/utm-tracking";
import { trackEmailSubmitted, identifyUser, observeCTAVisibility } from "@/lib/analytics";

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

interface EmailCaptureProps {
  /** Display variant */
  variant?: "inline" | "modal";
  /** Redirect to survey after capture */
  redirectToSurvey?: boolean;
  /** Custom redirect URL (overrides redirectToSurvey) */
  redirectUrl?: string;
  /** Callback after successful submission */
  onSuccess?: (email: string) => void;
  /** Callback on error */
  onError?: (error: string) => void;
  /** Hide the header (useful when section already has its own heading) */
  hideHeader?: boolean;
  /** Analytics source for tracking where the form was submitted from */
  analyticsSource?: "hero" | "bottom_cta" | "modal" | "nav";
}

export default function EmailCapture({
  variant = "inline",
  redirectToSurvey = true,
  redirectUrl,
  onSuccess,
  onError,
  hideHeader = false,
  analyticsSource = "hero",
}: EmailCaptureProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const ctaRef = useRef<HTMLButtonElement>(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidEmail = emailRegex.test(email);

  // Track when CTA becomes visible
  useEffect(() => {
    return observeCTAVisibility(ctaRef.current, analyticsSource, "Get Launch Updates");
  }, [analyticsSource]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setSubmitting(false);
      return;
    }

    try {
      // Get Facebook cookies for CAPI attribution
      const getCookie = (name: string) => {
        const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
        return match ? match[2] : undefined;
      };

      // Generate unique event ID for deduplication (same ID sent to both Pixel + CAPI)
      const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;

      // Get attribution data (UTM params + click IDs)
      const attribution = getAttribution();

      const response = await fetch("/api/email-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: "Email Capture",
          tags: ["early-access", "interested"],
          fbc: getCookie("_fbc"), // Facebook click ID
          fbp: getCookie("_fbp"), // Facebook browser ID
          eventId, // For CAPI deduplication
          attribution, // UTM params + click IDs for GHL
          pageSubmittedFrom: window.location.pathname, // Page where form was submitted
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        onSuccess?.(email);

        // PostHog: Track email submission and identify user
        trackEmailSubmitted(analyticsSource, email);
        identifyUser(email);

        // Fire Meta Pixel Lead event (browser-side) with same eventID for dedup
        if (typeof window !== "undefined" && window.fbq) {
          window.fbq("track", "Lead", {
            content_name: "Sound Blanket Early Access",
            content_category: "email_waitlist",
            eventID: eventId, // Must match CAPI event_id for deduplication
          });
        }

        // Blur any focused input to close mobile keyboard before navigation
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }

        if (redirectUrl) {
          router.push(redirectUrl, { scroll: true });
        } else if (redirectToSurvey) {
          router.push(`/survey?email=${encodeURIComponent(email)}`, { scroll: true });
        }
      } else {
        const errorMsg =
          data.message || "Something went wrong. Please try again.";
        setError(errorMsg);
        onError?.(errorMsg);
      }
    } catch {
      const errorMsg = "Network error. Please check your connection.";
      setError(errorMsg);
      onError?.(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  // Success state (only shown if not redirecting)
  if (success && !redirectToSurvey && !redirectUrl) {
    return (
      <div className="text-center py-6">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center shadow-[0_0_40px_rgba(125,211,168,0.4)]">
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
        <h3 className="text-xl font-display font-bold text-white mb-2">
          You&apos;re on the list!
        </h3>
        <p className="text-brand-200">
          Check your inbox for a confirmation email.
        </p>
      </div>
    );
  }

  const isModal = variant === "modal";

  return (
    <div className={isModal ? "" : "w-full max-w-md mx-auto"}>
      {/* Header */}
      {!hideHeader && (
        <div className={`text-center mb-4`}>
          <h3 className="font-display font-extrabold mb-1 text-[22px] md:text-2xl">
            <span className="text-white">Create a </span>
            <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
              Sleep Sanctuary
            </span>
          </h3>
          <p className="text-sm text-white/85 font-semibold tracking-wide">
            No headphones. No subscriptions. Just unwind.
          </p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div
          className={`relative rounded-2xl overflow-hidden border shadow-[0_8px_50px_rgba(0,0,0,0.4),0_0_80px_rgba(99,99,216,0.1),inset_0_1px_0_rgba(255,255,255,0.08)] ${
            isModal
              ? "bg-gradient-to-b from-brand-800 to-brand-900 border-white/10 p-4"
              : "bg-gradient-to-b from-brand-800/80 to-brand-900/70 border-white/15 backdrop-blur-md p-4"
          }`}
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(125,211,168,0.5)] to-transparent" />

          <div className="space-y-1">
            {/* Subheadline label */}
            <div className="text-center mb-2">
              <label className="text-sm font-semibold bg-gradient-to-r from-brand-200 to-brand-300 bg-clip-text text-transparent">
                Join the waitlist for exclusive founder pricing.
              </label>
            </div>

            {/* Email input */}
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-brand-950/70 border border-white/10 text-white font-medium placeholder-brand-400/40 focus:outline-none focus:border-[rgba(125,211,168,0.5)] focus:bg-brand-900/50 focus:shadow-[0_0_0_2px_rgba(125,211,168,0.15)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all"
              placeholder="you@example.com"
              required
              disabled={submitting}
            />

            {/* Error message */}
            {error && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/30">
                <p className="text-red-300 text-sm text-center">{error}</p>
              </div>
            )}

            {/* Submit button */}
            <button
              ref={ctaRef}
              type="submit"
              disabled={submitting || !isValidEmail}
              className={`w-full py-3.5 px-6 rounded-xl font-extrabold text-[15px] transition-all duration-300 relative overflow-hidden group
                ${
                  isValidEmail && !submitting
                    ? "bg-gradient-to-r from-[#34d399] to-[#6ee7b7] text-brand-950/95 shadow-[0_4px_35px_rgba(52,211,153,0.5),0_0_20px_rgba(52,211,153,0.3)] hover:shadow-[0_4px_45px_rgba(52,211,153,0.7),0_0_30px_rgba(52,211,153,0.4)] hover:scale-[1.02] active:scale-[0.99]"
                    : "bg-[#6ee7b7]/20 text-[#6ee7b7]/50 cursor-not-allowed"
                }`}
            >
              {/* Shimmer effect */}
              {isValidEmail && !submitting && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              )}

              {submitting ? (
                <span className="flex items-center justify-center gap-2 relative z-10">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Joining...
                </span>
              ) : (
                <span className="relative z-10">
                  Get Launch Updates →
                </span>
              )}
            </button>

            {/* Footer badges */}
            <div className="pt-3 space-y-2">
              <p className="text-center text-xs">
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent font-medium">
                  Limited availability
                </span>
                <span className="text-white/30 mx-2">•</span>
                <span className="bg-gradient-to-r from-[#5ab88a] to-[#7dd3a8] bg-clip-text text-transparent font-medium">
                  Launching soon
                </span>
              </p>
              <p className="text-center text-[11px] text-white/40">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
