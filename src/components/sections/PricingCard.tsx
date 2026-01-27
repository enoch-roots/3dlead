"use client";

import FadeIn from "@/components/FadeIn";
import { trackCTAClicked } from "@/lib/analytics";

interface PricingCardProps {
  onOpenModal: () => void;
}

export default function PricingCard({ onOpenModal }: PricingCardProps) {
  return (
    <div id="pricing-section" className="bg-brand-900 px-4">
      <FadeIn className="max-w-2xl mx-auto">
      <div
        className="relative overflow-hidden
        bg-gradient-to-b from-brand-800 to-brand-900
        border-x border-b border-brand-400/20
        shadow-[0_8px_60px_rgba(0,0,0,0.4),0_0_80px_rgba(99,99,216,0.15)]
        p-8 md:p-10 text-center"
      >
        {/* Top glow */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-24 bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.3)_0%,transparent_70%)] pointer-events-none" />

        {/* Retail price at top */}
        <p className="text-brand-200 text-3xl md:text-4xl font-display mb-4">
          Retail Price: <span className="text-white font-bold">$1,199</span>
        </p>
        
        {/* Stylish divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent mb-5" />

        <p className="text-white font-display font-bold text-xl md:text-2xl mb-2">
          Kickstarter Founder Pricing
        </p>
        <p className="text-brand-200 text-sm uppercase tracking-[0.2em] font-semibold mb-6">
          Limited Early Bird Quantity
        </p>

        <div className="mb-6">
          <p className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-[#7dd3a8] to-[#4ade80] bg-clip-text text-transparent">
            ONLY $699
          </p>
        </div>

        <button
          onClick={() => {
            trackCTAClicked("pricing_card", "Join The Waitlist");
            onOpenModal();
          }}
          className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-bold text-lg
            bg-gradient-to-r from-brand-600 to-brand-400 text-white
            shadow-[0_4px_30px_rgba(99,99,216,0.5)]
            hover:shadow-[0_4px_50px_rgba(99,99,216,0.7)]
            hover:scale-[1.02] active:scale-[0.99]
            transition-all duration-300
            relative overflow-hidden group"
        >
          <span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
            -translate-x-full group-hover:translate-x-full transition-transform duration-700"
          />
          <span className="relative z-10">Join The Waitlist</span>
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

        <div className="mt-6">
          <p className="text-base text-brand-200 font-medium mb-2">Early backer tiers will sell out quickly.</p>
          <p className="text-xl font-bold">
            <span className="text-white">Save up to </span>
            <span className="text-emerald-400 text-2xl">$500</span>
            <span className="text-white"> by backing early</span>
          </p>
        </div>
      </div>
    </FadeIn>
    </div>
  );
}

