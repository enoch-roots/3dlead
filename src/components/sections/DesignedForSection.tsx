"use client";

export default function DesignedForSection() {
  return (
    <section className="pt-0 pb-16 md:pt-0 md:pb-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/30 to-brand-950 pointer-events-none" />

      {/* Ambient effects */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
            <span className="text-white">Designed With</span>
            <br className="md:hidden" />
            <span className="hidden md:inline"> </span>
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              You In Mind
            </span>
          </h2>
          <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
            Whether you&apos;re seeking better sleep, recovery, or holistic
            wellness, the Sound Blanket fits into any sleep or wellness routine.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Restless Sleepers */}
          <div
            className="group relative rounded-2xl overflow-hidden
              bg-gradient-to-br from-white/[0.08] to-white/[0.02]
              border border-white/10
              hover:border-emerald-400/30
              shadow-[0_4px_40px_rgba(0,0,0,0.3)]
              hover:shadow-[0_8px_50px_rgba(52,211,153,0.15)]
              transition-all duration-300
              p-6 md:p-8"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-emerald-400/50 transition-colors" />

            {/* Glow effect */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/0 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-500" />

            {/* Icon */}
            <div
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 
              flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300
              border border-brand-400/20 group-hover:border-emerald-400/40"
            >
              <svg
                className="w-8 h-8 text-brand-400 group-hover:text-emerald-400 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                />
              </svg>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
              Restless Sleepers
            </h3>
            <p className="text-brand-300/70 leading-relaxed text-sm">
              Designed to help calm racing thoughts and ease tension with gentle
              vibrations, while grounding your body to facilitate deeper rest.
            </p>
          </div>

          {/* Meditators */}
          <div
            className="group relative rounded-2xl overflow-hidden
              bg-gradient-to-br from-white/[0.08] to-white/[0.02]
              border border-white/10
              hover:border-emerald-400/30
              shadow-[0_4px_40px_rgba(0,0,0,0.3)]
              hover:shadow-[0_8px_50px_rgba(52,211,153,0.15)]
              transition-all duration-300
              p-6 md:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-emerald-400/50 transition-colors" />
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/0 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-500" />

            <div
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 
              flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300
              border border-brand-400/20 group-hover:border-emerald-400/40"
            >
              <svg
                className="w-8 h-8 text-brand-400 group-hover:text-emerald-400 transition-colors"
                viewBox="0 0 24 24"
              >
                {/* Yin Yang symbol */}
                {/* Outer circle */}
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                {/* Dark half (left) */}
                <path
                  d="M12 2a10 10 0 0 0 0 20 5 5 0 0 0 0-10 5 5 0 0 1 0-10z"
                  fill="currentColor"
                />
                {/* Light dot in dark half */}
                <circle
                  cx="12"
                  cy="7"
                  r="1.5"
                  fill="currentColor"
                  className="text-brand-900"
                />
                {/* Dark dot in light half */}
                <circle cx="12" cy="17" r="1.5" fill="currentColor" />
              </svg>
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
              Meditators
            </h3>
            <p className="text-brand-300/70 leading-relaxed text-sm">
              Enhance your practice with vibroacoustic frequencies that deepen
              relaxation and support mindfulness.
            </p>
          </div>

          {/* Wellness Enthusiasts */}
          <div
            className="group relative rounded-2xl overflow-hidden
              bg-gradient-to-br from-white/[0.08] to-white/[0.02]
              border border-white/10
              hover:border-emerald-400/30
              shadow-[0_4px_40px_rgba(0,0,0,0.3)]
              hover:shadow-[0_8px_50px_rgba(52,211,153,0.15)]
              transition-all duration-300
              p-6 md:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-emerald-400/50 transition-colors" />
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/0 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-500" />

            <div
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 
              flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300
              border border-brand-400/20 group-hover:border-emerald-400/40"
            >
              <svg
                className="w-8 h-8 text-brand-400 group-hover:text-emerald-400 transition-colors"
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
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
              Wellness Enthusiasts
            </h3>
            <p className="text-brand-300/70 leading-relaxed text-sm">
              Fits naturally into recovery-focused wellness routines to support
              rest, comfort, and intentional unwinding.
            </p>
          </div>

          {/* Energy Healers */}
          <div
            className="group relative rounded-2xl overflow-hidden
              bg-gradient-to-br from-white/[0.08] to-white/[0.02]
              border border-white/10
              hover:border-emerald-400/30
              shadow-[0_4px_40px_rgba(0,0,0,0.3)]
              hover:shadow-[0_8px_50px_rgba(52,211,153,0.15)]
              transition-all duration-300
              p-6 md:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-emerald-400/50 transition-colors" />
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/0 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-500" />

            <div
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 
              flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300
              border border-brand-400/20 group-hover:border-emerald-400/40"
            >
              <svg
                className="w-8 h-8 text-brand-400 group-hover:text-emerald-400 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
              </svg>
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
              Energy Healers
            </h3>
            <p className="text-brand-300/70 leading-relaxed text-sm">
              Designed to integrate into grounding-focused and energy-aware
              wellness practices, complementing sound, breath, and
              relaxation-centered modalities.
            </p>
          </div>

          {/* Athletes */}
          <div
            className="group relative rounded-2xl overflow-hidden
              bg-gradient-to-br from-white/[0.08] to-white/[0.02]
              border border-white/10
              hover:border-emerald-400/30
              shadow-[0_4px_40px_rgba(0,0,0,0.3)]
              hover:shadow-[0_8px_50px_rgba(52,211,153,0.15)]
              transition-all duration-300
              p-6 md:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-emerald-400/50 transition-colors" />
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/0 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-500" />

            <div
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 
              flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300
              border border-brand-400/20 group-hover:border-emerald-400/40"
            >
              <svg
                className="w-8 h-8 text-brand-400 group-hover:text-emerald-400 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                />
              </svg>
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
              Athletes
            </h3>
            <p className="text-brand-300/70 leading-relaxed text-sm">
              Complements structured training and recovery routines with
              vibration-based relaxation between sessions.
            </p>
          </div>

          {/* Health Optimizers */}
          <div
            className="group relative rounded-2xl overflow-hidden
              bg-gradient-to-br from-white/[0.08] to-white/[0.02]
              border border-white/10
              hover:border-emerald-400/30
              shadow-[0_4px_40px_rgba(0,0,0,0.3)]
              hover:shadow-[0_8px_50px_rgba(52,211,153,0.15)]
              transition-all duration-300
              p-6 md:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-emerald-400/50 transition-colors" />
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/0 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-500" />

            <div
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 
              flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300
              border border-brand-400/20 group-hover:border-emerald-400/40"
            >
              <svg
                className="w-8 h-8 text-brand-400 group-hover:text-emerald-400 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                />
              </svg>
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
              Health Optimizers
            </h3>
            <p className="text-brand-300/70 leading-relaxed text-sm">
              Made for those who approach their wellbeing with intention,
              consistency, and longevity at the forefront.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
