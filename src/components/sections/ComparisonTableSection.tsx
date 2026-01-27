"use client";

import { useState } from "react";
import FadeIn from "@/components/FadeIn";
import CircleDivider from "../CircleDivider";
import { trackCTAClicked } from "@/lib/analytics";

interface ComparisonTableSectionProps {
  onOpenModal: () => void;
}

// Check icon component
const CheckIcon = () => (
  <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
    <svg
      className="w-3.5 h-3.5 text-emerald-400"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  </div>
);

// X icon component
const XIcon = () => (
  <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
    <svg
      className="w-3 h-3 text-red-400/70"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  </div>
);

// Partial icon component
const PartialIcon = () => (
  <div className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto">
    <svg
      className="w-3 h-3 text-amber-400/70"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  </div>
);

// N/A icon component
const NAIcon = () => (
  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mx-auto">
    <span className="text-[8px] text-white/40 font-medium">N/A</span>
  </div>
);

const competitors = [
  {
    name: "Vibroacoustic Furniture",
    price: "$1.5k–$10k+",
    frequency: { text: "Low Frequency Only", sub: "(Headphones)" },
    vibration: "partial",
    grounding: false,
    emf: false,
    noSub: false,
    materials: { text: "Synthetic", sub: "Foam-Based" },
    integrated: "Vibration Only",
  },
  {
    name: "Thermal Sleep Systems",
    price: "$4,000+",
    frequency: { text: "N/A", sub: null },
    vibration: false,
    grounding: false,
    emf: false,
    noSub: false,
    materials: { text: "Synthetic Based", sub: null },
    integrated: "Temperature Only",
  },
  {
    name: "EMF Blanket",
    price: "~$600+",
    frequency: { text: "N/A", sub: null },
    vibration: false,
    grounding: false,
    emf: true,
    noSub: "na",
    materials: { text: "Silver Based", sub: "Fabric" },
    integrated: "Shielding Only",
  },
  {
    name: "Weighted Blankets",
    price: "~$200+",
    frequency: { text: "N/A", sub: null },
    vibration: false,
    grounding: false,
    emf: false,
    noSub: "na",
    materials: { text: "Polyester", sub: "Synthetic Beads" },
    integrated: "Pressure Only",
  },
  {
    name: "Grounding Fabrics",
    price: "~$150+",
    frequency: { text: "N/A", sub: null },
    vibration: false,
    grounding: true,
    emf: false,
    noSub: "na",
    materials: { text: "Natural Fibers", sub: "+ Conductive" },
    integrated: "Grounding Only",
  },
];

const mobileCompetitors = [
  {
    name: "Vibroacoustic Furniture",
    price: "$1.5k–$10k+",
    focus: "Vibration Only",
    materials: "Foam-Based",
    frequencyResponse: "Low Frequency Only (Headphones)",
    vibrationPartial: true,
    noSubNo: true,
  },
  {
    name: "Thermal Sleep Systems",
    price: "$4,000+",
    focus: "Temperature Only",
    materials: "Synthetic",
    frequencyResponse: "N/A",
    noSubNo: true,
  },
  {
    name: "EMF Blanket",
    price: "~$600+",
    focus: "Shielding Only",
    materials: "Silver-lined",
    frequencyResponse: "N/A",
    emfYes: true,
    noSubNA: true,
  },
  {
    name: "Weighted Blankets",
    price: "~$200+",
    focus: "Pressure Only",
    materials: "Polyester",
    frequencyResponse: "N/A",
    noSubNA: true,
  },
  {
    name: "Grounding Sheets",
    price: "~$150+",
    focus: "Grounding Only",
    materials: "Natural fibers",
    frequencyResponse: "N/A",
    groundingYes: true,
    noSubNA: true,
  },
];

