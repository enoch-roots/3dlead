"use client";

import { useState } from "react";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { VideoModal } from "@/components/sections";

export default function SolutionSection() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section
      id="solution-section"
      className="py-12 md:py-20 px-4 relative overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute top-0 left-0 w-full h-full 
        bg-gradient-to-b from-brand-900/50 via-transparent to-transparent pointer-events-none"
      />
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] 
        bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.1)_0%,transparent_60%)] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Solution Intro - Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 lg:mb-24">
          {/* Left: Text Content */}
          <FadeIn direction="right" className="text-center lg:text-left">
            <h2 className="text-4xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
              <span className="text-white">A System Designed for </span>
              <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-[#7dd3a8] bg-clip-text text-transparent">
                Better Sleep
              </span>
            </h2>

            <p className="text-brand-300/90 text-base md:text-lg leading-relaxed mb-8">
              Searching for something that engages the body as deeply as the
              mind? Sound Blanket creates a grounded sleep environment designed
              to{" "}
              <em className="not-italic bg-gradient-to-r from-[#5ab88a] to-[#a8e6cf] bg-clip-text text-transparent">
                calm
              </em>{" "}
              sensory overload,{" "}
              <em className="not-italic bg-gradient-to-r from-[#5ab88a] to-[#a8e6cf] bg-clip-text text-transparent">
                ease
              </em>{" "}
              physical tension, and{" "}
              <em className="not-italic bg-gradient-to-r from-[#5ab88a] to-[#a8e6cf] bg-clip-text text-transparent">
                support{" "}
              </em>
              a smoother transition into rest.
            </p>

            {/* CTA Button - Opens Video Modal */}
            <div className="flex justify-center lg:justify-start">
              <button
                onClick={() => setShowVideo(true)}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base
                    bg-gradient-to-r from-brand-600 to-brand-400 text-white
                    shadow-[0_4px_30px_rgba(99,99,216,0.4)]
                    hover:shadow-[0_4px_50px_rgba(99,99,216,0.6)]
                    hover:scale-[1.02] active:scale-[0.99]
                    transition-all duration-300
                    relative overflow-hidden group"
              >
                <span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                  -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                />
                <svg
                  className="relative z-10 w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span className="relative z-10">See How It Works</span>
              </button>
            </div>
          </FadeIn>

          {/* Right: Ikigai Image */}
          <FadeIn
            direction="left"
            delay={200}
            className="relative flex items-center justify-center mt-8 lg:mt-0"
          >
            <div className="relative w-[92vw] h-[92vw] max-w-[420px] max-h-[420px] sm:w-[420px] sm:h-[420px] md:w-[500px] md:h-[500px] lg:w-[580px] lg:h-[580px]">
              {/* Outer glow ring - blurs outward from edge */}
              <div
                className="absolute inset-0 rounded-full
                  bg-[radial-gradient(circle_at_center,transparent_45%,rgba(139,92,246,0.25)_50%,rgba(99,99,216,0.15)_60%,rgba(79,70,229,0.08)_70%,transparent_85%)]
                  blur-2xl pointer-events-none scale-110"
              />
              {/* Inner soft glow */}
              <div
                className="absolute inset-0 rounded-full
                  shadow-[0_0_60px_20px_rgba(139,92,246,0.15),0_0_100px_40px_rgba(99,99,216,0.1),0_0_140px_60px_rgba(79,70,229,0.05)]
                  pointer-events-none"
              />
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/images/iki-3.png"
                  alt="Sound Blanket - Ikigai visualization"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 580px"
                  loading="lazy"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal isOpen={showVideo} onClose={() => setShowVideo(false)} />
    </section>
  );
}
