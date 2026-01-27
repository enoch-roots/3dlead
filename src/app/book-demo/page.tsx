export default function BookDemoPage() {
  return (
    <div className="min-h-screen bg-brand-950">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)]" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.15)_0%,transparent_60%)] pointer-events-none" />
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.15)_0%,transparent_60%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 pt-16 pb-12">
        <div className="max-w-2xl mx-auto text-center">
          {/* Badge */}
          {/* <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 bg-gradient-to-r from-brand-500/25 to-teal-400/20 border border-brand-400/40 text-brand-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Experience: Guided
          </span> */}

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold mb-6 text-white">
            Experience:
            <br />
            <span className="bg-gradient-to-r from-brand-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
              A Guided Nervous System Reset
            </span>
          </h1>

          <p className="text-lg md:text-xl text-brand-200/90 max-w-xl mx-auto mb-10">
            Schedule a guided <strong>nervous system release</strong>.
            <i>&nbsp;Ground yourself and let go</i> into the depths of{" "}
            <strong>vibroacoustic relaxation</strong> in an exclusive,{" "}
            <i>intimate setting. </i>
            <br />
            <strong>Come alone, or bring friends!</strong>
          </p>

          {/* Info Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-800/50 border border-brand-700/50">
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
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-brand-200 text-sm font-medium">
                ~1 Hour
              </span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-800/50 border border-brand-700/50">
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
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-brand-200 text-sm font-medium">
                Austin, TX
              </span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30">
              <svg
                className="w-5 h-5 text-emerald-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <span className="text-emerald-300 text-sm font-medium">
                Groups Welcome
              </span>
            </div>
          </div>

          {/* Big CTA Button */}
          <a
            href="https://link.digitalstackmedia.com/widget/bookings/austin-group-demos"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl font-extrabold text-xl bg-gradient-to-r from-[#34d399] to-[#6ee7b7] text-brand-950 shadow-[0_0_40px_rgba(52,211,153,0.5),0_0_30px_rgba(52,211,153,0.3)] hover:shadow-[0_0_60px_rgba(52,211,153,0.7),0_0_50px_rgba(52,211,153,0.4)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 overflow-hidden"
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

            <svg
              className="w-6 h-6 relative z-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="relative z-10">Book Demo</span>
            <svg
              className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>

          {/* Footer Note */}
          <p className="mt-10 text-brand-500 text-sm">
            Questions? Email us at{" "}
            <a
              href="mailto:team@soundblanket.io"
              className="text-brand-400 hover:text-white transition-colors underline underline-offset-2"
            >
              team@soundblanket.io
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
