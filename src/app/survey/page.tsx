"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getAttribution } from "@/lib/utm-tracking";
import { trackSurveyStarted, trackSurveyCompleted, identifyUser } from "@/lib/analytics";

// Survey steps configuration
// Step 0: Name + Interest Level (combined)
// Steps 1-7: Individual questions
// Final: Success state
const surveySteps = [
  {
    id: "name-interest",
    title: "Become a VIP",
    subtitle: "Unlock exclusive offers & early access",
    fields: ["name", "contact.ksinterestlevel"],
  },
  {
    id: "reasons",
    title: "Your Interest",
    subtitle: "What draws you to our technology?",
    fieldKey: "contact.reasonsforinterest",
    dataType: "CHECKBOX",
    options: [
      "Improved sleep quality",
      "EMF protection",
      "Stress reduction + relaxation",
      "Bio-electric grounding",
      "Immersive sound + vibration experience",
      "Creating a sleep sanctuary",
    ],
  },
  {
    id: "sleep-challenges",
    title: "Your Challenges",
    subtitle: "What are you struggling with?",
    fieldKey: "contact.sleepchallenges",
    dataType: "CHECKBOX",
    options: [
      "Difficulty falling asleep",
      "Waking up at night",
      "High stress or anxiety",
      "EMF Sensitivity / Tech overload",
      "I just want deeper, restorative sleep",
    ],
  },
  {
    id: "budget",
    title: "Your Wellness Budget",
    subtitle: "What are you comfortable investing in a sleep solution?",
    fieldKey: "contact.wellnessbudget",
    dataType: "RADIO",
    options: ["<$499", "$500–$749", "$750–$999", "$1000–$1499", "$1500+"],
  },
  {
    id: "backing",
    title: "Launch Support",
    subtitle: "Will you back us on day one?",
    fieldKey: "contact.dayonebackinglikelihood",
    dataType: "RADIO",
    options: ["Probably not", "Maybe", "Probably", "Definitely"],
  },
  {
    id: "source",
    title: "Your Discovery",
    subtitle: "How did you find us?",
    fieldKey: "contact.heardabout_us",
    dataType: "RADIO",
    options: [
      "Instagram",
      "TikTok",
      "Youtube",
      "Referral / Friend",
      "Search",
      "Other",
    ],
  },
  {
    id: "email-pref",
    title: "Stay Connected",
    subtitle: "How often should we reach out?",
    fieldKey: "contact.emailpreference",
    dataType: "RADIO",
    options: [
      "Big announcements only",
      "Monthly updates",
      "All updates (I love this stuff!)",
    ],
  },
  {
    id: "region",
    title: "Your Location",
    subtitle: "Where should we ship to?",
    fieldKey: "contact.countryregion",
    dataType: "RADIO",
    options: ["USA", "Canada", "UK", "EU", "Other"],
  },
];

const interestOptions = ["Low Intent", "Medium Intent", "High Intent"];

type FormData = {
  firstName: string;
  [key: string]: string | string[];
};

