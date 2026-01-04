"use client";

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
    price: "~$1,400+",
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
    price: "~$1,400+",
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
  const renderFeatureIcon = (value: boolean | string) => {
    if (value === true) return <CheckIcon />;
    if (value === false) return <XIcon />;
    if (value === "partial") return <PartialIcon />;
    if (value === "na") return <NAIcon />;
    return <XIcon />;
  };

  return (
    <section className="py-16 md:py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/30 to-brand-950 pointer-events-none" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center mb-10 md:mb-14">
          <p className="text-emerald-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
            Compare & Decide
          </p>
          <h2 className="text-4xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
            <span className="bg-gradient-to-r from-brand-400 to-emerald-400 bg-clip-text text-transparent">
              Sound Blanket
            </span>
            <br className="md:hidden" />
            <span className="text-white md:ml-1"> Compared</span>
          </h2>
          <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
            No other sleep product combines vibration therapy, grounding, EMF
            shielding, and natural materials into one complete system.
          </p>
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
                    <div className="flex flex-col items-center">
                      <span className="text-lg font-bold text-emerald-400">
                        $699
                      </span>
                      <span className="text-[9px] text-emerald-400/80 font-medium">
                        (Early Bird)
                      </span>
                    </div>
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
        <FadeIn delay={200} className="lg:hidden space-y-4">
          {/* Sound Blanket Card - Highlighted */}
          <div
            className="relative rounded-2xl overflow-hidden
              bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-brand-500/10
              border border-emerald-400/30
              shadow-[0_4px_40px_rgba(52,211,153,0.15)]
              p-5"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="text-white font-bold text-lg">
                    Sound Blanket
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    Best Value
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex flex-col items-end">
                  <span className="text-2xl font-bold text-emerald-400">
                    $699
                  </span>
                  <span className="text-[10px] text-emerald-400/80 font-medium">
                    (Early Bird)
                  </span>
                </div>
              </div>
            </div>

            {/* Frequency Response */}
            <div className="mb-3 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-400/20">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-emerald-400/70 uppercase tracking-wide">
                  Frequency
                </span>
                <span className="text-xs text-emerald-300 font-medium">
                  Full Spectrum (No Headphones Needed)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-4">
              {["Vibration", "Grounding", "EMF", "No Subscription"].map(
                (feature, i) => (
                  <div
                    key={i}
                    className="text-center p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/20"
                  >
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-1">
                      <svg
                        className="w-4 h-4 text-emerald-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-[10px] text-emerald-300 font-medium">
                      {feature}
                    </span>
                  </div>
                )
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-emerald-400/20">
              <div className="flex flex-col">
                <span className="text-sm text-emerald-300 font-medium">
                  All-Natural Materials
                </span>
                <span className="text-[10px] text-emerald-400/70">
                  + EMF Shielding
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-semibold text-emerald-300">
                  Vibration + Grounding
                </span>
                <span className="text-[10px] text-emerald-400/70">
                  + Shielding
                </span>
              </div>
            </div>
          </div>

          {/* Competitor Cards */}
          {mobileCompetitors.map((product, i) => (
            <div
              key={i}
              className="relative rounded-xl overflow-hidden
                bg-white/[0.03] border border-white/10
                p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-brand-200 font-medium text-sm">
                  {product.name}
                </span>
                <span className="text-base font-semibold text-brand-300 whitespace-nowrap">
                  {product.price}
                </span>
              </div>

              {/* Frequency Response */}
              <div className="mb-3 flex items-center justify-between px-2 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-[10px] text-brand-400/50 uppercase tracking-wide">
                  Frequency
                </span>
                <span className="text-xs text-brand-400/70">
                  {product.frequencyResponse}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-3">
                {/* Vibration */}
                <div className="flex items-center gap-1">
                  {product.vibrationPartial ? <PartialIcon /> : <XIcon />}
                  <span className="text-xs text-brand-400/60">Vibration</span>
                </div>
                {/* Grounding */}
                <div className="flex items-center gap-1">
                  {product.groundingYes ? <CheckIcon /> : <XIcon />}
                  <span className="text-xs text-brand-400/60">Grounding</span>
                </div>
                {/* EMF */}
                <div className="flex items-center gap-1">
                  {product.emfYes ? <CheckIcon /> : <XIcon />}
                  <span className="text-xs text-brand-400/60">EMF</span>
                </div>
                {/* No Subscription */}
                <div className="flex items-center gap-1">
                  {product.noSubNA ? (
                    <NAIcon />
                  ) : product.noSubNo ? (
                    <XIcon />
                  ) : (
                    <CheckIcon />
                  )}
                  <span className="text-xs text-brand-400/60">
                    No Subscription
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-brand-400/50">{product.materials}</span>
                <span className="text-brand-400/70">{product.focus}</span>
              </div>
            </div>
          ))}
        </FadeIn>

        {/* Bottom CTA */}
        <FadeIn delay={300} className="text-center mt-10">
          <p className="text-brand-300/70 text-sm mb-4">
            Choose a sleep system designed to support the whole body.
          </p>
          <button
            onClick={() => {
              trackCTAClicked("comparison_table", "Get Priority Access");
              onOpenModal();
            }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base
              bg-gradient-to-r from-emerald-500 to-teal-500 text-white
              shadow-[0_4px_30px_rgba(52,211,153,0.4)]
              hover:shadow-[0_4px_50px_rgba(52,211,153,0.6)]
              hover:scale-[1.03] active:scale-[0.98]
              transition-all duration-300
              relative overflow-hidden group"
          >
            <span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
              -translate-x-full group-hover:translate-x-full transition-transform duration-700"
            />
            <span className="relative z-10">Get Priority Access</span>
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
      <CircleDivider className="mt-16" />
    </section>
  );
}
