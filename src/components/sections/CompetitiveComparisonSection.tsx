"use client";

import FadeIn from "@/components/FadeIn";

export default function CompetitiveComparisonSection() {
  const comparisonItems = [
    {
      device: "Sound Beds",
      limitation: "Vibration",
      icon: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
    },
    {
      device: "Grounding Mats",
      limitation: "Grounding",
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
    },
    {
      device: "EMF Blockers",
      limitation: "Shielding",
      icon: "M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    },
    {
      device: "Weighted Blankets",
      limitation: "Pressure",
      icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12",
    },
    {
      device: "Noise Machines",
      limitation: "Sound",
      icon: "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.728-2.728",
    },
    {
      device: "Meditation Apps",
      limitation: "Mind",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    },
  ];

  const features = [
    "Vibration",
    "Grounding",
    "Shielding",
    "Pressure",
    "Sound",
    "Mind",
  ];

  return (
    <section
      id="competitive-comparison-section"
      className="py-16 md:py-24 px-4 relative overflow-hidden"
    >
      {/* Background with diagonal pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-900/50 to-brand-950 pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient glows */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.1)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
            <span className="text-white">One Device.</span>
            <br className="md:hidden" />
            <span className="hidden md:inline"> </span>
            <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-emerald-400 bg-clip-text text-transparent">
              Six Solutions.
            </span>
          </h2>
          <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
            Most wellness products focus on a single approach.
            <br />
            <span className="text-white/90 font-medium">
              The Sound Blanket integrates them all into one system.
            </span>
          </p>
        </FadeIn>

        {/* Comparison Grid */}
        <FadeIn delay={200}>
          <div className="flex flex-col items-center space-y-3 md:space-y-4 mb-12">
            {comparisonItems.map((item, index) => (
              <div
                key={index}
                className="group flex items-center justify-center gap-4 md:gap-8 w-full max-w-lg"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Left: Device Card */}
                <div className="w-[180px] md:w-[230px]">
                  <div
                    className="relative rounded-xl md:rounded-2xl overflow-hidden
                    bg-white/[0.03] backdrop-blur-sm
                    border border-white/10 
                    group-hover:border-white/20 group-hover:bg-white/[0.06]
                    transition-all duration-300
                    p-3 md:p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-lg bg-brand-400/10 
                      flex items-center justify-center group-hover:bg-brand-400/20 transition-colors"
                      >
                        <svg
                          className="w-4 h-4 md:w-5 md:h-5 text-brand-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d={item.icon}
                          />
                        </svg>
                      </div>
                      <span className="text-white/90 font-medium text-sm md:text-base">
                        {item.device}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0 flex items-center justify-center w-8 md:w-12">
                  <div className="relative">
                    <svg
                      className="w-5 h-5 md:w-6 md:h-6 text-brand-400/40 group-hover:text-brand-400/70 transition-colors"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M13.22 19.03a.75.75 0 01-.02-1.06L17.94 13H4.75a.75.75 0 010-1.5h13.19l-4.74-4.97a.75.75 0 011.08-1.04l6 6.25a.75.75 0 010 1.04l-6 6.25a.75.75 0 01-1.06.02z" />
                    </svg>
                    {/* Arrow trail effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg
                        className="w-5 h-5 md:w-6 md:h-6 text-brand-400/30 -translate-x-2"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M13.22 19.03a.75.75 0 01-.02-1.06L17.94 13H4.75a.75.75 0 010-1.5h13.19l-4.74-4.97a.75.75 0 011.08-1.04l6 6.25a.75.75 0 010 1.04l-6 6.25a.75.75 0 01-1.06.02z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Right: Limitation Badge */}
                <div className="w-[140px] md:w-[160px]">
                  <div
                    className="relative inline-flex items-center justify-center gap-1.5 rounded-full w-full
                    bg-gradient-to-r from-brand-600/80 to-brand-500/80
                    px-4 py-2 md:px-5 md:py-2.5
                    border border-brand-400/20
                    shadow-[0_2px_20px_rgba(99,99,216,0.25)]
                    group-hover:shadow-[0_4px_30px_rgba(99,99,216,0.4)]
                    group-hover:scale-105
                    transition-all duration-300"
                  >
                    <span className="text-white font-semibold text-sm md:text-base tracking-wide">
                      {item.limitation}
                    </span>
                    <span className="text-brand-200/70 text-xs md:text-sm font-medium">
                      Only
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Sound Blanket - The Complete Solution */}
        <FadeIn delay={300} className="relative mt-8">
          {/* Connecting line from above */}
          <div className="absolute left-1/2 -top-8 w-px h-8 bg-gradient-to-b from-transparent via-brand-400/40 to-brand-400" />

          <div
            className="relative rounded-2xl md:rounded-3xl overflow-hidden
              bg-gradient-to-br from-brand-800/70 via-brand-700/50 to-brand-800/70
              border border-brand-400/30
              shadow-[0_8px_60px_rgba(99,99,216,0.25),inset_0_1px_0_rgba(255,255,255,0.1)]
              p-6 md:p-8"
          >
            {/* Top glow line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-20 bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.3)_0%,transparent_70%)] pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <p className="text-brand-300 text-xs uppercase tracking-[0.2em] mb-2">
                  The Sound Blanket
                </p>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                  All Six.{" "}
                  <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                    One System.
                  </span>
                </h3>
                <p className="text-brand-200 text-base max-w-md">
                  The first wellness technology to integrate six core regulatory
                  inputs into a single, elegant system.
                </p>
              </div>

              {/* Feature pills - 3x2 grid */}
              <div className="grid grid-cols-3 gap-2">
                {features.map((feature, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold text-center
                      bg-emerald-500/20 text-emerald-300 border border-emerald-400/30
                      shadow-[0_0_10px_rgba(52,211,153,0.2)]"
                  >
                    ✓ {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Section Handoff - entire block is clickable */}
        <FadeIn delay={400} className="mt-16 md:mt-20">
          <button
            onClick={(e) => {
              e.preventDefault();
              const nextSection = document.getElementById("comparison-table-section");
              if (nextSection) {
                const yOffset = -20;
                const y = nextSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: "smooth" });
              }
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              const nextSection = document.getElementById("comparison-table-section");
              if (nextSection) {
                const yOffset = -20;
                const y = nextSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: "smooth" });
              }
            }}
            className="w-full text-center cursor-pointer touch-manipulation"
            aria-label="Scroll to next section"
          >
            <p className="inline-block text-xl md:text-2xl lg:text-3xl font-display font-medium text-brand-100 leading-relaxed">
              Most people use these as{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-white font-semibold">
                  separate products
                </span>
                <span
                  className="absolute inset-x-[-8px] -bottom-1 top-1/2 bg-brand-400/30 blur-xl rounded-full"
                  aria-hidden="true"
                />
              </span>
              .
            </p>
            {/* Animated arrow pointing down */}
            <div className="mt-6 flex justify-center">
              <svg
                className="w-6 h-6 text-brand-400 animate-bounce"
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
