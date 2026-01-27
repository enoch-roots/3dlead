"use client";

import FadeIn from "@/components/FadeIn";

export default function PainPointsSection() {
  return (
    <section id="learn-more" className="py-16 md:py-24 px-4 relative">
      {/* Plus pattern background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      {/* Section glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] 
      bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none"
      />
      {/* Additional decorative gradients */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.1)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 leading-tight italic">
            <span className="text-white">Is Your Sleep </span>
            <span className="bg-gradient-to-r from-emerald-500 via-emerald-300 to-white bg-clip-text text-transparent">
              Optimized?
            </span>
          </h2>
          <p className="text-brand-200/90 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            <span className="text-white font-medium">Chronic stress</span>,{" "}
            <span className="text-white font-medium">environmental noise</span>, and{" "}
            <span className="text-white font-medium">constant stimulation</span>{" "}
            can quietly <span className="text-red-400 font-medium">disrupt sleep</span> while limiting{" "}
            <span className="text-emerald-400 font-medium">recovery</span>,{" "}
            <span className="text-emerald-400 font-medium">repair</span>, and{" "}
            <span className="text-emerald-400 font-medium">mental clarity</span>.
          </p>
        </FadeIn>

        {/* Pain Point Cards */}
        <FadeIn delay={200}>
          <div className="space-y-3 md:space-y-4 max-w-2xl mx-auto">
            {[
              { text: "Overactive Mind at Night", delay: "0s" },
              {
                text: "Disrupted Circadian Rhythm",
                delay: "0.05s",
              },
              {
                text: "Nervous System Stuck in High Alert",
                delay: "0.1s",
              },
              {
                text: "Unseen EMF Exposure",
                delay: "0.15s",
              },
              { text: "Tension That Won't Release", delay: "0.2s" },
              { text: "Sleep Anxiety", delay: "0.25s" },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative rounded-xl overflow-hidden
              bg-gradient-to-r from-white/[0.08] to-white/[0.03]
              backdrop-blur-sm
              border border-white/10
              hover:border-brand-400/30 hover:from-white/[0.12] hover:to-white/[0.06]
              transition-all duration-300
              shadow-[0_4px_20px_rgba(0,0,0,0.2)]
              hover:shadow-[0_4px_30px_rgba(99,99,216,0.15)]"
                style={{ animationDelay: item.delay }}
              >
                {/* Top highlight */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                <div className="flex items-center gap-4 px-5 py-4 md:px-6 md:py-5">
                  {/* Icon */}
                  <div
                    className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full 
                bg-gradient-to-br from-red-500/20 to-red-600/10
                border border-red-400/30
                flex items-center justify-center
                group-hover:from-red-500/30 group-hover:to-red-600/20
                transition-all duration-300"
                  >
                    <svg
                      className="w-4 h-4 md:w-5 md:h-5 text-red-400"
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
                  </div>

                  {/* Text */}
                  <span className="text-white font-semibold text-sm md:text-base lg:text-lg">
                    {item.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Footer text - clickable handoff to next section */}
        <FadeIn delay={400} className="mt-12 md:mt-16">
          <button
            onClick={() => {
              const section = document.getElementById("learn-more");
              const nextSection =
                section?.nextElementSibling as HTMLElement | null;
              if (nextSection) {
                const yOffset = -20; // Small offset for better alignment
                const y = nextSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: "smooth" });
              }
            }}
            className="w-full text-center cursor-pointer group"
            aria-label="Scroll to next section"
          >
            <p className="text-lg md:text-xl lg:text-2xl font-medium text-brand-200/80 mb-6 group-hover:text-brand-200 transition-colors">
              These aren&apos;t voluntary habits —<br className="hidden md:block" />
              <span className="text-white/90">
                they&apos;re physiological bottlenecks.
              </span>
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-display font-semibold text-brand-200/90 group-hover:text-white transition-colors">
              They can be{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-emerald-400 group-hover:text-emerald-300 transition-colors">
                  corrected
                </span>
                <span
                  className="absolute inset-x-0 bottom-1 h-2 md:h-3 bg-gradient-to-r from-emerald-500/15 via-emerald-400/20 to-emerald-500/15 -skew-x-3 rounded-sm group-hover:from-emerald-500/25 group-hover:via-emerald-400/30 group-hover:to-emerald-500/25 transition-all"
                  aria-hidden="true"
                />
              </span>
              .
            </p>
            {/* Animated arrow pointing down */}
            <div className="mt-6 flex justify-center">
              <svg
                className="w-7 h-7 text-emerald-400/50 animate-bounce group-hover:text-emerald-400 transition-colors"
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

