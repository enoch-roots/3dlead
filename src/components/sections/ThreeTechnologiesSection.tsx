"use client";

import FadeIn from "@/components/FadeIn";

export default function ThreeTechnologiesSection() {
  return (
    <section id="three-tech" className="py-12 md:py-16 px-4 relative">
      {/* Dark background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/50 via-brand-900/30 to-brand-950/50 pointer-events-none" />
      {/* Section glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto relative z-10">
        <FadeIn className="text-center mb-8">
          <h3 className="text-3xl md:text-2xl lg:text-3xl font-display font-bold mb-2">
            <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-[#7dd3a8] bg-clip-text text-transparent">
              Three Technologies,
            </span>
            <br className="md:hidden" />
            <span className="text-white md:ml-1"> One Sleep System</span>
          </h3>
          <p className="text-brand-300/70 text-sm md:text-base max-w-2xl mx-auto">
            Each component works in harmony to create
            <br />
            the ultimate sleep environment
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {/* Feature 1: Vibroacoustic */}
          <FadeIn delay={100}>
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-brand-400/30 transition-all duration-300 h-full">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-brand-400/60 transition-all duration-300" />
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(99,99,216,0.3)]">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                  />
                </svg>
              </div>
              <h4 className="text-base md:text-lg font-display font-bold text-white mb-1">
                Vibroacoustic Therapy
              </h4>
              <p className="text-brand-300/70 text-xs md:text-sm leading-relaxed">
                Low-frequency vibrations sync with your body&apos;s rhythms for
                deeper relaxation.
              </p>
            </div>
          </FadeIn>

          {/* Feature 2: Grounding */}
          <FadeIn delay={200}>
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-brand-400/30 transition-all duration-300 h-full">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-300/30 to-transparent group-hover:via-brand-300/60 transition-all duration-300" />
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-400 to-brand-300 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(139,123,184,0.3)]">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h4 className="text-base md:text-lg font-display font-bold text-white mb-1">
                Bio-Electric Grounding
              </h4>
              <p className="text-brand-300/70 text-xs md:text-sm leading-relaxed">
                Reconnect with Earth&apos;s natural field to restore electrical
                balance, supporting natural equilibrium.
              </p>
            </div>
          </FadeIn>

          {/* Feature 3: EMF */}
          <FadeIn delay={300}>
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-[#7dd3a8]/20 transition-all duration-300 h-full">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7dd3a8]/20 to-transparent group-hover:via-[#7dd3a8]/40 transition-all duration-300" />
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-300 to-[#7dd3a8] flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(125,211,168,0.2)]">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h4 className="text-base md:text-lg font-display font-bold text-white mb-1">
                EMF Shielding
              </h4>
              <p className="text-brand-300/70 text-xs md:text-sm leading-relaxed">
                Create a protective sanctuary from electromagnetic interference.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Scroll to learn more */}
        <button
          onClick={() =>
            document
              .getElementById("learn-more")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="mt-8 flex items-center justify-center gap-1 text-brand-300/70 text-xs text-center 
          hover:text-brand-300 transition-colors cursor-pointer mx-auto group"
        >
          <span>↓</span>
          <span className="group-hover:underline">scroll to learn more</span>
        </button>
      </div>
    </section>
  );
}