export default function ComparisonTableSection({
  onOpenModal,
}: ComparisonTableSectionProps) {
  const [showAlternatives, setShowAlternatives] = useState(false);

  const renderFeatureIcon = (value: boolean | string) => {
    if (value === true) return <CheckIcon />;
    if (value === false) return <XIcon />;
    if (value === "partial") return <PartialIcon />;
    if (value === "na") return <NAIcon />;
    return <XIcon />;
  };

  return (
    <section className="pt-16 pb-8 md:pt-24 md:pb-12 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/30 to-brand-950 pointer-events-none" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center mb-10 md:mb-14">
          <p className="text-emerald-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
            The Complete System
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight">
            <span className="text-white">What </span>
            <span className="bg-gradient-to-r from-brand-400 to-emerald-400 bg-clip-text text-transparent">
              One
            </span>
            <span className="text-white"> Sound Blanket</span>
            <br />
            <span className="bg-gradient-to-r from-brand-400 to-emerald-400 bg-clip-text text-transparent">
              Replaces
            </span>
          </h2>
        </FadeIn>

        {/* Desktop Table */}
        <FadeIn delay={200} className="hidden lg:block">
          <div
            className="relative rounded-2xl overflow-hidden
              bg-gradient-to-b from-white/[0.08] to-white/[0.02]
              border border-white/10
              shadow-[0_8px_60px_rgba(0,0,0,0.4)]
              backdrop-blur-sm"
          >
            <table className="w-full table-fixed">
              <colgroup>
                <col className="w-[16%]" />
                <col className="w-[10.5%]" />
                <col className="w-[12%]" />
                <col className="w-[9%]" />
                <col className="w-[9%]" />
                <col className="w-[9%]" />
                <col className="w-[9%]" />
                <col className="w-[12%]" />
                <col className="w-[12%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-white/10">
                  {[
                    "Category",
                    "Cost",
                    "Frequency",
                    "Vibration",
                    "Grounding",
                    "EMF",
                    "No Subscription",
                    "Materials",
                    "Integrated System",
                  ].map((header, i) => (
                    <th
                      key={i}
                      className={`p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider ${
                        i === 0
                          ? "text-left"
                          : i === 8
                          ? "text-right"
                          : "text-center"
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Sound Blanket Row - Highlighted */}
                <tr className="bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-brand-500/10 border-b border-emerald-400/20">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col">
                        <span className="text-white font-bold text-base leading-tight">
                          Sound Blanket
                        </span>
                        <span className="inline-flex w-fit px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 mt-0.5">
                          Best Value
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-center whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      All-in-One
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-emerald-300 text-[10px] font-medium leading-tight">
                        Full Spectrum
                      </span>
                      <span className="text-emerald-400/70 text-[9px]">
                        (No Headphones)
                      </span>
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex flex-col items-center gap-0.5">
                      <CheckIcon />
                      <span className="text-[9px] text-emerald-300 font-medium">
                        Full-body
                      </span>
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    <CheckIcon />
                  </td>
                  <td className="p-3 text-center">
                    <CheckIcon />
                  </td>
                  <td className="p-3 text-center">
                    <CheckIcon />
                  </td>
                  <td className="p-3 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-emerald-300 text-[10px] font-medium">
                        All-Natural
                      </span>
                      <span className="text-emerald-400/70 text-[9px]">
                        + EMF Shield
                      </span>
                    </div>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex flex-col items-end">
                      <span className="text-emerald-300 font-semibold text-[10px]">
                        Vibration + Ground
                      </span>
                      <span className="text-emerald-400/70 text-[9px]">
                        + Shielding
                      </span>
                    </div>
                  </td>
                </tr>

                {/* Competitor Rows */}
                {competitors.map((comp, i) => (
                  <tr
                    key={i}
                    className={`${
                      i < competitors.length - 1
                        ? "border-b border-white/5"
                        : ""
                    } hover:bg-white/[0.02] transition-colors`}
                  >
                    <td className="p-3">
                      <span className="text-brand-200 font-medium text-sm">
                        {comp.name}
                      </span>
                    </td>
                    <td className="p-3 text-center whitespace-nowrap">
                      <span className="text-sm font-semibold text-brand-300">
                        {comp.price}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-brand-400/70 text-[10px] leading-tight">
                          {comp.frequency.text}
                        </span>
                        {comp.frequency.sub && (
                          <span className="text-brand-400/50 text-[9px]">
                            {comp.frequency.sub}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      {comp.vibration === "partial" ? (
                        <div className="flex flex-col items-center gap-0.5">
                          <PartialIcon />
                          <span className="text-[8px] text-amber-400/70">
                            Partial
                          </span>
                        </div>
                      ) : (
                        renderFeatureIcon(comp.vibration)
                      )}
                    </td>
                    <td className="p-3 text-center">
                      {renderFeatureIcon(comp.grounding)}
                    </td>
                    <td className="p-3 text-center">
                      {renderFeatureIcon(comp.emf)}
                    </td>
                    <td className="p-3 text-center">
                      {renderFeatureIcon(comp.noSub)}
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-brand-400/70 text-[10px]">
                          {comp.materials.text}
                        </span>
                        {comp.materials.sub && (
                          <span className="text-brand-400/50 text-[9px]">
                            {comp.materials.sub}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <span className="text-brand-400/70 text-[10px]">
                        {comp.integrated}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        {/* Mobile Cards */}
        <FadeIn delay={200} className="lg:hidden space-y-8">
          {/* Sound Blanket Card - System Stack */}
          <div
            className="relative rounded-2xl overflow-hidden
              bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-brand-500/10
              border border-emerald-400/30
              shadow-[0_4px_40px_rgba(52,211,153,0.15)]
              p-6"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-brand-400 font-bold text-2xl">
                Sound Blanket
              </h3>
              <span className="inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Integrated System
              </span>
            </div>

            {/* System Stack - Bullet List */}
            <div className="space-y-4">
              {[
                { text: "Vibroacoustic therapy", sub: "Full spectrum, no headphones" },
                { text: "Bio-electric grounding", sub: null },
                { text: "EMF shielding liner", sub: null },
                { text: "Natural materials", sub: "Silver-infused bamboo & cotton" },
                { text: "No subscription required", sub: "One-time purchase" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-5 h-5 text-emerald-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <span className="text-white font-medium text-base">
                      {item.text}
                    </span>
                    {item.sub && (
                      <span className="text-emerald-400/70 text-sm block mt-0.5">
                        {item.sub}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typical Alternatives - Fragmentation Ladder */}
          <div
            className="relative rounded-xl overflow-hidden
              bg-white/[0.02] border border-white/5 p-5 mt-4"
          >
            {/* Closed State - Minimal Tease */}
            {!showAlternatives && (
              <>
                {/* One-liner */}
                <p className="text-white text-lg font-semibold mb-4">
                  Most alternatives solve one input.
                </p>

                {/* Stack Cost Preview */}
                <div className="mb-5 pt-4 border-t border-white/10">
                  <div className="flex items-start gap-2 mb-2">
                    <svg className="w-5 h-5 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <p className="text-brand-100 text-base font-semibold">
                        What people typically spend
                      </p>
                      <p className="text-red-400/80 text-sm font-medium uppercase tracking-wide">
                        stacking alternatives
                      </p>
                    </div>
                  </div>
                  <p className="text-red-400 text-2xl font-bold">
                    $1,500–$10,000+
                  </p>
                </div>

                {/* Expand CTA */}
                <div className="relative group">
                  <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-red-500/50 via-orange-500/50 to-red-500/50 opacity-70 group-hover:opacity-100 transition-opacity" />
                  <button
                    onClick={() => setShowAlternatives(true)}
                    className="relative w-full py-3.5 px-6 rounded-xl bg-brand-950/90 text-white text-base font-semibold 
                      hover:bg-brand-950/80 transition-all flex items-center justify-center gap-2"
                  >
                    <span>See what people usually stack</span>
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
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
                </div>
              </>
            )}

            {/* Open State - Explanatory */}
            {showAlternatives && (
              <>
                {/* Synthesis Line */}
                <p className="text-white text-lg font-semibold mb-5">
                  To match one Sound Blanket, people often combine 2–4 separate products.
                </p>

                {/* Expanded List with Tradeoffs */}
                <div className="space-y-4 mb-5">
                  {[
                    { 
                      name: "Sound beds", 
                      limitation: "Vibration only", 
                      tradeoff: "requires dedicated furniture",
                      price: "~$1.5k–$10k+" 
                    },
                    { 
                      name: "Grounding sheets", 
                      limitation: "Grounding only", 
                      tradeoff: "no nervous system regulation",
                      price: "~$150+" 
                    },
                    { 
                      name: "EMF blankets", 
                      limitation: "Shielding only", 
                      tradeoff: "no active relaxation input",
                      price: "~$600+" 
                    },
                    { 
                      name: "Weighted blankets", 
                      limitation: "Pressure only", 
                      tradeoff: "no frequency or grounding",
                      price: "~$200+" 
                    },
                    { 
                      name: "Thermal systems", 
                      limitation: "Temperature only", 
                      tradeoff: "requires ongoing subscription",
                      price: "~$4,000+" 
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="pb-3 border-b border-white/5 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-brand-200 text-base font-medium">{item.name}</span>
                        <span className="text-brand-200 text-base font-semibold">{item.price}</span>
                      </div>
                      <p className="text-base">
                        <span className="text-red-400 font-medium">{item.limitation}</span>
                        <span className="text-brand-200 font-semibold"> — {item.tradeoff}</span>
                      </p>
                    </div>
                  ))}
                </div>
                
                {/* Collapse Button */}
                <button
                  onClick={() => setShowAlternatives(false)}
                  className="w-full py-2.5 text-brand-400/60 text-sm hover:text-brand-300 transition-colors flex items-center justify-center gap-1"
                >
                  <svg
                    className="w-4 h-4 rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                  <span>Collapse</span>
                </button>
              </>
            )}
          </div>

        </FadeIn>

        {/* Bottom CTA */}
        <FadeIn delay={300} className="text-center mt-12">
          {/* Cost Reality Line */}
          <p className="text-brand-300 text-base mb-3">
            Most people end up stacking 2–3 separate products — and spend more in the process.
          </p>
          
          {/* Value Proposition */}
          <p className="text-white text-xl font-semibold mb-6">
            Choose a <span className="text-emerald-400">single system</span> designed to support the whole body.
          </p>
          
          <button
            onClick={() => {
              trackCTAClicked("comparison_table", "See Early Bird Pricing");
              const pricingSection = document.getElementById("pricing-section");
              if (pricingSection) {
                const offset = -80;
                const elementPosition = pricingSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY + offset;
                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth",
                });
              }
            }}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-bold text-lg
              bg-gradient-to-r from-brand-500 to-brand-400 text-white
              shadow-[0_4px_30px_rgba(99,99,216,0.4)]
              hover:shadow-[0_4px_50px_rgba(99,99,216,0.6)]
              hover:scale-[1.03] active:scale-[0.98]
              transition-all duration-300
              relative overflow-hidden group"
          >
            <span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
              -translate-x-full group-hover:translate-x-full transition-transform duration-700"
            />
            <span className="relative z-10">See Early Bird Pricing</span>
            <svg
              className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform"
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
        </FadeIn>
      </div>
      <CircleDivider className="mt-8" />
    </section>
  );
}
