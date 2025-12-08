"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface EmailCaptureProps {
  /** Redirect to survey after capture */
  redirectToSurvey?: boolean;
  /** Custom redirect URL (overrides redirectToSurvey) */
  redirectUrl?: string;
  /** Callback after successful submission */
  onSuccess?: (email: string) => void;
  /** Callback on error */
  onError?: (error: string) => void;
  /** Custom headline */
  headline?: string;
  /** Custom subheadline */
  subheadline?: string;
  /** Custom button text */
  buttonText?: string;
  /** Badge text (set to empty string to hide) */
  badgeText?: string;
  /** Show in compact mode (less padding, smaller text) */
  compact?: boolean;
  /** Minimal mode - no header, no inner box (for modals) */
  minimal?: boolean;
  /** Tagline text (shown below subheadline in compact mode) */
  tagline?: string;
  /** Show microcopy below button */
  showMicrocopy?: boolean;
}

export default function EmailCapture({
  redirectToSurvey = true,
  redirectUrl,
  onSuccess,
  onError,
  headline = "Sleep Better Every Night",
  subheadline = "Join thousands discovering the future of restorative sleep",
  buttonText = "Get Early Access",
  badgeText = "Limited Early Access",
  compact = false,
  minimal = false,
  tagline,
  showMicrocopy = false,
}: EmailCaptureProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidEmail = emailRegex.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/email-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: "Email Capture",
          tags: ["early-access", "interested"],
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        onSuccess?.(email);

        // Handle redirect
        if (redirectUrl) {
          router.push(redirectUrl);
        } else if (redirectToSurvey) {
          router.push(`/survey?email=${encodeURIComponent(email)}`);
        }
      } else {
        const errorMsg = data.message || "Something went wrong. Please try again.";
        setError(errorMsg);
        onError?.(errorMsg);
      }
    } catch (err) {
      const errorMsg = "Network error. Please check your connection.";
      setError(errorMsg);
      onError?.(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  // Success state
  if (success && !redirectToSurvey && !redirectUrl) {
    return (
      <div className={`text-center ${compact ? "py-4" : "py-8"}`}>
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

  return (
    <div className={compact ? "" : "w-full max-w-md mx-auto"}>
      {/* Header - hidden in minimal mode */}
      {!compact && !minimal && (
        <div className="text-center mb-6">
          {badgeText && (
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-brand-600/30 to-brand-400/20 border border-brand-400/40 text-brand-300 shadow-[0_0_20px_rgba(99,99,216,0.2)]">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
                {badgeText}
              </span>
            </div>
          )}
          <h2 className="text-fluid-3xl font-display font-bold mb-2">
            <span className="text-white">{headline.split(" ").slice(0, -1).join(" ")}</span>{" "}
            <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
              {headline.split(" ").slice(-1)}
            </span>
          </h2>
          <p className="text-brand-200">{subheadline}</p>
        </div>
      )}

      {/* Minimal header - just subheadline */}
      {minimal && subheadline && (
        <p className="text-brand-200 text-center mb-4">{subheadline}</p>
      )}

      {/* Compact header */}
      {compact && (
        <div className="mb-4 text-center">
          <h3 className="text-lg font-display font-bold mb-1">
            <span className="text-white">Sleep Better </span>
            <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">Every Night</span>
          </h3>
          {tagline && (
            <p className="text-sm text-white/70 font-medium tracking-wide">{tagline}</p>
          )}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div
          className={`relative ${
            minimal 
              ? "" 
              : "rounded-2xl overflow-hidden bg-gradient-to-b from-brand-800/70 to-brand-900/50 border border-white/10 shadow-[0_4px_40px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm"
          } ${
            compact ? "p-4" : minimal ? "" : "p-6"
          }`}
        >
          {!minimal && (
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(125,211,168,0.5)] to-transparent" />
          )}

          <div className={compact ? "space-y-3" : "space-y-4"}>
            <div>
              {compact && subheadline ? (
                <div className="text-center mb-2">
                  <label className="text-sm font-semibold bg-gradient-to-r from-brand-200 to-brand-300 bg-clip-text text-transparent">
                    {subheadline}
                  </label>
                </div>
              ) : (
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold bg-gradient-to-r from-brand-200 to-brand-300 bg-clip-text text-transparent">
                    Email Address
                  </label>
                  {badgeText && !minimal && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[rgba(125,211,168,0.15)] border border-[rgba(125,211,168,0.4)] text-[#7dd3a8] whitespace-nowrap">
                      <span className="w-1 h-1 rounded-full bg-[#7dd3a8] animate-pulse" />
                      {badgeText}
                    </span>
                  )}
                </div>
              )}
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
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/30">
                <p className="text-red-300 text-sm text-center">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !isValidEmail}
              className={`w-full py-3.5 px-6 rounded-xl font-bold transition-all duration-300 relative overflow-hidden group
                ${
                  isValidEmail && !submitting
                    ? "bg-gradient-to-r from-[#5ab88a] to-[#7dd3a8] text-brand-950 shadow-[0_4px_30px_rgba(125,211,168,0.4)] hover:shadow-[0_4px_40px_rgba(125,211,168,0.6)] hover:scale-[1.02] active:scale-[0.99]"
                    : "bg-[#7dd3a8]/20 text-[#7dd3a8]/40 cursor-not-allowed"
                }`}
            >
              {/* Shimmer */}
              {isValidEmail && !submitting && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              )}

              {submitting ? (
                <span className="flex items-center justify-center gap-2 relative z-10">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Joining...
                </span>
              ) : (
                <span className="relative z-10 font-extrabold">{buttonText}</span>
              )}
            </button>

            {/* Below button: availability + microcopy */}
            {compact && (
              <div className="pt-3 space-y-2">
                {/* Availability badges */}
                <p className="text-center text-xs">
                  <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent font-medium">
                    Limited availability
                  </span>
                  <span className="text-white/30 mx-2">•</span>
                  <span className="bg-gradient-to-r from-[#5ab88a] to-[#7dd3a8] bg-clip-text text-transparent font-medium">
                    Launching soon
                  </span>
                </p>
                {/* Microcopy */}
                {showMicrocopy && (
                  <p className="text-center text-[11px] text-white/40">
                    No spam. Unsubscribe anytime.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Trust indicators */}
      {!compact && (
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-brand-400/60">
          <span className="flex items-center gap-1">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            Secure
          </span>
          <span>•</span>
          <span>No spam, ever</span>
          <span>•</span>
          <span>Unsubscribe anytime</span>
        </div>
      )}
    </div>
  );
}

