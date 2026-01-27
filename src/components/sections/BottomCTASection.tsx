"use client";

import EmailCapture from "@/components/EmailCapture";

export default function BottomCTASection() {
  return (
    <section className="py-16 md:py-24 px-4 relative">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] 
        bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.15)_0%,transparent_60%)] pointer-events-none"
      />

      <div className="max-w-xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-4xl font-display font-bold mb-4">
            <span className="text-white">Ready to Transform </span>
            <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
              Your Sleep?
            </span>
          </h2>
          <p className="text-brand-200 text-lg font-medium">
            Thousands are discovering the future of restorative rest.
          </p>
        </div>

        <EmailCapture hideHeader analyticsSource="bottom_cta" />
      </div>
    </section>
  );
}

