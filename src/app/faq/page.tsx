"use client";

import { useState } from "react";
import TopNav from "@/components/TopNav";
import { Footer } from "@/components/sections";
import FadeIn from "@/components/FadeIn";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  // Product Basics
  {
    category: "Product Basics",
    question: "What is the Sound Blanket?",
    answer:
      "The Sound Blanket is a vibroacoustic textile that transforms sound into immersive, full-body sensation. Beneath its soft exterior is a layered design that converts audio into deep, resonant vibration while also shielding against everyday electromagnetic interference and providing a conductive pathway that helps ground the body. Together, these elements create a quieter sensory environment—one that supports nervous system regulation, presence, and restorative rest. Whether used with music, meditation, or ambient sound, the experience is immersive yet simple, requiring no apps or complex setup—just sound, felt through the body.",
  },
  {
    category: "Product Basics",
    question: "How does it work? Does it require headphones?",
    answer:
      "Inside the blanket is an array of full-frequency resonators that translate your audio into soothing tactile waves. Play music, ambient sound, or guided meditation, and the blanket quietly converts those frequencies into a calming physical sensation. Simply feel the vibrations on their own, no headphones required.",
  },
  {
    category: "Product Basics",
    question: "What makes it different from other haptic products?",
    answer:
      "Most haptic products are rigid platforms—beds, chairs, or furniture that lock you into a single space. The Sound Blanket is different. It's soft, flexible, and portable, designed to integrate seamlessly into daily rituals—on your couch, in bed, in a meditation corner, or while traveling. There are no subscriptions, no onboarding, and no proprietary ecosystem to manage—just an intuitive, restorative experience that works the moment you plug it in.",
  },
  {
    category: "Product Basics",
    question: "What does the Sound Blanket feel like?",
    answer:
      "It feels like a gentle, full-body massage woven into your blanket — grounding, rhythmic, and calming. It's not a \"rumble pad\" or gaming-style haptic device. It's a smooth, immersive sensation designed specifically for rest, meditation, and winding down. Although at full volume, it feels like when the music is flowing through your body at a concert.",
  },
  {
    category: "Product Basics",
    question: "Can I use the Sound Blanket with a partner?",
    answer:
      "Yes, the Sound Blanket is designed to be shared. Vibrations move gently through the textile, creating a balanced, full-body experience that two people can enjoy comfortably at the same time. If one person prefers a lighter touch, the intensity can be easily adjusted on your device, keeping the experience quiet, grounding, and supportive for both of you. It's well-suited for winding down together, listening to music, or preparing for sleep.",
  },
  // Technical & Connectivity
  {
    category: "Technical & Connectivity",
    question: "What devices can I connect it to?",
    answer:
      "The Sound Blanket connects to devices that output audio via Bluetooth. It pairs wirelessly with phones, tablets, laptops, Windows PCs, Macs, and most TVs. No cables, apps, logins, or software installation are required — just pair and press play. ",
  },
  {
    category: "Technical & Connectivity",
    question: "Is it safe?",
    answer:
      "Yes. The Sound Blanket is designed for everyday home use and built with low-voltage electronics and EMF-shielding fabric. It does not generate heat, electrical stimulation, or electromagnetic pulses—only full-spectrum tactile vibration translated directly from your audio device of choice. The Sound Blanket is not a medical device and makes no medical claims. If you have a pacemaker or specific medical concerns, we recommend consulting your physician before use. In case of a power surge, the adapter is fused for added peace-of-mind protection, and there's no internal battery to maintain or replace.",
  },
  {
    category: "Technical & Connectivity",
    question: "Can I sleep with it all night?",
    answer:
      "Yes. The Sound Blanket is designed first and foremost as a comfortable, breathable blanket—soft enough for overnight use. Many people use vibration to wind down, then turn it off and sleep with it like a traditional blanket. If you choose to use vibration during rest, we recommend ensuring any cords or power connections are positioned safely outside your sleep area.",
  },
  {
    category: "Technical & Connectivity",
    question: "What does the Sound Blanket sound like?",
    answer:
      "The Sound Blanket is designed to be felt far more than heard. At full volume, the stereo audible sound is comparable to a portable Bluetooth speaker, while the primary experience is deep, full-body vibration that travels through the blanket rather than the air. When you're wrapped in it, the sensation feels intimate and immersive. At low volume in a quiet room, people nearby will barely notice anything at all. It's a personal, enveloping experience that blends seamlessly into your space.",
  },
  {
    category: "Technical & Connectivity",
    question: "What is the frequency response of the Sound Blanket?",
    answer:
      "The Sound Blanket supports a frequency range of 28 Hz–16.5 kHz. Our patented haptic enclosures are precision-tuned for exceptional vocal clarity while preserving deep, physical bass response. A left-center-right (LCR) configuration creates a fully immersive, three-dimensional soundscape that surrounds you with whatever you choose to play.",
  },
  {
    category: "Technical & Connectivity",
    question: "Does it work for music, meditation, or daily wind-down?",
    answer:
      "All of the above. Many people feel the shift within minutes—deeper breaths, a sense of grounding, and the mind settling with ease. We don't make medical claims; we simply create an environment that makes it easier for your body and mind to relax.",
  },
  {
    category: "Technical & Connectivity",
    question: "How much power does it use?",
    answer:
      "1A @ 110v (US), 0.5A @ 220v (EU), comparable to a small lamp. It runs on a certified low-voltage AC adapter designed for consistent power during long sessions. The adapter is fused for added peace-of-mind protection, and there's no internal battery to maintain or replace. For travel, studio use, or outdoor setups, it can also be powered from a portable AC power station, which would require additional setup for the grounding feature.",
  },
  // Care & Specifications
  {
    category: "Care & Specifications",
    question: "Can the Sound Blanket be washed?",
    answer:
      "Yes, the outer cover is fully washable. The inner layer that contains the vibration system should never be submerged or put in a washing machine. Simply remove the cover, wash it like a standard duvet, and reattach it when dry. We include simple care instructions with every blanket to keep it feeling fresh, soft, and long-lasting.",
  },
  {
    category: "Care & Specifications",
    question: "What is the size / density of the blanket?",
    answer:
      'The Sound Blanket is sized at 72" × 36", designed to comfortably cover your body while remaining easy to fold, store, and move around your space. The cotton comforter layer is 200 g/m², a density specifically chosen for all-season use—light enough to stay breathable, yet substantial enough to feel comfortable year-round.',
  },
];

