"use client";

import Script from "next/script";

export default function BookDemoPage() {
  return (
    <div className="min-h-screen bg-brand-950">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)]" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.15)_0%,transparent_60%)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-gradient-to-r from-brand-500/25 to-teal-400/20 border border-brand-400/40 text-brand-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Book Your Experience
            </span>

            <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-4 text-white">
              Schedule a Demo
            </h1>

            <p className="text-lg text-brand-200/90 max-w-xl mx-auto mb-6">
              Experience the Sound Blanket in person. Each session is up to 1 hour 
              with small groups of up to 10 people.
            </p>

            {/* Info Cards */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-800/50 border border-brand-700/50">
                <svg className="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-brand-200 text-sm font-medium">~1 Hour Sessions</span>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-800/50 border border-brand-700/50">
                <svg className="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="text-brand-200 text-sm font-medium">Up to 10 People</span>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span className="text-emerald-300 text-sm font-medium">Groups Welcome!</span>
              </div>
            </div>

            <p className="text-brand-400 text-sm">
              Bring your partner, friends, or family — experience it together!
            </p>
          </div>

          {/* Calendar Embed Card */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-brand-800/60 to-brand-900/50 backdrop-blur-md shadow-[0_8px_50px_rgba(0,0,0,0.4)]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />
            
            {/* Calendar iframe */}
            <div className="p-4 md:p-6">
              <iframe
                src="https://link.digitalstackmedia.com/widget/booking/mWKi0CGxXRwquj5B61Uy"
                style={{ width: "100%", border: "none", overflow: "hidden", minHeight: "700px" }}
                scrolling="no"
                id="mWKi0CGxXRwquj5B61Uy_1769401018062"
              />
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-8 text-center">
            <p className="text-brand-500 text-sm">
              Questions? Email us at{" "}
              <a 
                href="mailto:hello@soundblanket.io" 
                className="text-brand-400 hover:text-white transition-colors underline underline-offset-2"
              >
                hello@soundblanket.io
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* GHL Form Embed Script */}
      <Script
        src="https://link.digitalstackmedia.com/js/form_embed.js"
        strategy="lazyOnload"
      />
    </div>
  );
}
