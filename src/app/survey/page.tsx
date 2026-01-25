"use client";

import { useState, useRef, useLayoutEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getAttribution } from "@/lib/utm-tracking";
import { trackSurveyStarted, trackSurveyCompleted, identifyUser } from "@/lib/analytics";

// GHL Field Keys Reference (values are hardcoded in form UI with emojis):
// - contact.reasonsforinterest (CHECKBOX): "Improved sleep quality", "EMF protection", "Stress reduction + relaxation", "Bio-electric grounding", "Immersive sound + vibration experience", "Creating a sleep sanctuary"
// - contact.sleepchallenges (CHECKBOX): "Difficulty falling asleep", "Waking up at night", "High stress or anxiety", "EMF Sensitivity / Tech overload", "I just want deeper, restorative sleep"
// - contact.wellnessbudget (RADIO): "<$499", "$500–$749", "$750–$999", "$1000–$1499", "$1500+"
// - contact.dayonebackinglikelihood (RADIO): "Probably not", "Maybe", "Probably", "Definitely"
// - contact.heardabout_us (RADIO): "Instagram", "TikTok", "Youtube", "Referral / Friend", "Search", "Other"
// - contact.emailpreference (RADIO): "Big announcements only", "Monthly updates", "All updates (I love this stuff!)"
// - contact.countryregion (RADIO): "USA", "Canada", "UK", "EU", "Other"

type FormData = {
  firstName: string;
  [key: string]: string | string[];
};

// VIP Intro Screen - shown before survey
function VipIntroScreen({ onStartSurvey }: { onStartSurvey: () => void }) {
  const topRef = useRef<HTMLDivElement>(null);

  // Force scroll to top when this screen appears
  useLayoutEffect(() => {
    // Use scrollIntoView as primary method
    topRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
    // Fallback methods
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    // Delayed attempt for stubborn mobile browsers
    setTimeout(() => {
      topRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
      window.scrollTo(0, 0);
    }, 100);
  }, []);

  return (
    <div 
      className="min-h-[calc(100dvh-56px)] relative bg-brand-950 flex flex-col"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Scroll anchor */}
      <div ref={topRef} className="absolute top-0 left-0" />
      {/* === BACKGROUND === */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)]" />
      
      {/* Ambient glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)] pointer-events-none" />
      <div className="fixed top-1/3 -left-40 w-[500px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.25)_0%,transparent_60%)] pointer-events-none blur-2xl" />
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.15)_0%,transparent_60%)] pointer-events-none" />

      {/* === CONTENT === */}
      <div className="relative z-10 flex-1 flex flex-col px-5 py-4 pb-32">
        
        {/* TOP: Waitlist Confirmation (compact) */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl
          bg-gradient-to-r from-emerald-500/15 via-emerald-400/10 to-teal-500/15
          border border-emerald-400/30
          shadow-[0_0_20px_rgba(52,211,153,0.1)]
          backdrop-blur-sm
          max-w-sm mx-auto w-full"
          >
          <div className="shrink-0 w-8 h-8 rounded-full 
            bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-500
            flex items-center justify-center
            shadow-[0_0_15px_rgba(52,211,153,0.4)]"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-emerald-300">You&apos;re on the waitlist!</p>
            <p className="text-xs text-emerald-400/70">Check your inbox for confirmation</p>
          </div>
        </div>

        {/* MIDDLE: VIP Benefits - Big & Prominent */}
        <div className="flex-1 flex flex-col justify-center py-4">
          {/* Main Headline */}
          <div className="text-center mb-5">
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold mb-2 tracking-tight leading-tight">
              <span className="text-white">Unlock Exclusive</span>
              <br />
              <span className="bg-gradient-to-r from-brand-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
              VIP Benefits&nbsp;
              </span>
            </h1>
            <p className="text-base text-brand-200/80 font-medium">
              (Complete a quick 1-minute survey)
            </p>
          </div>

          {/* Benefits Cards - Big & Clear - Clickable */}
          <div className="space-y-2.5 max-w-sm mx-auto w-full">
            {/* Benefit 1: Priority Access */}
            <button
              onClick={onStartSurvey}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left
              bg-gradient-to-r from-brand-800/60 to-brand-900/40
              border border-brand-400/20
              shadow-[0_4px_20px_rgba(0,0,0,0.2)]
              hover:border-brand-400/40 hover:shadow-[0_4px_25px_rgba(0,0,0,0.3)] 
              active:scale-[0.98] transition-all"
            >
              <div className="shrink-0 w-11 h-11 rounded-lg
                bg-gradient-to-br from-brand-500/30 to-brand-600/20
                border border-brand-400/30
                flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-white">Priority Access</h3>
                <p className="text-xs text-brand-300/80">First in line when we launch</p>
              </div>
            </button>

            {/* Benefit 2: Early Bird Pricing */}
            <button
              onClick={onStartSurvey}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left
              bg-gradient-to-r from-emerald-500/15 to-teal-500/10
              border border-emerald-400/25
              shadow-[0_4px_20px_rgba(0,0,0,0.2)]
              hover:border-emerald-400/40 hover:shadow-[0_4px_25px_rgba(0,0,0,0.3)]
              active:scale-[0.98] transition-all"
            >
              <div className="shrink-0 w-11 h-11 rounded-lg
                bg-gradient-to-br from-emerald-500/30 to-teal-500/20
                border border-emerald-400/30
                flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-white">Founder Pricing</h3>
                <p className="text-xs text-emerald-300/80">Lock in the lowest price ever</p>
              </div>
            </button>

            {/* Benefit 3: Limited Quantities */}
            <button
              onClick={onStartSurvey}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left
              bg-gradient-to-r from-amber-500/15 to-orange-500/10
              border border-amber-400/25
              shadow-[0_4px_20px_rgba(0,0,0,0.2)]
              hover:border-amber-400/40 hover:shadow-[0_4px_25px_rgba(0,0,0,0.3)]
              active:scale-[0.98] transition-all"
            >
              <div className="shrink-0 w-11 h-11 rounded-lg
                bg-gradient-to-br from-amber-500/30 to-orange-500/20
                border border-amber-400/30
                flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-white">Limited Quantities</h3>
                <p className="text-xs text-amber-300/80">First batch is extremely limited</p>
              </div>
            </button>
          </div>
        </div>

      </div>

      {/* BOTTOM: CTA Button - Fixed to viewport bottom */}
      <div 
        className="fixed bottom-0 left-0 right-0 z-20 px-5 pb-4 pt-2 bg-gradient-to-t from-brand-950 via-brand-950 to-transparent"
        style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom, 16px))' }}
      >
        <div className="max-w-sm mx-auto">
          <button
            onClick={onStartSurvey}
            className="w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300
              bg-gradient-to-r from-brand-500 via-teal-500 to-emerald-500 
              text-white 
              shadow-[0_4px_30px_rgba(52,211,153,0.4),0_0_20px_rgba(99,99,216,0.3)]
              hover:shadow-[0_4px_40px_rgba(52,211,153,0.6),0_0_30px_rgba(99,99,216,0.4)]
              hover:scale-[1.02] active:scale-[0.98]
              relative overflow-hidden group"
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
              -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            
            <span className="relative z-10 flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
              Become a VIP
            </span>
          </button>
          
          <p className="text-center text-xs text-brand-400/60 mt-2">
            Takes less than 60 seconds
          </p>
        </div>
      </div>
    </div>
  );
}

