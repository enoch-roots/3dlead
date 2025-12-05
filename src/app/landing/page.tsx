"use client";

import { useState } from "react";
import EmailCapture from "@/components/EmailCapture";

export default function LandingPage() {
  const [showModal, setShowModal] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoTransitioning, setVideoTransitioning] = useState(false);

  const handlePlayVideo = () => {
    setVideoTransitioning(true);
    // Start the video after a brief delay to let animation begin
    setTimeout(() => {
      setVideoPlaying(true);
    }, 300);
    // Remove transition state after animation completes
    setTimeout(() => {
      setVideoTransitioning(false);
    }, 800);
  };
  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      {/* === BACKGROUND LAYERS === */}
      <div className="fixed inset-0 bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950" />

      {/* Radial glow from top */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[800px] 
        bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.2)_0%,rgba(83,44,151,0.1)_40%,transparent_70%)] 
        pointer-events-none"
      />

      {/* Side glows */}
      <div
        className="fixed top-1/4 -left-60 w-[600px] h-[800px] 
        bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.25)_0%,transparent_60%)] 
        pointer-events-none blur-3xl"
      />
      <div
        className="fixed top-1/3 -right-60 w-[600px] h-[800px] 
        bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)] 
        pointer-events-none blur-3xl"
      />

      {/* Bottom ambient */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] 
        bg-[radial-gradient(ellipse_at_bottom,rgba(62,29,119,0.3)_0%,transparent_60%)] 
        pointer-events-none"
      />

      {/* Animated pulse rings (decorative) */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-20">
        <div
          className="absolute inset-0 rounded-full border border-brand-400/30 animate-ping"
          style={{ animationDuration: "4s" }}
        />
        <div
          className="absolute inset-12 rounded-full border border-brand-400/20 animate-ping"
          style={{ animationDuration: "4s", animationDelay: "1s" }}
        />
        <div
          className="absolute inset-24 rounded-full border border-brand-400/10 animate-ping"
          style={{ animationDuration: "4s", animationDelay: "2s" }}
        />
      </div>

      {/* === CONTENT === */}
      <div className="relative z-10">
        {/* Hero Section - Optimized for conversion */}
        <section className="flex flex-col items-center justify-start px-4 pt-4 md:pt-6 pb-4">
          {/* Main Headline - Ultra Compact */}
          <div className="text-center max-w-4xl mx-auto mb-1">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight">
              <span className="text-white">Discover Your</span>
              <br className="md:hidden" />
              <span className="text-white md:inline"> </span>
              <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                Sleep Sanctuary
              </span>
            </h1>
            <h2 className="text-base md:text-xl lg:text-2xl font-display font-medium text-brand-200">
              Quieting the Mind, Grounding the Body
            </h2>
          </div>

          {/* Description - Hidden on mobile, one line on desktop */}
          <p className="hidden md:block text-center text-brand-300/80 text-sm mx-auto mb-3 whitespace-nowrap">
            The only sleep system uniting vibroacoustic tech, grounding & EMF
            shielding into one nightly ritual.
          </p>

          {/* Video Section - Bigger on desktop */}
          <div className="w-full max-w-3xl lg:max-w-4xl mx-auto mb-4">
            <div
              className="relative rounded-2xl overflow-hidden
              bg-gradient-to-b from-brand-800/60 to-brand-900/40
              border border-white/10
              shadow-[0_8px_60px_rgba(0,0,0,0.4),0_0_40px_rgba(99,99,216,0.1)]"
            >
              {/* Vimeo embed with custom overlay */}
              <div className="relative bg-black aspect-video">
                {/* Vimeo iframe - always visible, autoplay triggered on overlay click */}
                <iframe
                  src={`https://player.vimeo.com/video/1143694705?badge=0&autopause=0&title=0&byline=0&portrait=0${
                    videoPlaying ? "&autoplay=1" : ""
                  }`}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                  allowFullScreen
                  title="Product Video"
                />

                {/* Custom play overlay - shows over video thumbnail */}
                {(!videoPlaying || videoTransitioning) && (
                  <div className="absolute inset-0 w-full h-full overflow-hidden">
                    {/* Left curtain */}
                    <div
                      className={`absolute top-0 left-0 w-1/2 h-full bg-black/40 backdrop-blur-[2px] transition-transform duration-500 ease-in-out ${
                        videoTransitioning
                          ? "-translate-x-full"
                          : "translate-x-0"
                      }`}
                    />
                    {/* Right curtain */}
                    <div
                      className={`absolute top-0 right-0 w-1/2 h-full bg-black/40 backdrop-blur-[2px] transition-transform duration-500 ease-in-out ${
                        videoTransitioning
                          ? "translate-x-full"
                          : "translate-x-0"
                      }`}
                    />

                    {/* Center content - fades out */}
                    <button
                      onClick={handlePlayVideo}
                      disabled={videoTransitioning}
                      className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center 
                        group cursor-pointer transition-all duration-300
                        ${
                          videoTransitioning
                            ? "opacity-0 scale-110"
                            : "opacity-100 scale-100"
                        }`}
                    >
                      {/* Play button */}
                      <div className="relative mb-4">
                        <div
                          className={`w-20 h-20 md:w-24 md:h-24 rounded-full 
                            bg-brand-500/40 backdrop-blur-md
                            flex items-center justify-center
                            shadow-[0_0_60px_rgba(99,99,216,0.4)]
                            group-hover:bg-brand-500/50
                            group-hover:shadow-[0_0_80px_rgba(99,99,216,0.6)]
                            group-hover:scale-110
                            transition-all duration-300
                            border border-white/30`}
                        >
                          <svg
                            className="w-8 h-8 md:w-10 md:h-10 text-white ml-1 drop-shadow-lg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                        {/* Pulse ring */}
                        {!videoTransitioning && (
                          <div
                            className="absolute inset-0 rounded-full border-2 border-white/30 animate-ping"
                            style={{ animationDuration: "2s" }}
                          />
                        )}
                      </div>

                      {/* Text */}
                      <p className="text-white font-bold text-lg md:text-xl mb-1 drop-shadow-lg">
                        Watch Now
                      </p>
                      <p className="text-white/80 text-sm md:text-base drop-shadow-lg">
                        Experience the Sound Blanket
                      </p>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Email Capture Section - Primary CTA */}
          <div id="hero-capture" className="w-full max-w-md mx-auto">
            <EmailCapture
              headline="Sleep Better Every Night"
              subheadline="Join the waitlist for exclusive launch pricing"
              buttonText="Get Early Access →"
              badgeText="Limited Availability"
              compact={true}
            />

            <button
              onClick={() =>
                document
                  .getElementById("learn-more")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-3 flex items-center justify-center gap-1 text-brand-300/70 text-xs text-center 
                hover:text-brand-300 transition-colors cursor-pointer mx-auto group"
            >
              <span>↓</span>
              <span className="group-hover:underline">
                scroll to learn more
              </span>
            </button>
          </div>
        </section>

        {/* Pain Points Section */}
        <section id="learn-more" className="py-16 md:py-24 px-4 relative">
          {/* Section glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] 
            bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none"
          />

          <div className="max-w-4xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-display font-bold mb-4 leading-tight italic">
                <span className="text-white">
                  Does Your Mind Stay Awake Even When{" "}
                </span>
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                  Your Body Is Exhausted?
                </span>
              </h2>
              <p className="text-brand-300/80 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                Chronic stress, EMF exposure, and persistent overstimulation
                disrupt sleep — preventing recovery, repair, and cognitive
                renewal.
              </p>
            </div>

            {/* Pain Point Cards */}
            <div className="space-y-3 md:space-y-4 max-w-2xl mx-auto">
              {[
                { text: "Overactive Mind at Night", delay: "0s" },
                {
                  text: "Fragmented Sleep Cycles Preventing Homeostasis",
                  delay: "0.05s",
                },
                { text: "Chronically Elevated Cortisol", delay: "0.1s" },
                {
                  text: "High-EMF Sleep Environment Disrupting Circadian Rhythms",
                  delay: "0.15s",
                },
                { text: "Tension That Won't Release", delay: "0.2s" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group relative rounded-xl overflow-hidden
                    bg-gradient-to-r from-white/[0.08] to-white/[0.03]
                    backdrop-blur-sm
                    border border-white/10
                    hover:border-brand-400/30 hover:from-white/[0.12] hover:to-white/[0.06]
                    transition-all duration-300
                    shadow-[0_4px_20px_rgba(0,0,0,0.2)]
                    hover:shadow-[0_4px_30px_rgba(99,99,216,0.15)]"
                  style={{ animationDelay: item.delay }}
                >
                  {/* Top highlight */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  <div className="flex items-center gap-4 px-5 py-4 md:px-6 md:py-5">
                    {/* Icon */}
                    <div
                      className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full 
                      bg-gradient-to-br from-red-500/20 to-red-600/10
                      border border-red-400/30
                      flex items-center justify-center
                      group-hover:from-red-500/30 group-hover:to-red-600/20
                      transition-all duration-300"
                    >
                      <svg
                        className="w-4 h-4 md:w-5 md:h-5 text-red-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>

                    {/* Text */}
                    <span className="text-white font-semibold text-sm md:text-base lg:text-lg">
                      {item.text}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer text */}
            <div className="text-center mt-10 md:mt-12 max-w-2xl mx-auto">
              <p className="text-brand-300/70 text-sm md:text-base italic">
                These aren&apos;t voluntary habits — they&apos;re physiological
                bottlenecks.
              </p>
              <p className="text-brand-300 font-medium text-sm md:text-base mt-1">
                And they can be corrected.
              </p>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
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
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
                  <span className="text-white">The Ultimate Solution to </span>
                  <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                    Life&apos;s Stressors is Here
                  </span>
                </h2>

                <p className="text-brand-300/90 text-base md:text-lg leading-relaxed mb-8">
                  Searching for something that actually calms your body — not
                  just your thoughts? The Sound Blanket creates a fully grounded
                  sleep sanctuary designed to{" "}
                  <em className="text-brand-200">soothe</em> anxiety,{" "}
                  <em className="text-brand-200">relax</em> your nervous system,
                  and help you{" "}
                  <em className="text-brand-200">fall asleep faster</em>.
                </p>

                {/* CTA Button - Opens Modal */}
                <button
                  onClick={() => setShowModal(true)}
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
                  <span className="relative z-10">
                    Sleep Better Every Night
                  </span>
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
              </div>

              {/* Right: Image/3D Model Placeholder */}
              <div className="relative">
                <div
                  className="relative rounded-2xl overflow-hidden aspect-[4/3]
                    bg-gradient-to-br from-brand-800/80 to-brand-900/60
                    border border-white/10
                    shadow-[0_8px_60px_rgba(0,0,0,0.4),0_0_40px_rgba(99,99,216,0.1)]"
                >
                  {/* Decorative corner accents */}
                  <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-brand-400/30 rounded-tl-2xl" />
                  <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-brand-400/30 rounded-br-2xl" />

                  {/* Placeholder content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                    <div
                      className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-600/30 to-brand-400/20 
                      flex items-center justify-center mb-4 border border-brand-400/30"
                    >
                      <svg
                        className="w-8 h-8 text-brand-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <p className="text-brand-400/60 text-sm text-center">
                      Image or 3D Model Placeholder
                    </p>
                    <p className="text-brand-400/40 text-xs text-center mt-1">
                      Replace with product visualization
                    </p>
                  </div>

                  {/* Subtle animated glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.1)_0%,transparent_70%)]" />
                </div>
              </div>
            </div>

            {/* Three Technologies Header */}
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold mb-3">
                <span className="text-white">Three Technologies, </span>
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                  One System
                </span>
              </h3>
              <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
                Each component works in harmony to create the ultimate sleep
                environment
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-5 md:gap-6">
              {/* Feature 1: Vibroacoustic */}
              <div
                className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-b from-brand-800/70 to-brand-900/50
                  border border-white/10
                  shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                  p-6 md:p-8 group hover:border-brand-400/30 transition-all duration-300"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent 
                  group-hover:via-brand-400/60 transition-all duration-300"
                />

                <div
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-brand-600 to-brand-400 
                  flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(99,99,216,0.3)]"
                >
                  <svg
                    className="w-6 h-6 md:w-7 md:h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                    />
                  </svg>
                </div>

                <h4 className="text-lg md:text-xl font-display font-bold text-white mb-2">
                  Vibroacoustic Technology
                </h4>
                <p className="text-brand-300/80 text-sm md:text-base leading-relaxed">
                  Gentle, low-frequency vibrations synchronize with your
                  body&apos;s natural rhythms, guiding you into deeper states of
                  relaxation.
                </p>
              </div>

              {/* Feature 2: Grounding */}
              <div
                className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-b from-brand-800/70 to-brand-900/50
                  border border-white/10
                  shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                  p-6 md:p-8 group hover:border-brand-400/30 transition-all duration-300"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent 
                  group-hover:via-brand-400/60 transition-all duration-300"
                />

                <div
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-brand-600 to-brand-400 
                  flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(99,99,216,0.3)]"
                >
                  <svg
                    className="w-6 h-6 md:w-7 md:h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>

                <h4 className="text-lg md:text-xl font-display font-bold text-white mb-2">
                  Bio-Electric Grounding
                </h4>
                <p className="text-brand-300/80 text-sm md:text-base leading-relaxed">
                  Reconnect with Earth&apos;s natural electrical field. Our
                  grounding layer neutralizes static buildup and restores your
                  body&apos;s electrical balance.
                </p>
              </div>

              {/* Feature 3: EMF */}
              <div
                className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-b from-brand-800/70 to-brand-900/50
                  border border-white/10
                  shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                  p-6 md:p-8 group hover:border-brand-400/30 transition-all duration-300"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent 
                  group-hover:via-brand-400/60 transition-all duration-300"
                />

                <div
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-brand-600 to-brand-400 
                  flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(99,99,216,0.3)]"
                >
                  <svg
                    className="w-6 h-6 md:w-7 md:h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>

                <h4 className="text-lg md:text-xl font-display font-bold text-white mb-2">
                  EMF Shielding
                </h4>
                <p className="text-brand-300/80 text-sm md:text-base leading-relaxed">
                  Create a protective sanctuary from electromagnetic
                  interference. Sleep in a cleaner electromagnetic environment
                  every night.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Engineered Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/50 to-brand-950 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.15)_0%,transparent_60%)] pointer-events-none" />

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                <span className="text-white">Engineered for </span>
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                  Restorative Outcomes
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg italic">
                Every layer serves a purpose: calm, comfort, grounding, and
                energetic balance.
              </p>
            </div>

            {/* Main content grid */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-16">
              {/* Left: 3D Model Placeholder */}
              <div className="relative order-2 lg:order-1">
                <div
                  className="relative rounded-2xl overflow-hidden aspect-square
                  bg-gradient-to-br from-brand-800/80 to-brand-900/60
                  border border-white/10
                  shadow-[0_8px_60px_rgba(0,0,0,0.4),0_0_60px_rgba(99,99,216,0.1)]"
                >
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-24 h-24 border-l-2 border-t-2 border-brand-400/40 rounded-tl-2xl" />
                  <div className="absolute bottom-0 right-0 w-24 h-24 border-r-2 border-b-2 border-brand-400/40 rounded-br-2xl" />

                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)]" />

                  {/* Placeholder content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                    <div
                      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-600/30 to-brand-400/20 
                      flex items-center justify-center mb-4 border border-brand-400/30
                      shadow-[0_0_40px_rgba(99,99,216,0.3)]"
                    >
                      <svg
                        className="w-10 h-10 text-brand-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
                        />
                      </svg>
                    </div>
                    <p className="text-brand-400/70 text-sm text-center font-medium">
                      3D Product Model
                    </p>
                    <p className="text-brand-400/50 text-xs text-center mt-1">
                      Interactive visualization
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Feature Cards */}
              <div className="space-y-6 order-1 lg:order-2">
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
                    Multi-Layer Calming System
                  </h3>

                  <ul className="space-y-3">
                    {[
                      "Pure-silver EMF-shielding liner reduces environmental interference",
                      "18 precision haptic resonators deliver low-frequency calming waves to support relaxation",
                      "Conductive bamboo cover grounds the body for improved electrical balance",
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

                {/* Natural Luxury, Elevated */}
                <div
                  className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-br from-brand-800/70 to-brand-900/50
                  border border-white/10
                  shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                  p-6"
                >
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/20 to-brand-400/50" />

                  <h3 className="text-xl font-display font-bold text-white mb-4 italic">
                    Natural Luxury, Elevated
                  </h3>

                  <ul className="space-y-3">
                    {[
                      "100% organic cotton cover for breathable comfort",
                      "Pure-silver EMF-shielding liner reduces interference",
                      "Durable, natural, ethically sourced construction",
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
              </div>
            </div>

            {/* Pricing Section */}
            <div className="max-w-2xl mx-auto">
              <div
                className="relative rounded-3xl overflow-hidden
                bg-gradient-to-b from-brand-800/80 to-brand-900/70
                border border-brand-400/20
                shadow-[0_8px_60px_rgba(0,0,0,0.4),0_0_80px_rgba(99,99,216,0.15)]
                p-8 md:p-10 text-center"
              >
                {/* Top glow */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-24 bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.3)_0%,transparent_70%)] pointer-events-none" />

                <p className="text-brand-200 font-display font-semibold text-lg mb-1">
                  Kickstarter Founder Pricing
                </p>
                <p className="text-brand-300/60 text-xs uppercase tracking-[0.2em] mb-6">
                  Limited-Time Early Release
                </p>

                <div className="mb-6">
                  <p className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent mb-2">
                    ONLY $499
                  </p>
                  <p className="text-brand-400/60 text-lg line-through">
                    Original Price: $997
                  </p>
                </div>

                <button
                  onClick={() => setShowModal(true)}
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
                  <span className="relative z-10">
                    Sleep Better Every Night
                  </span>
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
              </div>
            </div>
          </div>
        </section>

        {/* Competitive Comparison Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          {/* Background with diagonal pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-900/50 to-brand-950 pointer-events-none" />
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          {/* Ambient glows */}
          <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.1)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.1)_0%,transparent_60%)] pointer-events-none" />

          <div className="max-w-5xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
                <span className="text-white">One Device.</span>
                <br className="md:hidden" />
                <span className="hidden md:inline"> </span>
                <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-emerald-400 bg-clip-text text-transparent">
                  Six Solutions.
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
                Every wellness product solves one piece of the puzzle.
                <br className="hidden md:block" />
                <span className="text-white/90 font-medium">
                  {" "}
                  The Sound Blanket integrates them all.
                </span>
              </p>
            </div>

            {/* Comparison Grid */}
            <div className="flex flex-col items-center space-y-3 md:space-y-4 mb-12">
              {[
                {
                  device: "Sound Beds",
                  limitation: "Vibration",
                  icon: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
                },
                {
                  device: "Grounding Mats",
                  limitation: "Grounding",
                  icon: "M13 10V3L4 14h7v7l9-11h-7z",
                },
                {
                  device: "EMF Canopies",
                  limitation: "Shielding",
                  icon: "M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                },
                {
                  device: "Weighted Blankets",
                  limitation: "Pressure",
                  icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12",
                },
                {
                  device: "Noise Machines",
                  limitation: "Sound",
                  icon: "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.728-2.728",
                },
                {
                  device: "Meditation Apps",
                  limitation: "Mind",
                  icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group flex items-center justify-center gap-4 md:gap-8 w-full max-w-lg"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Left: Device Card */}
                  <div className="w-[180px] md:w-[220px]">
                    <div
                      className="relative rounded-xl md:rounded-2xl overflow-hidden
                        bg-white/[0.03] backdrop-blur-sm
                        border border-white/10 
                        group-hover:border-white/20 group-hover:bg-white/[0.06]
                        transition-all duration-300
                        p-3 md:p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-lg bg-brand-400/10 
                          flex items-center justify-center group-hover:bg-brand-400/20 transition-colors"
                        >
                          <svg
                            className="w-4 h-4 md:w-5 md:h-5 text-brand-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d={item.icon}
                            />
                          </svg>
                        </div>
                        <span className="text-white/90 font-medium text-sm md:text-base">
                          {item.device}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0 flex items-center justify-center w-8 md:w-12">
                    <div className="relative">
                      <svg
                        className="w-5 h-5 md:w-6 md:h-6 text-brand-400/40 group-hover:text-brand-400/70 transition-colors"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M13.22 19.03a.75.75 0 01-.02-1.06L17.94 13H4.75a.75.75 0 010-1.5h13.19l-4.74-4.97a.75.75 0 011.08-1.04l6 6.25a.75.75 0 010 1.04l-6 6.25a.75.75 0 01-1.06.02z" />
                      </svg>
                      {/* Arrow trail effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg
                          className="w-5 h-5 md:w-6 md:h-6 text-brand-400/30 -translate-x-2"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M13.22 19.03a.75.75 0 01-.02-1.06L17.94 13H4.75a.75.75 0 010-1.5h13.19l-4.74-4.97a.75.75 0 011.08-1.04l6 6.25a.75.75 0 010 1.04l-6 6.25a.75.75 0 01-1.06.02z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Right: Limitation Badge */}
                  <div className="w-[140px] md:w-[160px]">
                    <div
                      className="relative inline-flex items-center justify-center gap-1.5 rounded-full w-full
                        bg-gradient-to-r from-brand-600/80 to-brand-500/80
                        px-4 py-2 md:px-5 md:py-2.5
                        border border-brand-400/20
                        shadow-[0_2px_20px_rgba(99,99,216,0.25)]
                        group-hover:shadow-[0_4px_30px_rgba(99,99,216,0.4)]
                        group-hover:scale-105
                        transition-all duration-300"
                    >
                      <span className="text-white font-semibold text-sm md:text-base tracking-wide">
                        {item.limitation}
                      </span>
                      <span className="text-brand-200/70 text-xs md:text-sm font-medium">
                        Only
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sound Blanket - The Complete Solution */}
            <div className="relative mt-8">
              {/* Connecting line from above */}
              <div className="absolute left-1/2 -top-8 w-px h-8 bg-gradient-to-b from-transparent via-brand-400/40 to-brand-400" />

              <div
                className="relative rounded-2xl md:rounded-3xl overflow-hidden
                  bg-gradient-to-br from-brand-800/70 via-brand-700/50 to-brand-800/70
                  border border-brand-400/30
                  shadow-[0_8px_60px_rgba(99,99,216,0.25),inset_0_1px_0_rgba(255,255,255,0.1)]
                  p-6 md:p-8"
              >
                {/* Top glow line */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-20 bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.3)_0%,transparent_70%)] pointer-events-none" />

                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left">
                    <p className="text-brand-300 text-xs uppercase tracking-[0.2em] mb-2">
                      The Sound Blanket
                    </p>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                      All Six.{" "}
                      <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                        One System.
                      </span>
                    </h3>
                    <p className="text-brand-200/70 text-sm max-w-md">
                      The first wellness technology to integrate all core
                      physiological regulators into a single, elegant system.
                    </p>
                  </div>

                  {/* Feature pills - 3x2 grid */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      "Vibration",
                      "Grounding",
                      "Shielding",
                      "Pressure",
                      "Sound",
                      "Mind",
                    ].map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold text-center
                          bg-emerald-500/20 text-emerald-300 border border-emerald-400/30
                          shadow-[0_0_10px_rgba(52,211,153,0.2)]"
                      >
                        ✓ {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base
                  bg-gradient-to-r from-brand-600 to-brand-400 text-white
                  shadow-[0_4px_30px_rgba(99,99,216,0.5)]
                  hover:shadow-[0_4px_50px_rgba(99,99,216,0.7)]
                  hover:scale-[1.03] active:scale-[0.98]
                  transition-all duration-300
                  relative overflow-hidden group"
              >
                <span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                  -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                />
                <span className="relative z-10">Experience the Difference</span>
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
            </div>
          </div>
        </section>

        {/* Competitive Comparison Table Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/30 to-brand-950 pointer-events-none" />

          {/* Decorative elements */}
          <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-400/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-10 md:mb-14">
              <p className="text-emerald-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
                Compare & Decide
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
                <span className="text-white">How We Stack Up Against</span>
                <br className="md:hidden" />
                <span className="hidden md:inline"> </span>
                <span className="bg-gradient-to-r from-brand-400 to-emerald-400 bg-clip-text text-transparent">
                  The Competition
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
                No other sleep product combines vibration therapy, grounding,
                EMF shielding, and natural materials into one complete system.
              </p>
            </div>

            {/* Desktop Table */}
            <div className="hidden lg:block">
              <div
                className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-b from-white/[0.08] to-white/[0.02]
                  border border-white/10
                  shadow-[0_8px_60px_rgba(0,0,0,0.4)]
                  backdrop-blur-sm"
              >
                {/* Table */}
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-5 text-brand-200 font-semibold text-sm uppercase tracking-wider">
                        Product
                      </th>
                      <th className="text-center p-5 text-brand-200 font-semibold text-sm uppercase tracking-wider">
                        Price
                      </th>
                      <th className="text-center p-5 text-brand-200 font-semibold text-sm uppercase tracking-wider">
                        <div className="flex items-center justify-center gap-2">
                          <svg
                            className="w-4 h-4 text-brand-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"
                            />
                          </svg>
                          Vibration
                        </div>
                      </th>
                      <th className="text-center p-5 text-brand-200 font-semibold text-sm uppercase tracking-wider">
                        <div className="flex items-center justify-center gap-2">
                          <svg
                            className="w-4 h-4 text-brand-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                          </svg>
                          EMF Shielding
                        </div>
                      </th>
                      <th className="text-center p-5 text-brand-200 font-semibold text-sm uppercase tracking-wider">
                        <div className="flex items-center justify-center gap-2">
                          <svg
                            className="w-4 h-4 text-brand-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                          </svg>
                          Grounding
                        </div>
                      </th>
                      <th className="text-center p-5 text-brand-200 font-semibold text-sm uppercase tracking-wider">
                        Materials
                      </th>
                      <th className="text-right p-5 text-brand-200 font-semibold text-sm uppercase tracking-wider">
                        Focus
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Sound Blanket Row - Highlighted */}
                    <tr className="bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-brand-500/10 border-b border-emerald-400/20">
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                            <svg
                              className="w-5 h-5 text-white"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 3v18m-6-6l6 6 6-6M6 9l6-6 6 6" />
                            </svg>
                          </div>
                          <div>
                            <span className="text-white font-bold text-lg">
                              Sound Blanket
                            </span>
                            <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                              Best Value
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-2xl font-bold text-white">
                          $899
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-emerald-400"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-xs text-emerald-300 font-medium">
                            18 motors
                          </span>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-emerald-400"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-xs text-emerald-300 font-medium">
                            Silver-lined
                          </span>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-emerald-400"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-xs text-emerald-300 font-medium">
                            Built-in
                          </span>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/20">
                          All-Natural + Silver
                        </span>
                      </td>
                      <td className="p-5 text-right">
                        <span className="text-emerald-300 font-semibold">
                          Complete System
                        </span>
                      </td>
                    </tr>

                    {/* Eight Sleep Pod */}
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand-800/50 flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-brand-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 7.5V18M15 7.5V18M3 16.811V8.69c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 010 1.954l-7.108 4.061A1.125 1.125 0 013 16.811z"
                              />
                            </svg>
                          </div>
                          <span className="text-brand-200 font-medium">
                            Eight Sleep Pod
                          </span>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-xl font-semibold text-brand-300">
                          $2,295
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-brand-400/70 text-sm">
                          Synthetic
                        </span>
                      </td>
                      <td className="p-5 text-right">
                        <span className="text-brand-400/70 text-sm">
                          Temperature only
                        </span>
                      </td>
                    </tr>

                    {/* Gravity Blanket */}
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand-800/50 flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-brand-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                              />
                            </svg>
                          </div>
                          <span className="text-brand-200 font-medium">
                            Gravity Blanket
                          </span>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-xl font-semibold text-brand-300">
                          $150–$250
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                            <svg
                              className="w-4 h-4 text-amber-400/70"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-[10px] text-amber-400/70">
                            Partial
                          </span>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-brand-400/70 text-sm">
                          Polyester / Glass
                        </span>
                      </td>
                      <td className="p-5 text-right">
                        <span className="text-brand-400/70 text-sm">
                          Pressure only
                        </span>
                      </td>
                    </tr>

                    {/* ChiliSleep */}
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand-800/50 flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-brand-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636"
                              />
                            </svg>
                          </div>
                          <span className="text-brand-200 font-medium">
                            ChiliSleep Dock Pro
                          </span>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-xl font-semibold text-brand-300">
                          $1,299
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-brand-400/70 text-sm">
                          Synthetic
                        </span>
                      </td>
                      <td className="p-5 text-right">
                        <span className="text-brand-400/70 text-sm">
                          Temperature only
                        </span>
                      </td>
                    </tr>

                    {/* Kokoon */}
                    <tr className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand-800/50 flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-brand-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
                              />
                            </svg>
                          </div>
                          <span className="text-brand-200 font-medium">
                            Kokoon Nightbuds
                          </span>
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-xl font-semibold text-brand-300">
                          $299
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                          <svg
                            className="w-4 h-4 text-red-400/70"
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
                      </td>
                      <td className="p-5 text-center">
                        <span className="text-brand-400/70 text-sm">
                          Plastic
                        </span>
                      </td>
                      <td className="p-5 text-right">
                        <span className="text-brand-400/70 text-sm">
                          Audio only
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {/* Sound Blanket Card - Highlighted */}
              <div
                className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-brand-500/10
                  border border-emerald-400/30
                  shadow-[0_4px_40px_rgba(52,211,153,0.15)]
                  p-5"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 3v18m-6-6l6 6 6-6M6 9l6-6 6 6" />
                      </svg>
                    </div>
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
                    <span className="text-2xl font-bold text-white">$899</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-1">
                      <svg
                        className="w-5 h-5 text-emerald-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-xs text-emerald-300 font-medium">
                      Vibration
                    </span>
                    <p className="text-[10px] text-emerald-400/70">18 motors</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-1">
                      <svg
                        className="w-5 h-5 text-emerald-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-xs text-emerald-300 font-medium">
                      EMF-Free
                    </span>
                    <p className="text-[10px] text-emerald-400/70">
                      Silver-lined
                    </p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-1">
                      <svg
                        className="w-5 h-5 text-emerald-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-xs text-emerald-300 font-medium">
                      Grounding
                    </span>
                    <p className="text-[10px] text-emerald-400/70">Built-in</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-emerald-400/20">
                  <span className="text-sm text-emerald-300">
                    All-Natural + Silver Materials
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300">
                    Complete System
                  </span>
                </div>
              </div>

              {/* Competitor Cards */}
              {[
                {
                  name: "Eight Sleep Pod",
                  price: "$2,295",
                  focus: "Temperature only",
                  materials: "Synthetic",
                },
                {
                  name: "Gravity Blanket",
                  price: "$150–$250",
                  focus: "Pressure only",
                  materials: "Polyester / Glass",
                  emfPartial: true,
                },
                {
                  name: "ChiliSleep Dock Pro",
                  price: "$1,299",
                  focus: "Temperature only",
                  materials: "Synthetic",
                },
                {
                  name: "Kokoon Nightbuds",
                  price: "$299",
                  focus: "Audio only",
                  materials: "Plastic",
                },
              ].map((product, i) => (
                <div
                  key={i}
                  className="relative rounded-xl overflow-hidden
                    bg-white/[0.03] border border-white/10
                    p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-brand-200 font-medium">
                      {product.name}
                    </span>
                    <span className="text-lg font-semibold text-brand-300">
                      {product.price}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center">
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
                      <span className="text-xs text-brand-400/60">
                        Vibration
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      {product.emfPartial ? (
                        <div className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center">
                          <svg
                            className="w-3 h-3 text-amber-400/70"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center">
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
                      )}
                      <span className="text-xs text-brand-400/60">
                        EMF-Free
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center">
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
                      <span className="text-xs text-brand-400/60">
                        Grounding
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-brand-400/50">
                      {product.materials}
                    </span>
                    <span className="text-brand-400/70">{product.focus}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="text-center mt-10">
              <p className="text-brand-300/70 text-sm mb-4">
                The only sleep system that addresses your{" "}
                <span className="text-emerald-400 font-medium">
                  entire nervous system
                </span>
              </p>
              <button
                onClick={() => setShowModal(true)}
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
                <span className="relative z-10">Get the Complete Solution</span>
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
            </div>
          </div>
        </section>

        {/* Designed For Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/30 to-brand-950 pointer-events-none" />

          {/* Ambient effects */}
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none" />
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.06)_0%,transparent_60%)] pointer-events-none" />

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
                <span className="text-white">Intentionally Designed to</span>
                <br className="md:hidden" />
                <span className="hidden md:inline"> </span>
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Help You
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
                Whether you&apos;re seeking better sleep, recovery, or holistic
                wellness — the Sound Blanket adapts to your unique needs.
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
                  Calm racing thoughts and ease tension with gentle vibrations
                  and grounding that prepare your body for deep rest.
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
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
                    />
                  </svg>
                </div>

                <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                  Meditators
                </h3>
                <p className="text-brand-300/70 leading-relaxed text-sm">
                  Enhance your practice with vibroacoustic frequencies that
                  deepen relaxation and support mindfulness.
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
                  Optimize every aspect of recovery with EMF protection,
                  grounding, and nervous system support.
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
                  Balance bioelectric fields with grounding technology and EMF
                  shielding for clearer energy work.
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
                  Accelerate recovery with vibroacoustic therapy that reduces
                  muscle tension and promotes deep sleep cycles.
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
                  Track and enhance your sleep metrics with a system engineered
                  for measurable, restorative results.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why It Works Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-brand-950 pointer-events-none" />

          {/* Decorative line with icon */}
          <div className="absolute top-0 left-0 right-0">
            <div className="h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent" />
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full 
              bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center
              shadow-[0_0_20px_rgba(45,212,191,0.5)]"
            >
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>

          <div className="max-w-6xl mx-auto relative z-10 pt-8">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                <span className="text-white">Why the Sound Blanket Works</span>
                <br />
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                  When Other Tools Don&apos;t
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg italic">
                A fully engineered system — not a weighted blanket, not noise,
                not guesswork.
              </p>
            </div>

            {/* 4 Feature Cards Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  num: "1",
                  title: "Clinically Inspired Vibroacoustics",
                  description:
                    "Low-frequency haptic waves stimulate relaxation pathways connected to reduced pain, calmer breathing, and parasympathetic activation.",
                  italic: false,
                },
                {
                  num: "2",
                  title: "Real EMF Shielding",
                  description:
                    "Pure silver filament creates a Faraday-style barrier that decreases EMF penetration into your sleep space.",
                  italic: false,
                },
                {
                  num: "3",
                  title: "Grounding Built into the Fabric",
                  description:
                    "Conductive bamboo fibers connect through a grounding cable to stabilize electrical charge in the body.",
                  italic: true,
                },
                {
                  num: "4",
                  title: "Luxury Material, Natural Comfort",
                  description:
                    "Organic cotton and bamboo create a breathable, hotel-grade comfort experience.",
                  italic: true,
                },
              ].map((card, index) => (
                <div
                  key={index}
                  className="group relative rounded-2xl overflow-hidden
                    bg-gradient-to-br from-brand-800/60 to-brand-900/40
                    border border-white/10
                    shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                    hover:border-brand-400/30 hover:shadow-[0_8px_50px_rgba(99,99,216,0.15)]
                    transition-all duration-300
                    p-6 md:p-8"
                >
                  {/* Top accent line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent 
                    group-hover:via-brand-400/60 transition-all"
                  />

                  {/* Corner glow on hover */}
                  <div
                    className="absolute -top-20 -right-20 w-40 h-40 bg-brand-400/0 rounded-full blur-3xl 
                    group-hover:bg-brand-400/10 transition-all duration-500"
                  />

                  <div className="flex gap-4 md:gap-6">
                    {/* Large Number */}
                    <div className="flex-shrink-0">
                      <span
                        className="text-6xl md:text-7xl font-display font-bold 
                        bg-gradient-to-b from-brand-400 to-brand-600 bg-clip-text text-transparent
                        opacity-80 group-hover:opacity-100 transition-opacity"
                      >
                        {card.num}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="pt-2">
                      <h3
                        className={`text-xl md:text-2xl font-display font-bold text-white mb-3 ${
                          card.italic ? "italic" : ""
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`text-brand-200/80 leading-relaxed ${
                          card.italic ? "italic" : ""
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Educational Videos Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/30 to-transparent pointer-events-none" />
          <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none" />

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                <span className="text-white">How Does the </span>
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                  Sound Blanket Work?
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg">
                Watch these videos to learn more:
              </p>
            </div>

            {/* Educational Video Cards */}
            <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-10">
              {[
                {
                  title: "How does it feel?",
                  description:
                    "The moment the vibrations began, my anxiety dropped. It feels like sound is hugging you — not loud, just pure sensation that tells your body it's safe. I fell asleep on my couch without even trying.",
                },
                {
                  title: "Why block EMF?",
                  description:
                    "As someone constantly overstimulated from work and screens, the grounding effect was unreal. The EMF shielding makes my bedroom feel quiet for the first time. My breathing slowed instantly.",
                },
                {
                  title: "What is grounding?",
                  description:
                    "I've tried everything for sleep problems. Nothing compares to this. The 18 resonators create this gentle, rhythmic pulse that centers your whole system. It's the calm I've been searching for.",
                },
              ].map((video, index) => (
                <div
                  key={index}
                  className="group relative rounded-2xl overflow-hidden
                    bg-gradient-to-b from-brand-800/60 to-brand-900/40
                    border border-white/10
                    shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                    hover:border-brand-400/30 hover:shadow-[0_8px_50px_rgba(99,99,216,0.15)]
                    transition-all duration-300"
                >
                  {/* Top highlight */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-brand-400/50 transition-all" />

                  {/* Video Placeholder */}
                  <div className="relative aspect-video bg-gradient-to-br from-brand-800 to-brand-900 overflow-hidden">
                    {/* Placeholder content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 
                        flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300
                        shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                      >
                        <svg
                          className="w-6 h-6 text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    {/* Decorative lines */}
                    <div className="absolute bottom-4 left-4 right-4 h-1 bg-brand-600/30 rounded-full overflow-hidden">
                      <div className="h-full w-1/3 bg-brand-400/50 rounded-full" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 md:p-6">
                    <h3 className="text-lg md:text-xl font-display font-bold text-white mb-3">
                      {video.title}
                    </h3>
                    <p className="text-brand-300/80 text-sm leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mid-section CTA */}
            <div className="text-center mb-16">
              <button
                onClick={() => setShowModal(true)}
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
                <span className="relative z-10">Sleep Better Every Night</span>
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
            </div>

            {/* Divider with icon */}
            <div className="relative flex items-center justify-center mb-16">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent" />
              </div>
              <div
                className="relative w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-400 
                flex items-center justify-center shadow-[0_0_30px_rgba(99,99,216,0.4)]"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 4v16m8-8H4" />
                </svg>
              </div>
            </div>

            {/* Testimonials Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                <span className="text-white">Genuine Relief, </span>
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                  Felt by Real People
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg max-w-3xl mx-auto">
                Early wellness enthusiasts describe the experience of feeling
                the Sound Blanket&apos;s calming, grounding power wash over them
                instantly.
              </p>
            </div>

            {/* Testimonial Video Cards */}
            <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-12">
              {[
                {
                  quote: "It felt like my whole body finally exhaled.",
                  description:
                    "The moment the vibrations began, my anxiety dropped. It feels like sound is hugging you — not loud, just pure sensation that tells your body it's safe. I fell asleep on my couch without even trying.",
                },
                {
                  quote: "Vibrations melted my anxiety into stillness.",
                  description:
                    "As someone constantly overstimulated from work and screens, the grounding effect was unreal. The EMF shielding makes my bedroom feel quiet for the first time. My breathing slowed instantly.",
                },
                {
                  quote:
                    "I slept through the night for the first time in years.",
                  description:
                    "I've tried everything for sleep problems. Nothing compares to this. The 18 resonators create this gentle, rhythmic pulse that centers your whole system. It's the calm I've been searching for.",
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="group relative rounded-2xl overflow-hidden
                    bg-gradient-to-b from-brand-800/50 to-brand-900/30
                    border border-brand-400/20
                    shadow-[0_4px_40px_rgba(0,0,0,0.3),0_0_20px_rgba(99,99,216,0.1)]
                    hover:border-brand-400/40 hover:shadow-[0_8px_50px_rgba(99,99,216,0.2)]
                    transition-all duration-300"
                >
                  {/* Glow effect */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-400/10 rounded-full blur-3xl group-hover:bg-brand-400/20 transition-all" />

                  {/* Video Placeholder */}
                  <div className="relative aspect-video bg-gradient-to-br from-brand-800 to-brand-950 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-14 h-14 rounded-full bg-brand-400/20 backdrop-blur-sm border border-brand-400/30 
                        flex items-center justify-center group-hover:bg-brand-400/30 group-hover:scale-110 transition-all duration-300
                        shadow-[0_0_30px_rgba(99,99,216,0.3)]"
                      >
                        <svg
                          className="w-6 h-6 text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    {/* Video progress bar placeholder */}
                    <div className="absolute bottom-3 left-3 right-3 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-2/5 bg-brand-400/60 rounded-full" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 md:p-6">
                    <p className="text-lg md:text-xl font-display font-bold text-brand-200 mb-3 italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <p className="text-brand-300/70 text-sm leading-relaxed">
                      {testimonial.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Meet the Founders Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/20 to-brand-950 pointer-events-none" />

          {/* Subtle pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.02] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M0 20h40M20 0v40' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          {/* Decorative glows */}
          <div className="absolute top-1/4 left-0 w-64 h-64 bg-brand-400/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Section Header */}
            <div className="text-center mb-12 md:mb-16">
              <p className="text-brand-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
                The Visionaries
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
                <span className="text-white">Meet the</span>
                <br className="md:hidden" />
                <span className="hidden md:inline"> </span>
                <span className="bg-gradient-to-r from-brand-400 to-emerald-400 bg-clip-text text-transparent">
                  Founders
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
                Built by sleep science researchers and wellness innovators on a
                mission to revolutionize restorative rest.
              </p>
            </div>

            {/* Founders Grid */}
            <div className="space-y-16 md:space-y-24">
              {/* Founder 1 */}
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Image */}
                <div
                  className="relative rounded-2xl overflow-hidden
                    bg-gradient-to-br from-brand-800/60 to-brand-900/40
                    border border-brand-400/20
                    shadow-[0_8px_60px_rgba(0,0,0,0.4)]
                    aspect-[4/5] md:aspect-[3/4]"
                >
                  {/* Placeholder box */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-brand-400/10 flex items-center justify-center mb-4">
                      <svg
                        className="w-8 h-8 text-brand-400/40"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                        />
                      </svg>
                    </div>
                    <p className="text-brand-400/40 text-sm font-medium">
                      Founder Image
                    </p>
                  </div>
                  {/* Top glow */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                    Hi, I&apos;m{" "}
                    <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                      [Founder Name]
                    </span>
                  </h3>

                  <p className="text-brand-200/80 text-base md:text-lg leading-relaxed mb-6">
                    We&apos;re passionate about helping you harness the power of
                    cutting-edge sleep technology to transform your health. Our
                    team is here to guide you every step of the way toward
                    deeper, more restorative sleep.
                  </p>

                  {/* Credentials */}
                  <div className="space-y-4">
                    {[
                      "Pioneer in vibroacoustic sleep technology",
                      "10+ years researching nervous system regulation",
                      "Featured in leading wellness publications",
                    ].map((credential, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mt-0.5">
                          <svg
                            className="w-4 h-4 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <span className="text-brand-200 leading-relaxed">
                          {credential}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Founder 2 - Reversed Layout */}
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Content - Desktop Order First */}
                <div className="md:order-1 order-2">
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                    Hi, I&apos;m{" "}
                    <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                      [Founder Name]
                    </span>
                  </h3>

                  <p className="text-brand-200/80 text-base md:text-lg leading-relaxed mb-6">
                    After years of witnessing the toll of sleep deprivation and
                    chronic stress, we set out to create a science-backed
                    solution that addresses the root causes — not just the
                    symptoms. The Sound Blanket is our answer.
                  </p>

                  {/* Credentials */}
                  <div className="space-y-4">
                    {[
                      "Sleep neuroscience researcher and educator",
                      "Developed EMF shielding protocols for wellness",
                      "Advisor to leading health technology companies",
                    ].map((credential, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mt-0.5">
                          <svg
                            className="w-4 h-4 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <span className="text-brand-200 leading-relaxed">
                          {credential}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Image - Desktop Order Second */}
                <div
                  className="relative rounded-2xl overflow-hidden
                    bg-gradient-to-br from-brand-800/60 to-brand-900/40
                    border border-emerald-400/20
                    shadow-[0_8px_60px_rgba(52,211,153,0.15)]
                    aspect-[4/5] md:aspect-[3/4]
                    md:order-2 order-1"
                >
                  {/* Placeholder box */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                      <svg
                        className="w-8 h-8 text-emerald-400/40"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                        />
                      </svg>
                    </div>
                    <p className="text-emerald-400/40 text-sm font-medium">
                      Founder Image
                    </p>
                  </div>
                  {/* Top glow */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                </div>
              </div>
            </div>

            {/* Bottom Quote/Mission */}
            <div className="mt-16 text-center">
              <div
                className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-br from-brand-800/40 to-brand-900/20
                  border border-brand-400/20
                  shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                  p-8 md:p-10
                  max-w-3xl mx-auto"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />

                <svg
                  className="w-12 h-12 text-brand-400/20 mx-auto mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                <p className="text-xl md:text-2xl font-display text-white/90 italic mb-4 leading-relaxed">
                  Our mission is simple: give people the tools they need to
                  reclaim deep, restorative sleep — naturally and effectively.
                </p>

                <div className="flex items-center justify-center gap-3 text-brand-300/70">
                  <div className="h-px w-12 bg-brand-400/30" />
                  <span className="text-sm uppercase tracking-wider">
                    The Sound Blanket Team
                  </span>
                  <div className="h-px w-12 bg-brand-400/30" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="py-16 md:py-24 px-4 relative">
          {/* Background glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] 
            bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.15)_0%,transparent_60%)] pointer-events-none"
          />

          <div className="max-w-xl mx-auto relative z-10">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                <span className="text-white">Ready to Transform </span>
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                  Your Sleep?
                </span>
              </h2>
              <p className="text-brand-300/80">
                Join thousands discovering the future of restorative rest
              </p>
            </div>

            <EmailCapture
              headline="Sleep Better Every Night"
              subheadline="Be first to experience the sleep revolution"
              buttonText="Get Early Access →"
              badgeText="Limited Availability"
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-white/5">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-brand-400/50 text-sm">
              © {new Date().getFullYear()} Sound Blanket. All rights reserved.
            </p>
          </div>
        </footer>
      </div>

      {/* Email Capture Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-brand-950/85 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />

          {/* Modal content */}
          <div className="relative w-full max-w-md animate-scale-in">
            {/* Outer card wrapper */}
            <div
              className="relative rounded-3xl overflow-hidden
                bg-gradient-to-b from-brand-800/90 to-brand-900/80
                border border-white/10
                shadow-[0_8px_60px_rgba(0,0,0,0.5),0_0_60px_rgba(99,99,216,0.2)]
                backdrop-blur-xl p-6"
            >
              {/* Top highlight */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />

              {/* Close button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 rounded-xl text-brand-300 hover:text-white hover:bg-brand-700/50 transition-all z-10"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <EmailCapture
                headline="Sleep Better Every Night"
                subheadline="Join the waitlist for exclusive launch pricing"
                buttonText="Get Early Access →"
                badgeText="Limited Availability"
                compact={false}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
