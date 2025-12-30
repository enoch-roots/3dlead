"use client";

import EmailCapture from "@/components/EmailCapture";
import FadeIn from "@/components/FadeIn";
import WatchVideoButton from "@/components/WatchVideoButton";

interface HeroSectionProps {
  onWatchVideo: () => void;
}

export default function HeroSection({ onWatchVideo }: HeroSectionProps) {
  return (
    <section className="min-h-[100vh] flex flex-col items-center justify-between px-4 pt-12 md:pt-18 pb-4">
      {/* Top: Headline */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-extrabold leading-tight tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          <span className="relative inline-block">
            <span
              className="bg-gradient-to-r from-[#8b5cf6] via-[#a78bfa] to-[#c4b5fd] bg-clip-text text-transparent 
                drop-shadow-[-2px_2px_0_rgba(0,0,0,0.55)]"
            >
              Sound Blanket
            </span>
            <span
              className="absolute -right-[0.7em] top-[0.1em] text-[0.4em] bg-gradient-to-r from-[#8b5cf6] via-[#a78bfa] to-[#c4b5fd] bg-clip-text text-transparent opacity-60
                drop-shadow-[-2px_2px_0_rgba(0,0,0,0.45)]"
            >
              ™
            </span>
          </span>
        </h1>
        <FadeIn delay={5} forceAnimate blur skeleton>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-medium italic text-brand-100 mt-2 leading-[1.15] tracking-tight max-w-lg mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            What Sound{" "}
            <span
              className="bg-gradient-to-r from-[#34d399] via-[#6ee7b7] to-[#a7f3d0] bg-clip-text text-transparent"
              style={{
                filter: "drop-shadow(0 0 20px rgba(52, 211, 153, 0.5))",
              }}
            >
              Feels
            </span>{" "}
            Like
          </h2>
        </FadeIn>
        {/* Description */}
        <FadeIn delay={105} forceAnimate blur skeleton>
          <p className="text-center text-white/80 text-sm md:text-base lg:text-base font-medium max-w-md mx-auto mt-2 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
            Vibroacoustic sleep technology designed to quiet the mind, ground
            the body, and support deeper rest.
          </p>
        </FadeIn>
      </div>

      {/* Bottom: CTA at fold */}
      <div
        id="hero-capture"
        className="w-full max-w-md mx-auto mb-6 md:mb-10 mt-auto"
      >
        <EmailCapture />

        {/* Scroll indicator */}
        <button
          onClick={() =>
            document
              .getElementById("three-tech")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="mt-3 flex items-center justify-center gap-1 text-brand-300/70 text-xs text-center 
          hover:text-brand-300 transition-colors cursor-pointer mx-auto group"
        >
          <span>↓</span>
        </button>
      </div>

      {/* Watch Video Button - fixed position, doesn't affect flex layout */}
      <div className="hidden md:contents">
        <WatchVideoButton onClick={onWatchVideo} />
      </div>
    </section>
  );
}
