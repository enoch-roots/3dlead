"use client";

import { useState } from "react";

// Custom field definitions from GHL
const customFields = [
  {
    id: "piZwpb6WiB7xehokjVHL",
    name: "Interest Level",
    fieldKey: "contact.ksinterestlevel",
    dataType: "RADIO",
    position: 50,
    picklistOptions: ["Low Intent", "Medium Intent", "High Intent"],
  },
  {
    id: "v8LbgGuWJDAqscTPeS11",
    name: "Sleep Challenges",
    fieldKey: "contact.sleepchallenges",
    dataType: "CHECKBOX",
    position: 100,
    picklistOptions: [
      "Difficulty falling asleep",
      "Waking up at night",
      "High stress or anxiety",
      "EMF Sensitivity / Tech overload",
      "I just want deeper, restorative sleep",
    ],
  },
  {
    id: "uMACKQQiDnfv7NG6pj8T",
    name: "Reasons For Interest",
    fieldKey: "contact.reasonsforinterest",
    dataType: "CHECKBOX",
    position: 150,
    picklistOptions: [
      "Improved sleep quality",
      "EMF protection",
      "Stress reduction + relaxation",
      "Grounding technology",
      "Vibroacoustic frequency effects",
      "Creating a sleep sanctuary",
    ],
  },
  {
    id: "sFHIAXD1FMc4n7gbTaCI",
    name: "Wellness Budget",
    fieldKey: "contact.wellnessbudget",
    dataType: "RADIO",
    position: 200,
    picklistOptions: ["<$299", "$300-$499", "$500-$749", "$750-$999", "$1000+"],
  },
  {
    id: "nvbCoXpGl6QoeTTwC6c2",
    name: "Day One Backing Likelihood",
    fieldKey: "contact.dayonebackinglikelihood",
    dataType: "RADIO",
    position: 250,
    picklistOptions: ["Probably not", "Maybe", "Probably", "Definitely"],
  },
  {
    id: "vRdUaTDucKWB7y1BF7GE",
    name: "How Did You Hear About Us?",
    fieldKey: "contact.heardabout_us",
    dataType: "RADIO",
    position: 300,
    picklistOptions: [
      "Instagram",
      "TikTok",
      "Youtube",
      "Referral / Friend",
      "Search",
      "Other",
    ],
  },
  {
    id: "JwhnRrHm0MKLOXZDG8Id",
    name: "Email Preference",
    fieldKey: "contact.emailpreference",
    dataType: "RADIO",
    position: 350,
    picklistOptions: [
      "Big announcements only",
      "Monthly updates",
      "All updates (I love this stuff!)",
    ],
  },
  {
    id: "1aWypU3klwMOBlRj2xAt",
    name: "Country / Region",
    fieldKey: "contact.countryregion",
    dataType: "RADIO",
    position: 400,
    picklistOptions: ["USA", "Canada", "UK", "EU", "Other"],
  },
].sort((a, b) => a.position - b.position);

type FormData = {
  email: string;
  firstName: string;
  lastName: string;
  [key: string]: string | string[];
};

export default function SurveyPage() {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    firstName: "",
    lastName: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.message || "Failed to submit survey");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 text-center max-w-md border border-white/20">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-white"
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
          <h2 className="text-3xl font-bold text-white mb-4">Thank You!</h2>
          <p className="text-gray-300">
            Your responses have been recorded. We&apos;ll be in touch soon!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-4">
            Tell Us About You
          </h1>
          <p className="text-gray-300 text-lg">
            Help us understand your sleep needs and interests
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Contact Info */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      firstName: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      lastName: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="john@example.com"
              />
            </div>
          </div>

          {/* Custom Fields */}
          {customFields.map((field) => (
            <div
              key={field.id}
              className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                {field.name}
              </h3>

              {field.dataType === "RADIO" ? (
                <div className="space-y-3">
                  {field.picklistOptions.map((option) => (
                    <label
                      key={option}
                      className={`flex items-center p-4 rounded-xl cursor-pointer transition-all ${
                        formData[field.fieldKey] === option
                          ? "bg-purple-500/30 border-purple-500"
                          : "bg-white/5 border-white/10 hover:bg-white/10"
                      } border`}
                    >
                      <input
                        type="radio"
                        name={field.fieldKey}
                        value={option}
                        checked={formData[field.fieldKey] === option}
                        onChange={() =>
                          handleRadioChange(field.fieldKey, option)
                        }
                        className="w-5 h-5 text-purple-500 bg-transparent border-2 border-white/40 focus:ring-purple-500 focus:ring-offset-0"
                      />
                      <span className="ml-3 text-white">{option}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {field.picklistOptions.map((option) => {
                    const isChecked = (
                      (formData[field.fieldKey] as string[]) || []
                    ).includes(option);
                    return (
                      <label
                        key={option}
                        className={`flex items-center p-4 rounded-xl cursor-pointer transition-all ${
                          isChecked
                            ? "bg-purple-500/30 border-purple-500"
                            : "bg-white/5 border-white/10 hover:bg-white/10"
                        } border`}
                      >
                        <input
                          type="checkbox"
                          value={option}
                          checked={isChecked}
                          onChange={() =>
                            handleCheckboxChange(field.fieldKey, option)
                          }
                          className="w-5 h-5 text-purple-500 bg-transparent border-2 border-white/40 rounded focus:ring-purple-500 focus:ring-offset-0"
                        />
                        <span className="ml-3 text-white">{option}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          {error && (
            <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl">
              <p className="text-red-400 text-center">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-purple-800 disabled:to-pink-800 text-white font-bold text-lg rounded-xl transition-all transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Submitting...
              </span>
            ) : (
              "Submit Survey"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