function SurveyContent({ email }: { email: string }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasTrackedStart = useRef(false);

  const totalSteps = surveySteps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  // Track survey start once on mount
  useEffect(() => {
    if (email && !hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackSurveyStarted(email);
    }
  }, [email]);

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

  const canProceed = () => {
    const step = surveySteps[currentStep];
    if (currentStep === 0) {
      return (
        formData.firstName.trim() !== "" &&
        !!formData["contact.ksinterestlevel"]
      );
    }
    if (step.dataType === "CHECKBOX") {
      const values = (formData[step.fieldKey] as string[]) || [];
      return values.length > 0;
    }
    if (step.dataType === "RADIO") {
      return !!formData[step.fieldKey];
    }
    return true;
  };

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
      // Scroll to top so headline is visible on mobile
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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

  const currentStepData = surveySteps[currentStep];

  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      {/* === BACKGROUND === */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)]" />

      {/* Ambient glows */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] 
        bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)] pointer-events-none"
      />
      <div
        className="fixed top-1/3 -left-40 w-[500px] h-[600px] 
        bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.25)_0%,transparent_60%)] pointer-events-none blur-2xl"
      />
      <div
        className="fixed top-1/2 -right-40 w-[400px] h-[500px] 
        bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.15)_0%,transparent_60%)] pointer-events-none blur-2xl"
      />

      {/* === CONTENT === */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Progress bar */}
        <div className="fixed top-0 left-0 right-0 z-50">
          <div className="h-1 bg-brand-900/80 backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-brand-600 via-teal-500 to-emerald-400 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step indicator */}
        <div className="pt-4 pb-2 px-4">
          <div className="max-w-md mx-auto flex items-center justify-between">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`p-2 rounded-xl transition-all ${
                currentStep === 0
                  ? "opacity-0 cursor-default"
                  : "text-brand-300 hover:text-white hover:bg-brand-800/50"
              }`}
            >
              <svg
                className="w-6 h-6"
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

            <div className="flex items-center gap-2">
              {surveySteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentStep
                      ? "w-8 bg-gradient-to-r from-brand-600 via-teal-500 to-emerald-400"
                      : index < currentStep
                      ? "w-2 bg-emerald-400"
                      : "w-2 bg-brand-800"
                  }`}
                />
              ))}
            </div>

            <div className="text-brand-400 text-sm font-medium">
              {currentStep + 1} / {totalSteps}
            </div>
          </div>
        </div>

        {/* Waitlist Confirmation + VIP Upsell - only on first step */}
        {currentStep === 0 && (
          <div className="px-4 pt-2 space-y-2">
            <div className="max-w-md mx-auto">
              {/* Part 1: Waitlist Confirmation (Green) */}
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-2xl
                bg-gradient-to-r from-emerald-500/15 via-emerald-400/10 to-teal-500/15
                border border-emerald-400/30
                shadow-[0_0_20px_rgba(52,211,153,0.1)]
                backdrop-blur-sm"
              >
                {/* Checkmark icon */}
                <div
                  className="shrink-0 w-9 h-9 rounded-full 
                  bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-500
                  flex items-center justify-center
                  shadow-[0_0_15px_rgba(52,211,153,0.4)]"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-emerald-300">
                    You&apos;re on the waitlist!
                  </p>
                  <p className="text-xs text-emerald-400/60">
                    Check your inbox for a confirmation email.
                  </p>
                </div>
              </div>

              {/* Part 2: VIP Upsell (Purple/Brand) */}
              <div
                className="mt-2 relative overflow-hidden rounded-2xl
                bg-gradient-to-r from-brand-600/20 via-brand-500/15 to-brand-400/20
                border border-brand-400/30
                shadow-[0_0_25px_rgba(99,99,216,0.15),inset_0_1px_0_rgba(255,255,255,0.05)]
                backdrop-blur-sm"
              >
                {/* Header */}
                <div className="px-4 py-3 border-b border-brand-400/20">
                  <p className="text-sm font-semibold text-brand-200 text-center">
                    Complete this one-minute quiz to get VIP perks
                  </p>
                </div>

                {/* Perks grid */}
                <div className="px-4 py-3">
                  <div className="flex items-center justify-center gap-4 text-[11px] text-brand-300/90">
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-3.5 h-3.5 text-brand-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      Priority access
                    </span>
                    <span className="w-px h-3 bg-brand-400/30" />
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-3.5 h-3.5 text-brand-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Early bird pricing
                    </span>
                    <span className="w-px h-3 bg-brand-400/30" />
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-3.5 h-3.5 text-brand-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                        />
                      </svg>
                      Limited quantities
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main content area */}
        <div className="flex-1 flex flex-col justify-center px-4 py-4 -mt-8">
          <div className="w-full max-w-md mx-auto">
            {/* Step content with animation */}
            <div
              key={currentStep}
              className={`animate-fade-up`}
              style={{ animationDuration: "0.4s" }}
            >
              {/* VIP Badge - only on first step */}
              {currentStep === 0 && (
                <div className="text-center mb-3">
                  <span
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider
                    bg-gradient-to-r from-brand-600/30 to-brand-400/20
                    border border-brand-400/40 text-brand-300
                    shadow-[0_0_20px_rgba(99,99,216,0.2)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
                    Join the VIP List
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-6">
                <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-3 tracking-tight">
                  <span className="text-white">
                    {currentStepData.title.split(" ").slice(0, -1).join(" ")}
                  </span>{" "}
                  <span className="bg-gradient-to-r from-brand-500 to-emerald-400 bg-clip-text text-transparent">
                    {currentStepData.title.split(" ").slice(-1)}
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-brand-200 font-medium">
                  {currentStepData.subtitle}
                </p>
              </div>

              {/* Step 0: Name + Interest */}
              {currentStep === 0 && (
                <div className="space-y-4">
                  {/* Name input */}
                  <div
                    className="relative rounded-2xl overflow-hidden
                    bg-gradient-to-b from-brand-800/70 to-brand-900/50
                    border border-white/10
                    shadow-[0_4px_40px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)]
                    backdrop-blur-sm p-5"
                  >
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />

                    <label className="block text-sm font-semibold bg-gradient-to-r from-brand-200 to-brand-300 bg-clip-text text-transparent mb-2">
                      What should we call you?
                    </label>
                    <input
                      type="text"
                      name="given-name"
                      autoComplete="given-name"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          firstName: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 rounded-xl
                        bg-brand-950/70 border border-white/10
                        text-white font-medium placeholder-brand-400/40
                        focus:outline-none focus:border-brand-400/50 focus:bg-brand-900/50
                        shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]
                        transition-all"
                      placeholder="Your first name"
                      autoFocus
                    />
                  </div>

                  {/* Interest Level */}
                  <div
                    className="relative rounded-2xl overflow-hidden
                    bg-gradient-to-b from-brand-800/70 to-brand-900/50
                    border border-white/10
                    shadow-[0_4px_40px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)]
                    backdrop-blur-sm p-5"
                  >
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />

                    <label className="block text-sm font-semibold bg-gradient-to-r from-brand-200 to-brand-300 bg-clip-text text-transparent mb-3">
                      How interested are you?
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {interestOptions.map((option) => {
                        const isSelected =
                          formData["contact.ksinterestlevel"] === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              handleRadioChange(
                                "contact.ksinterestlevel",
                                option
                              )
                            }
                            className={`py-3 px-4 rounded-xl text-center transition-all duration-300 border
                              ${
                                isSelected
                                  ? "bg-gradient-to-r from-emerald-600/40 via-teal-500/30 to-brand-500/40 border-emerald-400/50 shadow-[0_0_20px_rgba(52,211,153,0.3),inset_0_1px_0_rgba(255,255,255,0.1)]"
                                  : "bg-brand-950/50 border-white/5 hover:bg-brand-900/60 hover:border-emerald-400/20 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
                              }`}
                          >
                            <span
                              className={`font-semibold transition-colors ${
                                isSelected
                                  ? "text-emerald-50"
                                  : "text-brand-300/80"
                              }`}
                            >
                              {option.replace(" Intent", "")}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Other steps: Radio/Checkbox options */}
              {currentStep > 0 && currentStepData.options && (
                <div
                  className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-b from-brand-800/70 to-brand-900/50
                  border border-white/10
                  shadow-[0_4px_40px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)]
                  backdrop-blur-sm p-5"
                >
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />

                  <div className="space-y-2.5">
                    {currentStepData.options.map((option) => {
                      const isSelected =
                        currentStepData.dataType === "CHECKBOX"
                          ? (
                              (formData[
                                currentStepData.fieldKey
                              ] as string[]) || []
                            ).includes(option)
                          : formData[currentStepData.fieldKey] === option;

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            if (currentStepData.dataType === "CHECKBOX") {
                              handleCheckboxChange(
                                currentStepData.fieldKey,
                                option
                              );
                            } else {
                              handleRadioChange(
                                currentStepData.fieldKey,
                                option
                              );
                            }
                          }}
                          className={`w-full flex items-center gap-4 p-3.5 rounded-xl text-left transition-all duration-300 border
                            ${
                              isSelected
                                ? "bg-gradient-to-r from-emerald-600/30 via-teal-500/20 to-brand-500/30 border-emerald-400/50 shadow-[0_0_25px_rgba(52,211,153,0.25),0_0_10px_rgba(99,99,216,0.15),inset_0_1px_0_rgba(255,255,255,0.1)]"
                                : "bg-brand-950/50 border-white/5 hover:bg-brand-900/60 hover:border-emerald-400/20 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
                            }`}
                        >
                          {/* Custom checkbox/radio indicator */}
                          <div
                            className={`shrink-0 w-5 h-5 flex items-center justify-center transition-all duration-300
                            ${
                              currentStepData.dataType === "CHECKBOX"
                                ? "rounded-md"
                                : "rounded-full"
                            }
                            ${
                              isSelected
                                ? "bg-gradient-to-br from-emerald-400 via-teal-400 to-emerald-500 shadow-[0_0_12px_rgba(52,211,153,0.6)]"
                                : "border-2 border-brand-400/40 group-hover:border-emerald-400/40"
                            }`}
                          >
                            {isSelected &&
                              (currentStepData.dataType === "CHECKBOX" ? (
                                <svg
                                  className="w-3 h-3 text-white"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={3}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              ) : (
                                <div className="w-2 h-2 rounded-full bg-white" />
                              ))}
                          </div>

                          <span
                            className={`font-medium transition-colors ${
                              isSelected
                                ? "text-emerald-50"
                                : "text-brand-300/80"
                            }`}
                          >
                            {option}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {currentStepData.dataType === "CHECKBOX" && (
                    <p className="text-brand-400/70 text-sm mt-3 text-center font-medium">
                      Select all that apply
                    </p>
                  )}

                  {/* SMS Phone Number - only on email-pref step */}
                  {currentStepData.id === "email-pref" && (
                    <div className="mt-5 pt-5 border-t border-white/10">
                      <div className="flex items-start gap-2 mb-3">
                        <label className="block text-sm font-semibold bg-gradient-to-r from-brand-200 to-brand-300 bg-clip-text text-transparent">
                          SMS Updates
                        </label>
                        <span className="text-xs text-brand-400/60 font-medium px-2 py-0.5 rounded-full bg-brand-800/50 border border-brand-400/20">
                          Optional (recommended)
                        </span>
                      </div>

                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={(formData.phone as string) || ""}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-3 rounded-xl
                          bg-brand-950/70 border border-white/10
                          text-white font-medium placeholder-brand-400/40
                          focus:outline-none focus:border-brand-400/50 focus:bg-brand-900/50
                          shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]
                          transition-all"
                        placeholder="(555) 555-5555"
                      />

                      <div className="mt-3 flex items-start gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
                        <svg
                          className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
                        </svg>
                        <p className="text-xs text-emerald-300/90 leading-relaxed">
                          <span className="font-semibold">Pro tip:</span> SMS
                          subscribers get priority access to lock in the best
                          Kickstarter pricing before it sells out.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="mt-4 p-4 rounded-xl bg-red-500/20 border border-red-400/30">
                  <p className="text-red-300 text-center">{error}</p>
                </div>
              )}

              {/* Navigation - inside content for tighter spacing */}
              <div className="mt-6">
                <button
                  onClick={nextStep}
                  disabled={!canProceed() || submitting}
                  className={`w-full py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300
                    ${
                      canProceed()
                        ? currentStep === totalSteps - 1
                          ? "bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-500 text-white shadow-[0_4px_30px_rgba(52,211,153,0.4),0_0_20px_rgba(52,211,153,0.2)] hover:shadow-[0_4px_40px_rgba(52,211,153,0.6),0_0_30px_rgba(52,211,153,0.3)] hover:scale-[1.02] active:scale-[0.99]"
                          : "bg-gradient-to-r from-brand-500 to-emerald-400 text-white shadow-[0_4px_30px_rgba(52,211,153,0.25),0_0_15px_rgba(99,99,216,0.2)] hover:shadow-[0_4px_40px_rgba(52,211,153,0.4),0_0_20px_rgba(99,99,216,0.3)] hover:scale-[1.02] active:scale-[0.99]"
                        : "bg-brand-800/50 text-brand-400/50 cursor-not-allowed"
                    }
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                    relative overflow-hidden group`}
                >
                  {/* Shimmer */}
                  {canProceed() && (
                    <div
                      className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                      -translate-x-full group-hover:translate-x-full transition-transform duration-700`}
                    />
                  )}

                  {submitting ? (
                    <span className="flex items-center justify-center gap-3 relative z-10">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </span>
                  ) : (
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {currentStep === totalSteps - 1 && (
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      )}
                      {currentStep === totalSteps - 1
                        ? "Become a VIP"
                        : "Continue"}
                    </span>
                  )}
                </button>

                {currentStep > 0 && (
                  <button
                    onClick={prevStep}
                    className="w-full mt-2 py-2 text-brand-300 hover:text-white transition-colors text-sm font-medium"
                  >
                    ← Go Back
                  </button>
                )}
              </div>
            </div>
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
