"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Mock event data
const MOCK_EVENT = {
  id: "mock-event-123",
  type: "demo",
  locationName: "Austin Pop-up Demo",
  startAt: new Date().toISOString(),
  endAt: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(), // 2 hours from now
};

export default function MockJoinPage() {
  const router = useRouter();
  const [step, setStep] = useState<"info" | "consent" | "success">("info");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [consents, setConsents] = useState({
    photo: false,
    liability: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("consent");
  };

  const handleConsentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setSubmitting(false);
    setStep("success");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900">
      {/* Mock Mode Banner */}
      <div className="bg-amber-500/20 border-b border-amber-400/30 px-4 py-2">
        <p className="text-center text-sm text-amber-300">
          🧪 <span className="font-semibold">Mock Mode</span> — This is a demo check-in page. No data is saved.
        </p>
      </div>

      <div className="p-6 max-w-md mx-auto">
        {/* Event Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">
            {MOCK_EVENT.locationName}
          </h1>
          <p className="text-brand-400 text-sm">
            Sound Blanket Demo Experience
          </p>
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 text-sm font-medium">Event Active</span>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {["info", "consent", "success"].map((s, i) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  step === s
                    ? "bg-brand-500 text-white"
                    : i < ["info", "consent", "success"].indexOf(step)
                    ? "bg-emerald-500 text-white"
                    : "bg-brand-800 text-brand-500"
                }`}
              >
                {i < ["info", "consent", "success"].indexOf(step) ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              {i < 2 && (
                <div
                  className={`w-12 h-0.5 mx-1 ${
                    i < ["info", "consent", "success"].indexOf(step)
                      ? "bg-emerald-500"
                      : "bg-brand-800"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Contact Info */}
        {step === "info" && (
          <form onSubmit={handleInfoSubmit} className="space-y-4">
            <div className="p-5 rounded-2xl bg-brand-800/50 border border-white/10">
              <h2 className="text-lg font-semibold text-white mb-4">
                Your Information
              </h2>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-brand-300 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-brand-900/50 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-brand-500"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-brand-300 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-brand-900/50 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-brand-500"
                      placeholder="Smith"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-brand-300 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-brand-900/50 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-brand-500"
                    placeholder="jane@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-brand-300 mb-1">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-brand-900/50 border border-white/10 text-white placeholder-brand-500 focus:outline-none focus:border-brand-500"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:shadow-[0_4px_20px_rgba(99,99,216,0.4)] transition-all"
            >
              Continue
            </button>
          </form>
        )}

        {/* Step 2: Consents */}
        {step === "consent" && (
          <form onSubmit={handleConsentSubmit} className="space-y-4">
            <div className="p-5 rounded-2xl bg-brand-800/50 border border-white/10">
              <h2 className="text-lg font-semibold text-white mb-4">
                Consent & Agreements
              </h2>
              <div className="space-y-4">
                <label className="flex items-start gap-3 p-3 rounded-xl bg-brand-900/50 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={consents.photo}
                    onChange={(e) =>
                      setConsents({ ...consents, photo: e.target.checked })
                    }
                    className="mt-0.5 w-5 h-5 rounded border-brand-600 text-brand-500 focus:ring-brand-500 bg-brand-900"
                  />
                  <div>
                    <p className="text-white font-medium">Photo/Video Consent</p>
                    <p className="text-sm text-brand-400 mt-0.5">
                      I consent to photos/videos being taken during the demo for marketing purposes.
                    </p>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-3 rounded-xl bg-brand-900/50 cursor-pointer group">
                  <input
                    type="checkbox"
                    required
                    checked={consents.liability}
                    onChange={(e) =>
                      setConsents({ ...consents, liability: e.target.checked })
                    }
                    className="mt-0.5 w-5 h-5 rounded border-brand-600 text-brand-500 focus:ring-brand-500 bg-brand-900"
                  />
                  <div>
                    <p className="text-white font-medium">
                      Liability Waiver *
                    </p>
                    <p className="text-sm text-brand-400 mt-0.5">
                      I understand and accept the terms of participation in this demo session.
                    </p>
                  </div>
                </label>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep("info")}
                className="flex-1 py-3.5 rounded-xl font-semibold text-brand-300 bg-brand-800/50 border border-white/10 hover:bg-brand-800 transition-all"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting || !consents.liability}
                className="flex-1 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-[0_4px_20px_rgba(52,211,153,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Checking in...
                  </span>
                ) : (
                  "Complete Check-In"
                )}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Success */}
        {step === "success" && (
          <div className="text-center">
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 mb-6">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                You&apos;re Checked In!
              </h2>
              <p className="text-emerald-300">
                Welcome, {formData.firstName}! Your demo session is ready.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-brand-800/50 border border-white/10 mb-6">
              <p className="text-brand-300 text-sm">
                A staff member will guide you to the demo area shortly.
              </p>
            </div>

            {/* Mock Mode Actions */}
            <div className="space-y-3">
              <button
                onClick={() => router.push("/admin/outcome/mock-booking-123?mock=true")}
                className="w-full py-3 rounded-xl font-medium text-amber-300 bg-amber-500/10 border border-amber-400/30 hover:bg-amber-500/20 transition-all"
              >
                🧪 Continue to Mock Outcome Form →
              </button>
              <button
                onClick={() => {
                  setStep("info");
                  setFormData({ firstName: "", lastName: "", email: "", phone: "" });
                  setConsents({ photo: false, liability: false });
                }}
                className="w-full py-3 rounded-xl font-medium text-brand-300 bg-brand-800/50 border border-white/10 hover:bg-brand-800 transition-all"
              >
                Reset & Try Again
              </button>
              <button
                onClick={() => router.push("/admin")}
                className="w-full py-3 rounded-xl font-medium text-brand-400 hover:text-brand-300 transition-all"
              >
                ← Back to Admin
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