function SurveyContent({ email }: { email: string }) {
  const [showVipIntro, setShowVipIntro] = useState(true);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasTrackedStart = useRef(false);

  // Track survey start when user clicks "Become a VIP"
  const handleStartSurvey = () => {
    setShowVipIntro(false);
    if (email && !hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackSurveyStarted(email);
    }
  };

  // Show VIP intro screen first
  if (showVipIntro) {
    return <VipIntroScreen onStartSurvey={handleStartSurvey} />;
  }

  const handleRadioChange = (fieldKey: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldKey]: value }));
  };

  const handleCheckboxChange = (fieldKey: string, value: string) => {
    setFormData((prev) => {
      const current = (prev[fieldKey] as string[]) || [];
      if (current.includes(value)) {
        return { ...prev, [fieldKey]: current.filter((v) => v !== value) };
      } else {
        return { ...prev, [fieldKey]: [...current, value] };
      }
    });
  };

  // Check if form can be submitted (all required fields filled)
  const canSubmit = () => {
    // Name is required
    if (!formData.firstName.trim()) return false;
    // At least one reason for interest
    const reasons = (formData["contact.reasonsforinterest"] as string[]) || [];
    if (reasons.length === 0) return false;
    // At least one sleep challenge
    const challenges = (formData["contact.sleepchallenges"] as string[]) || [];
    if (challenges.length === 0) return false;
    // Budget is required
    if (!formData["contact.wellnessbudget"]) return false;
    // Backing likelihood is required
    if (!formData["contact.dayonebackinglikelihood"]) return false;
    // Source is required
    if (!formData["contact.heardabout_us"]) return false;
    // Region is required
    if (!formData["contact.countryregion"]) return false;
    return true;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);

    try {
      // Get attribution data (UTM params + click IDs)
      const attribution = getAttribution();

      // Include email from URL params to link to existing contact
      const payload = { ...formData, email, attribution };

      const response = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);

        // PostHog: Track survey completion with bucketed properties
        trackSurveyCompleted({
          contactId: data.contactId,
          email,
          firstName: formData.firstName,
          challenges: formData["contact.sleepchallenges"] as string[] | undefined,
          reasons: formData["contact.reasonsforinterest"] as string[] | undefined,
          budget: formData["contact.wellnessbudget"] as string,
          backingLikelihood: formData["contact.dayonebackinglikelihood"] as string,
        });

        // Re-identify with first name now that we have it
        identifyUser(email, { firstName: formData.firstName });
      } else {
        setError(data.message || "Failed to submit survey");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setSubmitting(false);
    }
  };

  // Success State
  if (submitted) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-brand-950">
        {/* Background */}
        <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.25)_0%,transparent_60%)] pointer-events-none" />
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(125,211,168,0.2)_0%,transparent_60%)] pointer-events-none" />
        <div className="fixed top-1/3 -left-40 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.3)_0%,transparent_60%)] pointer-events-none blur-2xl" />

        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <div className="text-center max-w-lg animate-scale-in">
            {/* VIP Badge */}
            <div className="mb-5">
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider
                bg-gradient-to-r from-emerald-500/25 to-teal-400/20
                border border-emerald-400/40 text-emerald-300
                shadow-[0_0_20px_rgba(125,211,168,0.25)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                You&apos;re In!
              </span>
            </div>

            {/* Success icon */}
            <div
              className="w-20 h-20 mx-auto mb-6 rounded-full 
              bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400
              flex items-center justify-center
              shadow-[0_0_60px_rgba(125,211,168,0.5)]
              animate-pulse"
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

            <h2 className="text-fluid-4xl font-display font-bold mb-3">
              <span className="text-white">Welcome,</span>{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                {formData.firstName}!
              </span>
            </h2>
            <p className="text-lg text-brand-200/90 mb-8 leading-relaxed">
              You&apos;re now on the VIP list. Get ready for exclusive offers,
              early access to new products, and insider updates.
            </p>

            <div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-xl
              bg-gradient-to-r from-brand-700/50 to-brand-800/40 
              border border-brand-400/30
              text-brand-200
              shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
            >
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
              <span>Watch your inbox for VIP perks</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Single scrollable form view
  return (
    <div className="min-h-screen relative bg-brand-950">
      {/* === BACKGROUND === */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)]" />

      {/* === CONTENT === */}
      <div className="relative z-10 pb-24">
        {/* Header with back button */}
        <div className="sticky top-0 z-20 bg-brand-950/90 backdrop-blur-sm border-b border-brand-800/50">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
            <button
              onClick={() => setShowVipIntro(true)}
              className="p-2 -ml-2 rounded-xl text-brand-300 hover:text-white hover:bg-brand-800/50 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex-1 text-center pr-7">
              <h1 className="text-xl font-bold text-white">VIP Survey</h1>
              <p className="text-xs text-brand-400">Complete all fields to become a VIP</p>
            </div>
          </div>
        </div>

        {/* Scrollable Form Content */}
        <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
          
          {/* Section 1: Reasons for Interest - Visual Icons */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">✨</span>
              <h2 className="text-base font-semibold text-brand-200">What draws you to Sound Blanket?</h2>
            </div>
            <p className="text-xs text-brand-500">Tap all that apply</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Better sleep", icon: "😴", value: "Improved sleep quality" },
                { label: "EMF protection", icon: "🛡️", value: "EMF protection" },
                { label: "Stress relief", icon: "🧘", value: "Stress reduction + relaxation" },
                { label: "Grounding", icon: "⚡", value: "Bio-electric grounding" },
                { label: "Sound + vibration", icon: "🔊", value: "Immersive sound + vibration experience" },
                { label: "Sleep sanctuary", icon: "🏠", value: "Creating a sleep sanctuary" },
              ].map(({ label, icon, value }) => {
                const isSelected = ((formData["contact.reasonsforinterest"] as string[]) || []).includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleCheckboxChange("contact.reasonsforinterest", value)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl text-left transition-all border ${
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.02] shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                        : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                    }`}
                  >
                    <span className="text-xl">{icon}</span>
                    <span className={`text-sm font-medium ${isSelected ? "text-emerald-200" : "text-brand-300"}`}>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Sleep Challenges - Visual Icons */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🌙</span>
              <h2 className="text-base font-semibold text-brand-200">What keeps you up at night?</h2>
            </div>
            <p className="text-xs text-brand-500">Tap all that apply</p>
            <div className="grid grid-cols-1 gap-2">
              {[
                { label: "Hard to fall asleep", icon: "🛏️", key: "Difficulty falling asleep" },
                { label: "Waking up at night", icon: "⏰", key: "Waking up at night" },
                { label: "Stress & anxiety", icon: "😰", key: "High stress or anxiety" },
                { label: "EMF / Tech overload", icon: "📱", key: "EMF Sensitivity / Tech overload" },
                { label: "Need deeper sleep", icon: "💤", key: "I just want deeper, restorative sleep" },
              ].map(({ label, icon, key }) => {
                const isSelected = ((formData["contact.sleepchallenges"] as string[]) || []).includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleCheckboxChange("contact.sleepchallenges", key)}
                    className={`flex items-center gap-3 p-3 rounded-xl text-left transition-all border ${
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-500/50 shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                        : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                    }`}
                  >
                    <span className="text-xl">{icon}</span>
                    <span className={`text-sm font-medium ${isSelected ? "text-emerald-200" : "text-brand-300"}`}>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Budget - Visual Scale */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">💰</span>
              <h2 className="text-base font-semibold text-brand-200">Your wellness budget?</h2>
            </div>
            <div className="space-y-2">
              {[
                { label: "Under $500", value: "<$499", dots: 1 },
                { label: "$500 – $749", value: "$500–$749", dots: 2 },
                { label: "$750 – $999", value: "$750–$999", dots: 3 },
                { label: "$1,000 – $1,499", value: "$1000–$1499", dots: 4 },
                { label: "$1,500+", value: "$1500+", dots: 5 },
              ].map(({ label, value, dots }) => {
                const isSelected = formData["contact.wellnessbudget"] === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleRadioChange("contact.wellnessbudget", value)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all border ${
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-500/50 shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                        : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.98]"
                    }`}
                  >
                    <span className={`text-sm font-medium ${isSelected ? "text-emerald-200" : "text-brand-300"}`}>{label}</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-all ${
                            i < dots
                              ? isSelected ? "bg-emerald-400" : "bg-brand-500"
                              : "bg-brand-800"
                          }`}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 4: Day One Backing - Emoji Scale */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🚀</span>
              <h2 className="text-base font-semibold text-brand-200">Will you back us on launch day?</h2>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: "Nope", emoji: "😅", value: "Probably not" },
                { label: "Maybe", emoji: "🤷", value: "Maybe" },
                { label: "Likely", emoji: "👍", value: "Probably" },
                { label: "Yes!", emoji: "🙌", value: "Definitely" },
              ].map(({ label, emoji, value }) => {
                const isSelected = formData["contact.dayonebackinglikelihood"] === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleRadioChange("contact.dayonebackinglikelihood", value)}
                    className={`flex flex-col items-center gap-1 p-2.5 rounded-xl transition-all border ${
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.05] shadow-[0_0_20px_rgba(52,211,153,0.25)]"
                        : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.95]"
                    }`}
                  >
                    <span className="text-xl">{emoji}</span>
                    <span className={`text-[10px] font-medium ${isSelected ? "text-emerald-200" : "text-brand-400"}`}>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 5: How did you find us - Platform Icons */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔍</span>
              <h2 className="text-base font-semibold text-brand-200">How did you find us?</h2>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {/* Instagram */}
              <button
                type="button"
                onClick={() => handleRadioChange("contact.heardabout_us", "Instagram")}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all border ${
                  formData["contact.heardabout_us"] === "Instagram"
                    ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.02] shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                    : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.95]"
                }`}
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span className={`text-xs font-medium ${formData["contact.heardabout_us"] === "Instagram" ? "text-emerald-200" : "text-brand-400"}`}>Instagram</span>
              </button>

              {/* TikTok */}
              <button
                type="button"
                onClick={() => handleRadioChange("contact.heardabout_us", "TikTok")}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all border ${
                  formData["contact.heardabout_us"] === "TikTok"
                    ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.02] shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                    : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.95]"
                }`}
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
                <span className={`text-xs font-medium ${formData["contact.heardabout_us"] === "TikTok" ? "text-emerald-200" : "text-brand-400"}`}>TikTok</span>
              </button>

              {/* YouTube */}
              <button
                type="button"
                onClick={() => handleRadioChange("contact.heardabout_us", "Youtube")}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all border ${
                  formData["contact.heardabout_us"] === "Youtube"
                    ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.02] shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                    : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.95]"
                }`}
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <span className={`text-xs font-medium ${formData["contact.heardabout_us"] === "Youtube" ? "text-emerald-200" : "text-brand-400"}`}>YouTube</span>
              </button>

              {/* Friend */}
              <button
                type="button"
                onClick={() => handleRadioChange("contact.heardabout_us", "Referral / Friend")}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all border ${
                  formData["contact.heardabout_us"] === "Referral / Friend"
                    ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.02] shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                    : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.95]"
                }`}
              >
                <span className="text-xl">👋</span>
                <span className={`text-xs font-medium ${formData["contact.heardabout_us"] === "Referral / Friend" ? "text-emerald-200" : "text-brand-400"}`}>Friend</span>
              </button>

              {/* Search */}
              <button
                type="button"
                onClick={() => handleRadioChange("contact.heardabout_us", "Search")}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all border ${
                  formData["contact.heardabout_us"] === "Search"
                    ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.02] shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                    : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.95]"
                }`}
              >
                <span className="text-xl">🔎</span>
                <span className={`text-xs font-medium ${formData["contact.heardabout_us"] === "Search" ? "text-emerald-200" : "text-brand-400"}`}>Search</span>
              </button>

              {/* Other */}
              <button
                type="button"
                onClick={() => handleRadioChange("contact.heardabout_us", "Other")}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all border ${
                  formData["contact.heardabout_us"] === "Other"
                    ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.02] shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                    : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.95]"
                }`}
              >
                <span className="text-xl">✨</span>
                <span className={`text-xs font-medium ${formData["contact.heardabout_us"] === "Other" ? "text-emerald-200" : "text-brand-400"}`}>Other</span>
              </button>
            </div>
          </div>

          {/* Section 6: Region - Flags */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🌍</span>
              <h2 className="text-base font-semibold text-brand-200">Where should we ship?</h2>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[
                { label: "USA", flag: "🇺🇸", value: "USA" },
                { label: "Canada", flag: "🇨🇦", value: "Canada" },
                { label: "UK", flag: "🇬🇧", value: "UK" },
                { label: "EU", flag: "🇪🇺", value: "EU" },
                { label: "Other", flag: "🌐", value: "Other" },
              ].map(({ label, flag, value }) => {
                const isSelected = formData["contact.countryregion"] === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleRadioChange("contact.countryregion", value)}
                    className={`flex flex-col items-center gap-1 p-2.5 rounded-xl transition-all border ${
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-500/50 scale-[1.05] shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                        : "bg-brand-900/40 border-brand-700/50 hover:border-brand-500 active:scale-[0.95]"
                    }`}
                  >
                    <span className="text-xl">{flag}</span>
                    <span className={`text-[10px] font-medium ${isSelected ? "text-emerald-200" : "text-brand-400"}`}>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 7: Name & Phone (Last - Sunk Cost) */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">👤</span>
              <h2 className="text-base font-semibold text-brand-200">Preferred Name</h2>
            </div>
            
            <div>
              <input
                type="text"
                name="given-name"
                autoComplete="given-name"
                value={formData.firstName}
                onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-brand-900/50 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-emerald-500/50 focus:bg-brand-900/70 transition-all"
                placeholder="(First name is fine)"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-brand-200 mb-1.5">
                📱 Launch Day Text <span className="text-brand-400">(optional)</span>
              </label>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                value={(formData.phone as string) || ""}
                onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-brand-900/50 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-emerald-500/50 focus:bg-brand-900/70 transition-all"
                placeholder="(555) 555-5555"
              />
              <p className="text-xs text-brand-200 mt-1.5">One message when we launch — first chance to order</p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30">
              <p className="text-red-300 text-sm text-center">{error}</p>
            </div>
          )}
        </div>

        {/* Sticky Submit Button */}
        <div className="fixed bottom-0 left-0 right-0 z-20 bg-brand-950/95 backdrop-blur-sm border-t border-brand-800/50 p-4">
          <div className="max-w-lg mx-auto">
            <button
              onClick={handleSubmit}
              disabled={!canSubmit() || submitting}
              className={`w-full py-3.5 px-6 rounded-xl font-bold text-base transition-all ${
                canSubmit()
                  ? "bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-500 text-white shadow-[0_4px_20px_rgba(52,211,153,0.3)] hover:shadow-[0_4px_30px_rgba(52,211,153,0.5)] active:scale-[0.98]"
                  : "bg-brand-800/50 text-brand-500 cursor-not-allowed"
              }`}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Submitting...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Become a VIP
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SurveyPageWrapper() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  return <SurveyContent email={email} />;
}

export default function SurveyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-brand-950 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <SurveyPageWrapper />
    </Suspense>
  );
}
