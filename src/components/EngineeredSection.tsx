"use client";

import { ReactNode, useRef } from "react";
import FadeIn from "@/components/FadeIn";
import ProductInspector, { ProductInspectorRef } from "@/components/ProductInspector";

interface EngineeredSectionProps {
  id?: string;
  children?: ReactNode;
}

export default function EngineeredSection({
  id,
  children,
}: EngineeredSectionProps) {
  const inspectorRef = useRef<ProductInspectorRef>(null);

  return (
    <section id={id} className="py-16 md:py-24 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/50 to-brand-950 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.15)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center mb-12">
          <h2 className="text-4xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            <span className="text-white">Engineered for </span>
            <br className="md:hidden" />
            <span className="bg-gradient-to-r from-[#7dd3a8] via-brand-300 to-brand-400 bg-clip-text text-transparent">
              Deep Recovery
            </span>
          </h2>
          <p className="text-brand-200 text-lg md:text-xl font-medium">
            Every layer serves a purpose: supporting natural rhythms, reducing
            environmental interference, and reconnecting you to a grounded sleep
            environment.
          </p>
          
          {/* Go Deeper Button */}
          <button
            onClick={() => inspectorRef.current?.openHotspot("B")}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full
              bg-gradient-to-r from-[#7dd3a8]/20 to-brand-500/20
              border border-[#7dd3a8]/40
              text-white font-semibold text-base
              hover:from-[#7dd3a8]/30 hover:to-brand-500/30
              hover:border-[#7dd3a8]/60
              hover:shadow-[0_0_20px_rgba(125,211,168,0.3)]
              transition-all duration-300"
          >
            <span>Go Deeper</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </FadeIn>

        {/* Main content card */}
        <div
          className="relative rounded-3xl overflow-hidden
            bg-gradient-to-br from-brand-900/80 via-brand-950/90 to-brand-900/70
            border border-brand-400/10
            shadow-[0_20px_80px_rgba(99,99,216,0.08),0_8px_32px_rgba(0,0,0,0.4)]
            p-6 md:p-10"
        >
          {/* Subtle inner glows - green/purple gradient from bottom right */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(125,211,168,0.1)_0%,transparent_50%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(99,99,216,0.08)_20%,transparent_60%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(99,99,216,0.05)_0%,transparent_50%)] pointer-events-none" />

          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-[#7dd3a8]/30" />

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-l border-t border-brand-400/20 rounded-tl-3xl" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-r border-b border-[#7dd3a8]/20 rounded-br-3xl" />

          {/* Main content grid */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-12 items-start">
            {/* Left: Product Inspector with Hotspots */}
            <FadeIn direction="right" className="relative">
              <ProductInspector ref={inspectorRef} />
            </FadeIn>

            {/* Right: Feature Cards */}
            <FadeIn direction="left" delay={200} className="space-y-6">
              {/* Multi-Layer Calming System */}
              <div
                className="relative rounded-2xl overflow-hidden
                bg-gradient-to-br from-brand-800/70 to-brand-900/50
                border border-white/10
                shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                p-6"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-brand-400/50 via-brand-400/20 to-transparent" />

                <h3 className="text-xl font-display font-bold text-white mb-4">
                  Multi-Layer Sleep System
                </h3>

                <ul className="space-y-3">
                  {[
                    "18 precision haptic resonators delivering full spectrum frequencies",
                    "EMF-shielding liner designed to reduce environmental interference",
                    "Custom woven cover designed to support grounding during rest",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div
                        className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-[#7dd3a8] to-[#5ab88a] 
                        flex items-center justify-center mt-0.5 shadow-[0_0_10px_rgba(125,211,168,0.4)]"
                      >
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-brand-200/90 text-sm leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Natural Luxury, Elevated */}
              <div
                className="relative rounded-2xl overflow-hidden
                bg-gradient-to-br from-brand-800/70 to-brand-900/50
                border border-white/10
                shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                mt-6 p-6"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/20 to-brand-400/50" />

                <h3 className="text-xl font-display font-bold text-white mb-4 italic">
                  All-Natural Materials
                </h3>

                <ul className="space-y-3">
                  {[
                    "100% organic cotton comforter for breathability",
                    "100% pure silver Faraday fabric for comprehensive shielding",
                    "Premium organic bamboo cover with custom silver threading",
                    "Durable and ethically sourced construction",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div
                        className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-brand-500 to-brand-400 
                        flex items-center justify-center mt-0.5 shadow-[0_0_10px_rgba(99,99,216,0.4)]"
                      >
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-brand-200/90 text-sm leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Optional children (e.g., pricing card) */}
        {children}
      </div>
    </section>
  );
}
