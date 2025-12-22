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
          <p className="text-brand-300/80 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Chronic stress, environmental noise, and constant stimulation
            can quietly disrupt sleep while limiting recovery, repair, and
            mental clarity.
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

        {/* Footer text */}
        <FadeIn
          delay={400}
          className="text-center mt-10 md:mt-12 max-w-2xl mx-auto"
        >
          <p className="text-brand-300/70 text-sm md:text-base italic">
            These aren&apos;t voluntary habits — they&apos;re
            physiological bottlenecks.
          </p>
          <p className="text-brand-300 font-medium text-sm md:text-base mt-1">
            And they can be corrected.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