// Group FAQs by category
const categories = Array.from(new Set(faqData.map((faq) => faq.category)));

function FAQCard({
  faq,
  isOpen,
  onToggle,
}: {
  faq: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden transition-all duration-300
        bg-gradient-to-b from-brand-800/60 to-brand-900/40
        border ${isOpen ? "border-emerald-400/40" : "border-white/10"}
        shadow-[0_4px_30px_rgba(0,0,0,0.3)]
        hover:border-brand-400/30
        ${isOpen ? "shadow-[0_4px_40px_rgba(52,211,153,0.15)]" : ""}`}
    >
      {/* Top highlight line */}
      <div
        className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${
          isOpen ? "via-emerald-400/50" : "via-brand-400/30"
        } to-transparent`}
      />

      <button
        onClick={onToggle}
        className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4"
      >
        <h3 className="text-lg md:text-xl font-semibold text-white pr-4 leading-snug">
          {faq.question}
        </h3>
        <div
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
            ${
              isOpen
                ? "bg-gradient-to-br from-emerald-400 to-teal-500 rotate-180"
                : "bg-brand-700/50 border border-brand-400/30"
            }`}
        >
          <svg
            className={`w-4 h-4 transition-colors ${
              isOpen ? "text-white" : "text-brand-300"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </button>

      {/* Answer */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
          <div className="h-px bg-gradient-to-r from-brand-400/20 via-brand-400/10 to-transparent mb-4" />
          <p className="text-brand-200/90 leading-relaxed">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  let globalIndex = 0;

  return (
    <main className="min-h-screen bg-brand-950">
      <TopNav />

      {/* Hero Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden">
        {/* Background gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.25)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.15)_0%,transparent_60%)] pointer-events-none blur-2xl" />
        <div className="absolute top-1/3 -right-40 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)] pointer-events-none blur-2xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          {/* Main heading */}
          <FadeIn forceAnimate duration={500}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold mb-6 tracking-tight">
              <span className="text-white">Frequently Asked</span>
              <br />
              <span className="bg-gradient-to-r from-brand-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Questions
              </span>
            </h1>
          </FadeIn>

          <FadeIn forceAnimate duration={500} delay={100}>
            <p className="text-xl md:text-2xl text-brand-200/80 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about the Sound Blanket
            </p>
          </FadeIn>
        </div>

        {/* Soft gradient transition to content */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-brand-950/50 to-brand-950 pointer-events-none" />
      </section>

      {/* FAQ Content */}
      <section className="relative pt-8 md:pt-12 pb-24 md:pb-32">
        {/* Subtle top glow for continuity */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-40 bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4">
          {categories.map((category, categoryIndex) => {
            const categoryFaqs = faqData.filter(
              (faq) => faq.category === category
            );

            return (
              <FadeIn
                key={category}
                forceAnimate
                duration={500}
                delay={200 + categoryIndex * 100}
              >
                <div className="mb-12">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600/50 to-brand-700/30 border border-brand-400/30 flex items-center justify-center">
                      {category === "Product Basics" && (
                        <svg
                          className="w-5 h-5 text-brand-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                          />
                        </svg>
                      )}
                      {category === "Technical & Connectivity" && (
                        <svg
                          className="w-5 h-5 text-brand-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
                          />
                        </svg>
                      )}
                      {category === "Care & Specifications" && (
                        <svg
                          className="w-5 h-5 text-brand-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 15.5m14.8-.2l.003.003c.369.369.576.87.576 1.392v3.555c0 .652-.472 1.197-1.107 1.307a9.025 9.025 0 01-7.544 0c-.635-.11-1.107-.655-1.107-1.307v-3.555c0-.522.207-1.023.576-1.392l.003-.003"
                          />
                        </svg>
                      )}
                    </div>
                    <h2 className="text-xl md:text-2xl font-display font-bold text-white">
                      {category}
                    </h2>
                  </div>

                  {/* FAQ Cards */}
                  <div className="space-y-4">
                    {categoryFaqs.map((faq) => {
                      const currentIndex = globalIndex++;
                      return (
                        <FAQCard
                          key={currentIndex}
                          faq={faq}
                          isOpen={openIndex === currentIndex}
                          onToggle={() => handleToggle(currentIndex)}
                        />
                      );
                    })}
                  </div>
                </div>
              </FadeIn>
            );
          })}

          {/* Contact CTA */}
          <div
            className="mt-16 p-8 rounded-3xl text-center
            bg-gradient-to-br from-brand-800/50 via-brand-900/40 to-brand-950/50
            border border-brand-400/20
            shadow-[0_8px_60px_rgba(0,0,0,0.3)]"
          >
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-400/30 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-emerald-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
                />
              </svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3">
              Still have questions?
            </h3>
            <p className="text-brand-200/80 mb-6 max-w-md mx-auto">
              We&apos;re here to help. Reach out and we&apos;ll get back to you
              as soon as possible.
            </p>
            <a
              href="mailto:team@soundblanket.io"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base
                bg-gradient-to-r from-brand-500 to-emerald-400 text-white
                shadow-[0_4px_30px_rgba(52,211,153,0.3)]
                hover:shadow-[0_4px_40px_rgba(52,211,153,0.5)]
                hover:scale-[1.02] active:scale-[0.99]
                transition-all duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
