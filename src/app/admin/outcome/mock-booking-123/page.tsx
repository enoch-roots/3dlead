"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const EXPERIENCE_OPTIONS = [
  { value: "not_tried", label: "Didn't Try", emoji: "🚫" },
  { value: "demo_short", label: "Short Demo", emoji: "⚡" },
  { value: "full_session", label: "Full Session", emoji: "✨" },
  { value: "repeat", label: "Repeat Visitor", emoji: "🔄" },
];

const REACTION_OPTIONS = [
  { value: "deep_relaxation", label: "Deep Relaxation", emoji: "😌" },
  { value: "emotional_release", label: "Emotional Release", emoji: "🥹" },
  { value: "energized", label: "Energized", emoji: "⚡" },
  { value: "sleepy", label: "Sleepy", emoji: "😴" },
  { value: "curious_but_unsure", label: "Curious but Unsure", emoji: "🤔" },
  { value: "overstimulated", label: "Overstimulated", emoji: "😵" },
];

const FOLLOWUP_OPTIONS = [
  { value: "requested_info", label: "Wants Info", emoji: "📧" },
  { value: "requested_pricing", label: "Wants Pricing", emoji: "💰" },
  { value: "requested_booking", label: "Wants to Book", emoji: "📅" },
  { value: "needs_partner_approval", label: "Needs Partner OK", emoji: "👫" },
  { value: "needs_time", label: "Needs Time", emoji: "⏳" },
  { value: "needs_longer_session", label: "Wants Longer Session", emoji: "🕐" },
  { value: "keep_warm", label: "Keep Warm", emoji: "🔥" },
  { value: "not_a_fit", label: "Not a Fit", emoji: "❌" },
];

const EVENT_ENV_OPTIONS = [
  { value: "public", label: "Public Event" },
  { value: "private", label: "Private Demo" },
];

const EVENT_FORMAT_OPTIONS = [
  { value: "guerilla", label: "Guerilla (Pop-up)" },
  { value: "scheduled", label: "Scheduled" },
  { value: "group", label: "Group Session" },
  { value: "solo", label: "Solo Session" },
];

