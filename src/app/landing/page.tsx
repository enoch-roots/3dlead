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
          <div
            className="text-center max-w-4xl mx-auto mb-1 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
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
          <p
            className="hidden md:block text-center text-brand-300/80 text-sm mx-auto mb-3 animate-fade-up whitespace-nowrap"
            style={{ animationDelay: "0.15s" }}
          >
            The only sleep system uniting vibroacoustic tech, grounding & EMF
            shielding into one nightly ritual.
          </p>

          {/* Video Section - Bigger on desktop */}
          <div
            className="w-full max-w-3xl lg:max-w-4xl mx-auto mb-4 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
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
          <div
            id="hero-capture"
            className="w-full max-w-md mx-auto animate-fade-up"
            style={{ animationDelay: "0.25s" }}
          >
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
