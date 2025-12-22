"use client";

import { useState } from "react";
import EngineeredSection from "@/components/EngineeredSection";
import FadeIn from "@/components/FadeIn";
import EmailCapture from "@/components/EmailCapture";

export default function HowItWorksPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      {/* Spacer for fixed nav */}

      {/* Engineered Section */}
      <EngineeredSection />

      {/* Educational Videos Section */}
      <section className="py-16 md:py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/30 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              <span className="text-white">How Does the </span>
              <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                Sound Blanket Work?
              </span>
            </h2>
            <p className="text-brand-300/70 text-base md:text-lg">
              Watch these videos to learn more:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-10">
            {[
              {
                title: "How does it feel?",
                description:
                  "The moment the vibrations began, my anxiety dropped. It feels like sound is hugging you — not loud, just pure sensation that tells your body it's safe. I fell asleep on my couch without even trying.",
              },
              {
                title: "Why block EMF?",
                description:
                  "As someone constantly overstimulated from work and screens, the grounding effect was unreal. The EMF shielding makes my bedroom feel quiet for the first time. My breathing slowed instantly.",
              },
              {
                title: "What is grounding?",
                description:
                  "I've tried everything for sleep problems. Nothing compares to this. The 18 resonators create this gentle, rhythmic pulse that centers your whole system. It's the calm I've been searching for.",
              },
            ].map((video, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden
                  bg-gradient-to-b from-brand-800/60 to-brand-900/40
                  border border-white/10
                  shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                  hover:border-brand-400/30 hover:shadow-[0_8px_50px_rgba(99,99,216,0.15)]
                  transition-all duration-300"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-brand-400/50 transition-all" />

                <div className="relative aspect-video bg-gradient-to-br from-brand-800 to-brand-900 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 
                      flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300
                      shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                    >
                      <svg
                        className="w-6 h-6 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 h-1 bg-brand-600/30 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-brand-400/50 rounded-full" />
                  </div>
                </div>

                <div className="p-5 md:p-6">
                  <h3 className="text-lg md:text-xl font-display font-bold text-white mb-3">
                    {video.title}
                  </h3>
                  <p className="text-brand-300/80 text-sm leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mb-16">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base
                bg-gradient-to-r from-brand-600 to-brand-400 text-white
                shadow-[0_4px_30px_rgba(99,99,216,0.4)]
                hover:shadow-[0_4px_50px_rgba(99,99,216,0.6)]
                hover:scale-[1.02] active:scale-[0.99]
                transition-all duration-300
                relative overflow-hidden group"
            >
              <span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                -translate-x-full group-hover:translate-x-full transition-transform duration-700"
              />
              <span className="relative z-10">Sleep Better Every Night</span>
              <svg
                className="w-5 h-5 relative z-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
          </div>

          <div className="relative flex items-center justify-center mb-16">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent" />
            </div>
            <div
              className="relative w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-400 
              flex items-center justify-center shadow-[0_0_30px_rgba(99,99,216,0.4)]"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>

          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              <span className="text-white">Genuine Relief, </span>
              <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                Felt by Real People
              </span>
            </h2>
            <p className="text-brand-300/70 text-base md:text-lg max-w-3xl mx-auto">
              Early wellness enthusiasts describe the experience of feeling the
              Sound Blanket&apos;s calming, grounding power wash over them
              instantly.
            </p>
          </FadeIn>

          <FadeIn
            delay={200}
            className="grid md:grid-cols-3 gap-5 md:gap-6 mb-12"
          >
            {[
              {
                quote: "It felt like my whole body finally exhaled.",
                description:
                  "The moment the vibrations began, my anxiety dropped. It feels like sound is hugging you — not loud, just pure sensation that tells your body it's safe. I fell asleep on my couch without even trying.",
              },
              {
                quote: "Vibrations melted my anxiety into stillness.",
                description:
                  "As someone constantly overstimulated from work and screens, the grounding effect was unreal. The EMF shielding makes my bedroom feel quiet for the first time. My breathing slowed instantly.",
              },
              {
                quote: "I slept through the night for the first time in years.",
                description:
                  "I've tried everything for sleep problems. Nothing compares to this. The 18 resonators create this gentle, rhythmic pulse that centers your whole system. It's the calm I've been searching for.",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden
                  bg-gradient-to-b from-brand-800/50 to-brand-900/30
                  border border-brand-400/20
                  shadow-[0_4px_40px_rgba(0,0,0,0.3),0_0_20px_rgba(99,99,216,0.1)]
                  hover:border-brand-400/40 hover:shadow-[0_8px_50px_rgba(99,99,216,0.2)]
                  transition-all duration-300"
              >
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-400/10 rounded-full blur-3xl group-hover:bg-brand-400/20 transition-all" />

                <div className="relative aspect-video bg-gradient-to-br from-brand-800 to-brand-950 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-14 h-14 rounded-full bg-brand-400/20 backdrop-blur-sm border border-brand-400/30 
                      flex items-center justify-center group-hover:bg-brand-400/30 group-hover:scale-110 transition-all duration-300
                      shadow-[0_0_30px_rgba(99,99,216,0.3)]"
                    >
                      <svg
                        className="w-6 h-6 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-2/5 bg-brand-400/60 rounded-full" />
                  </div>
                </div>

                <div className="p-5 md:p-6">
                  <p className="text-lg md:text-xl font-display font-bold text-brand-200 mb-3 italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <p className="text-brand-300/70 text-sm leading-relaxed">
                    {testimonial.description}
                  </p>
                </div>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-brand-400/50 text-sm">
            © {new Date().getFullYear()} Sound Blanket. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Email Capture Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative z-10 w-full max-w-md">
            <button
              onClick={() => setShowModal(false)}
              className="absolute -top-10 right-0 text-white/60 hover:text-white transition-colors"
            >
              <svg
                className="w-8 h-8"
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
            </button>
            <EmailCapture
              variant="modal"
              onSuccess={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