const EVENT_INTIMACY_OPTIONS = [
  { value: "low", label: "Low (Busy/Noisy)" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High (Quiet/Private)" },
];

export default function MockOutcomePage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    experience: "",
    reactions: [] as string[],
    eventEnv: "public",
    eventFormat: "guerilla",
    eventIntimacy: "medium",
    followups: [] as string[],
    notes: "",
  });

  const toggleReaction = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      reactions: prev.reactions.includes(value)
        ? prev.reactions.filter((r) => r !== value)
        : [...prev.reactions, value],
    }));
  };

  const toggleFollowup = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      followups: prev.followups.includes(value)
        ? prev.followups.filter((f) => f !== value)
        : [...prev.followups, value],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900 p-6">
        {/* Mock Mode Banner */}
        <div className="fixed top-0 left-0 right-0 bg-amber-500/20 border-b border-amber-400/30 px-4 py-2 z-50">
          <p className="text-center text-sm text-amber-300">
            🧪 <span className="font-semibold">Mock Mode</span> — This outcome form is simulated. No data is saved.
          </p>
        </div>

        <div className="max-w-md mx-auto pt-12">
          <div className="text-center">
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 mb-6">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Outcome Recorded!
              </h2>
              <p className="text-emerald-300">
                Demo outcome has been logged successfully.
              </p>
            </div>

            {/* Summary */}
            <div className="p-4 rounded-xl bg-brand-800/50 border border-white/10 mb-6 text-left">
              <h3 className="font-semibold text-white mb-3">Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-brand-400">Experience:</span>
                  <span className="text-white">{formData.experience.replace("_", " ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-400">Reactions:</span>
                  <span className="text-white">{formData.reactions.length || "None"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-400">Follow-ups:</span>
                  <span className="text-amber-300 font-medium">{formData.followups.length || "None"}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              {formData.followups.length > 0 && (
                <button
                  onClick={() => router.push("/admin/followups")}
                  className="w-full py-3 rounded-xl font-medium text-amber-300 bg-amber-500/10 border border-amber-400/30 hover:bg-amber-500/20 transition-all"
                >
                  🧪 View in Follow-up Queue →
                </button>
              )}
              <button
                onClick={() => router.push("/e/mock/join")}
                className="w-full py-3 rounded-xl font-medium text-brand-300 bg-brand-800/50 border border-white/10 hover:bg-brand-800 transition-all"
              >
                ← Start New Mock Check-In
              </button>
              <button
                onClick={() => router.push("/admin")}
                className="w-full py-3 rounded-xl font-medium text-brand-400 hover:text-brand-300 transition-all"
              >
                Back to Admin Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900 pb-20">
      {/* Mock Mode Banner */}
      <div className="sticky top-0 bg-amber-500/20 border-b border-amber-400/30 px-4 py-2 z-50">
        <p className="text-center text-sm text-amber-300">
          🧪 <span className="font-semibold">Mock Mode</span> — This outcome form is simulated. No data is saved.
        </p>
      </div>

      <div className="p-6 max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">
            Record Demo Outcome
          </h1>
          <p className="text-brand-400 text-sm">
            Mock Contact — Austin Pop-up Demo
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Experience */}
          <div className="p-5 rounded-2xl bg-brand-800/50 border border-white/10">
            <h2 className="text-lg font-semibold text-white mb-4">
              Experience Level *
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {EXPERIENCE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, experience: opt.value })}
                  className={`p-3 rounded-xl text-left transition-all ${
                    formData.experience === opt.value
                      ? "bg-brand-500/30 border-2 border-brand-500"
                      : "bg-brand-900/50 border border-white/10 hover:border-white/20"
                  }`}
                >
                  <span className="text-lg mr-2">{opt.emoji}</span>
                  <span className="text-white text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reactions */}
          <div className="p-5 rounded-2xl bg-brand-800/50 border border-white/10">
            <h2 className="text-lg font-semibold text-white mb-4">
              Reactions Observed
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {REACTION_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => toggleReaction(opt.value)}
                  className={`p-3 rounded-xl text-left transition-all ${
                    formData.reactions.includes(opt.value)
                      ? "bg-emerald-500/20 border-2 border-emerald-500"
                      : "bg-brand-900/50 border border-white/10 hover:border-white/20"
                  }`}
                >
                  <span className="text-lg mr-2">{opt.emoji}</span>
                  <span className="text-white text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Event Context */}
          <div className="p-5 rounded-2xl bg-brand-800/50 border border-white/10">
            <h2 className="text-lg font-semibold text-white mb-4">
              Event Context
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-brand-300 mb-2">Environment</label>
                <div className="flex gap-2">
                  {EVENT_ENV_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, eventEnv: opt.value })}
                      className={`flex-1 p-2.5 rounded-lg text-sm font-medium transition-all ${
                        formData.eventEnv === opt.value
                          ? "bg-brand-500/30 border border-brand-500 text-white"
                          : "bg-brand-900/50 border border-white/10 text-brand-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm text-brand-300 mb-2">Format</label>
                <div className="grid grid-cols-2 gap-2">
                  {EVENT_FORMAT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, eventFormat: opt.value })}
                      className={`p-2.5 rounded-lg text-sm font-medium transition-all ${
                        formData.eventFormat === opt.value
                          ? "bg-brand-500/30 border border-brand-500 text-white"
                          : "bg-brand-900/50 border border-white/10 text-brand-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm text-brand-300 mb-2">Intimacy Level</label>
                <div className="flex gap-2">
                  {EVENT_INTIMACY_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, eventIntimacy: opt.value })}
                      className={`flex-1 p-2.5 rounded-lg text-xs font-medium transition-all ${
                        formData.eventIntimacy === opt.value
                          ? "bg-brand-500/30 border border-brand-500 text-white"
                          : "bg-brand-900/50 border border-white/10 text-brand-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Follow-ups */}
          <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
            <h2 className="text-lg font-semibold text-amber-300 mb-4">
              Follow-up Actions
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {FOLLOWUP_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => toggleFollowup(opt.value)}
                  className={`p-3 rounded-xl text-left transition-all ${
                    formData.followups.includes(opt.value)
                      ? "bg-amber-500/20 border-2 border-amber-500"
                      : "bg-brand-900/50 border border-white/10 hover:border-amber-500/30"
                  }`}
                >
                  <span className="text-lg mr-2">{opt.emoji}</span>
                  <span className="text-white text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="p-5 rounded-2xl bg-brand-800/50 border border-white/10">
            <h2 className="text-lg font-semibold text-white mb-4">
              Staff Notes
            </h2>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full px-3 py-2.5 rounded-xl bg-brand-900/50 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-brand-500 resize-none"
              placeholder="Any additional observations or notes..."
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting || !formData.experience}
            className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-[0_4px_20px_rgba(52,211,153,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </span>
            ) : (
              "Submit Outcome"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
