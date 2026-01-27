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
          <p className="text-brand-200 text-base md:text-lg font-medium max-w-2xl mx-auto">
            Each component works in harmony to create the ultimate sleep environment
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {/* Feature 1: Vibroacoustic */}
          <FadeIn delay={100}>
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-brand-400/30 transition-all duration-300 h-full">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-brand-400/60 transition-all duration-300" />
              <div className="flex items-center gap-4">
                {/* Icon - Left Half */}
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center shadow-[0_0_30px_rgba(99,99,216,0.4)]">
                  <svg
                    className="w-8 h-8 text-white"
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
                {/* Text - Right Half */}
                <div className="flex-1">
                  <h4 className="text-lg md:text-xl font-display font-bold text-white mb-1">
                    Vibroacoustic Therapy
                  </h4>
                  <p className="text-brand-200 text-sm md:text-base leading-relaxed">
                    Low-frequency vibrations sync with your body&apos;s rhythms for deeper relaxation.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Feature 2: Grounding */}
          <FadeIn delay={200}>
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-brand-400/30 transition-all duration-300 h-full">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-300/30 to-transparent group-hover:via-brand-300/60 transition-all duration-300" />
              <div className="flex items-center gap-4">
                {/* Icon - Left Half */}
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-brand-400 to-brand-300 flex items-center justify-center shadow-[0_0_30px_rgba(139,123,184,0.4)]">
                  <svg
                    className="w-8 h-8 text-white"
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
                {/* Text - Right Half */}
                <div className="flex-1">
                  <h4 className="text-lg md:text-xl font-display font-bold text-white mb-1">
                    Bio-Electric Grounding
                  </h4>
                  <p className="text-brand-200 text-sm md:text-base leading-relaxed">
                    Reconnect with Earth&apos;s natural field to restore electrical balance.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Feature 3: EMF */}
          <FadeIn delay={300}>
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-[#7dd3a8]/20 transition-all duration-300 h-full">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7dd3a8]/20 to-transparent group-hover:via-[#7dd3a8]/40 transition-all duration-300" />
              <div className="flex items-center gap-4">
                {/* Icon - Left Half */}
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-brand-300 to-[#7dd3a8] flex items-center justify-center shadow-[0_0_30px_rgba(125,211,168,0.3)]">
                  <svg
                    className="w-8 h-8 text-white"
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
                {/* Text - Right Half */}
                <div className="flex-1">
                  <h4 className="text-lg md:text-xl font-display font-bold text-white mb-1">
                    EMF Shielding
                  </h4>
                  <p className="text-brand-200 text-sm md:text-base leading-relaxed">
                    Create a protective sanctuary from electromagnetic interference.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Section Handoff - clickable scroll to next section */}
        <FadeIn delay={400} className="mt-12 md:mt-16">
          <button
            onClick={(e) => {
              e.preventDefault();
              const nextSection = document.getElementById("competitive-comparison-section");
              if (nextSection) {
                const yOffset = -20; // Small offset for better alignment
                const y = nextSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: "smooth" });
              }
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              const nextSection = document.getElementById("competitive-comparison-section");
              if (nextSection) {
                const yOffset = -20;
                const y = nextSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: "smooth" });
              }
            }}
            className="w-full text-center cursor-pointer touch-manipulation"
            aria-label="Scroll to next section"
          >
            <p className="text-lg md:text-xl lg:text-2xl font-medium text-brand-100 mb-4">
              <span className="text-white font-bold">These work together</span> to create
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-display font-semibold text-white">
              a{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-emerald-400">
                  complete sleep system
                </span>
                <span
                  className="absolute inset-x-[-8px] -bottom-1 top-1/2 bg-emerald-400/25 blur-xl rounded-full"
                  aria-hidden="true"
                />
              </span>
            </p>
            {/* Animated arrow pointing down */}
            <div className="mt-6 flex justify-center">
              <svg
                className="w-7 h-7 text-emerald-400 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
