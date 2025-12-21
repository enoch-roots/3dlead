"use client";

import { useState } from "react";
// import dynamic from "next/dynamic"; // Temporarily unused - 3D scenes hidden
import EmailCapture from "@/components/EmailCapture";
import FadeIn from "@/components/FadeIn";
import ProductInspector from "@/components/ProductInspector";

// 3D scenes temporarily hidden for hero video
// const HeroPuckScene = dynamic(
//   () => import("@/components/ui/sections/HeroPuckScene"),
//   { ssr: false }
// );

// const PuckAssemblyScene = dynamic(
//   () => import("@/components/ui/sections/PuckAssemblyScene"),
//   { ssr: false }
// );

export default function HomePage() {
  const [showModal, setShowModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      {/* === FULLSCREEN HERO VIDEO BACKGROUND === */}
      <div
        className="fixed inset-0 w-full h-screen overflow-hidden"
        style={{
          zIndex: 0,
          backgroundImage: "url('/images/gradientRoomLogo.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Video overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/60 via-brand-950/40 to-brand-950/95 z-10 pointer-events-none" />

        {/* Desktop video (16:9) - hidden on mobile */}
        <iframe
          src="https://player.vimeo.com/video/1145508475?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&quality=540p&playsinline=1"
          className="hidden md:block"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "max(100vw, 177.78vh)", // Always cover: wider of viewport or 16:9 based on height
            height: "max(100vh, 56.25vw)", // Always cover: taller of viewport or 16:9 based on width
            transform: "translate(-50%, -50%)",
            border: "none",
            pointerEvents: "none",
          }}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Sound Blanket Hero Video"
        />

        {/* Mobile video (9:16) - hidden on desktop */}
        <iframe
          src="https://player.vimeo.com/video/1145509274?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&quality=360p&playsinline=1&controls=1&transparent=0"
          className="block md:hidden absolute top-1/2 left-1/2 w-[56.25dvh] min-w-[100vw] h-[177.78vw] min-h-[100dvh] -translate-x-1/2 -translate-y-1/2"
          style={{
            border: "none",
            pointerEvents: "none",
          }}
          allow="autoplay *; fullscreen *; picture-in-picture *; encrypted-media *;"
          allowFullScreen
          title="Sound Blanket Hero Video Mobile"
        />
      </div>

      {/* === BACKGROUND LAYERS === */}
      <div
        className="fixed inset-0 bg-gradient-to-b from-transparent via-brand-950/40 to-brand-950 pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Radial glow from top */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[800px] 
        bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.2)_0%,rgba(99,99,216,0.12)_40%,transparent_70%)] 
        pointer-events-none"
        style={{ zIndex: 2 }}
      />

      {/* Side glows */}
      <div
        className="fixed top-1/4 -left-60 w-[600px] h-[800px] 
        bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.2)_0%,transparent_60%)] 
        pointer-events-none blur-3xl"
        style={{ zIndex: 2 }}
      />
      <div
        className="fixed top-1/3 -right-60 w-[600px] h-[800px] 
        bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.15)_0%,transparent_60%)] 
        pointer-events-none blur-3xl"
        style={{ zIndex: 2 }}
      />

      {/* Bottom ambient */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] 
        bg-[radial-gradient(ellipse_at_bottom,rgba(62,29,119,0.25)_0%,transparent_60%)] 
        pointer-events-none"
        style={{ zIndex: 2 }}
      />

      {/* Animated pulse rings (decorative) */}
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-15"
        style={{ zIndex: 2 }}
      >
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

      {/* === 3D PUCK MORPH BACKGROUND === */}
      {/* Temporarily hidden for hero video
      <HeroPuckScene
        triggerId="#hero-puck-trigger"
        fadeOutTriggerId="#solution-section"
      />
      */}

      {/* === CONTENT === */}
      <div className="relative z-10">
        {/* Trigger wrapper for 3D puck animation */}
        <div id="hero-puck-trigger">
          {/* Hero Section - Full screen video background */}
          <section className="min-h-[100vh] flex flex-col items-center justify-between px-4 pt-16 md:pt-24 pb-4">
            {/* Top: Headline */}
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <span
                  className="bg-gradient-to-r from-[#8b5cf6] via-[#a78bfa] to-[#c4b5fd] bg-clip-text text-transparent animate-text-glow"
                  style={{
                    filter: "drop-shadow(0 0 30px rgba(139, 92, 246, 0.4))",
                  }}
                >
                  Sound Blanket™
                </span>
              </h1>
              <FadeIn delay={250}>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-display font-medium text-white mt-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                  Sound You Can{" "}
                  <em
                    className="not-italic bg-gradient-to-r from-[#34d399] via-[#6ee7b7] to-[#a7f3d0] bg-clip-text text-transparent"
                    style={{
                      filter: "drop-shadow(0 0 20px rgba(52, 211, 153, 0.5))",
                    }}
                  >
                    Feel
                  </em>
                </h2>
              </FadeIn>
              {/* Description */}
              <FadeIn delay={400}>
                <p className="text-center text-white/80 text-base md:text-base lg:text-lg mx-auto mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                  Vibroacoustic sleep technology designed to quiet the mind,
                  ground the body, and support deeper rest.
                </p>
              </FadeIn>
            </div>

            {/* Bottom: CTA at fold */}
            <div id="hero-capture" className="w-full max-w-md mx-auto mb-6">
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

            {/* Watch Full Video Button - Bottom Right */}
            <button
              onClick={() => setShowVideoModal(true)}
              className="fixed bottom-6 right-4 z-40 flex items-center gap-2 
                px-2.5 py-2 rounded-full
                bg-gradient-to-r from-brand-500 to-brand-400
                hover:from-brand-400 hover:to-brand-300
                shadow-[0_2px_10px_rgba(99,99,216,0.3)]
                hover:shadow-[0_4px_20px_rgba(99,99,216,0.4)]
                opacity-70 hover:opacity-100
                transition-all duration-300 group"
            >
              <div
                className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center
                group-hover:bg-white/30 transition-all duration-300"
              >
                <svg
                  className="w-3 h-3 text-white ml-0.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="text-white text-xs font-semibold">
                Watch Full Video
              </span>
            </button>
          </section>

          {/* Three Technologies Section - Below fold */}
          <section id="three-tech" className="py-12 md:py-16 px-4 relative">
            {/* Dark background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-brand-950/50 via-brand-900/30 to-brand-950/50 pointer-events-none" />
            {/* Section glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.06)_0%,transparent_60%)] pointer-events-none" />

            <div className="w-full max-w-6xl mx-auto relative z-10">
              <FadeIn className="text-center mb-8">
                <h3 className="text-xl md:text-2xl lg:text-3xl font-display font-bold mb-2">
                  <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-[#7dd3a8] bg-clip-text text-transparent">
                    Three Technologies,
                  </span>{" "}
                  <span className="text-white">One Sleep System</span>
                </h3>
                <p className="text-brand-300/70 text-sm md:text-base max-w-2xl mx-auto">
                  Each component works in harmony to create the ultimate sleep
                  environment
                </p>
              </FadeIn>

              <div className="grid md:grid-cols-3 gap-4 md:gap-5">
                {/* Feature 1: Vibroacoustic */}
                <FadeIn delay={100}>
                  <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-brand-400/30 transition-all duration-300 h-full">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-brand-400/60 transition-all duration-300" />
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(99,99,216,0.3)]">
                      <svg
                        className="w-5 h-5 text-white"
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
                    <h4 className="text-base md:text-lg font-display font-bold text-white mb-1">
                      Vibroacoustic Therapy
                    </h4>
                    <p className="text-brand-300/70 text-xs md:text-sm leading-relaxed">
                      Low-frequency vibrations sync with your body&apos;s
                      rhythms for deeper relaxation.
                    </p>
                  </div>
                </FadeIn>

                {/* Feature 2: Grounding */}
                <FadeIn delay={200}>
                  <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-brand-400/30 transition-all duration-300 h-full">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-300/30 to-transparent group-hover:via-brand-300/60 transition-all duration-300" />
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-400 to-brand-300 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(139,123,184,0.3)]">
                      <svg
                        className="w-5 h-5 text-white"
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
                    <h4 className="text-base md:text-lg font-display font-bold text-white mb-1">
                      Bio-Electric Grounding
                    </h4>
                    <p className="text-brand-300/70 text-xs md:text-sm leading-relaxed">
                      Reconnect with Earth&apos;s natural field to restore
                      electrical balance, supporting natural equilibrium.
                    </p>
                  </div>
                </FadeIn>

                {/* Feature 3: EMF */}
                <FadeIn delay={300}>
                  <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-brand-800/60 to-brand-900/40 border border-white/10 p-5 group hover:border-[#7dd3a8]/20 transition-all duration-300 h-full">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7dd3a8]/20 to-transparent group-hover:via-[#7dd3a8]/40 transition-all duration-300" />
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-300 to-[#7dd3a8] flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(125,211,168,0.2)]">
                      <svg
                        className="w-5 h-5 text-white"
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
                    <h4 className="text-base md:text-lg font-display font-bold text-white mb-1">
                      EMF Shielding
                    </h4>
                    <p className="text-brand-300/70 text-xs md:text-sm leading-relaxed">
                      Create a protective sanctuary from electromagnetic
                      interference.
                    </p>
                  </div>
                </FadeIn>
              </div>

              {/* Scroll to learn more */}
              <button
                onClick={() =>
                  document
                    .getElementById("learn-more")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-8 flex items-center justify-center gap-1 text-brand-300/70 text-xs text-center 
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
            {/* Plus pattern background */}
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
            {/* Section glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] 
            bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none"
            />
            {/* Additional decorative gradients */}
            <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.1)_0%,transparent_70%)] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.1)_0%,transparent_60%)] pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10">
              {/* Header */}
              <FadeIn className="text-center mb-12">
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-display font-bold mb-4 leading-tight italic">
                  <span className="text-white">Is Your Sleep </span>
                  <span className="bg-gradient-to-r from-emerald-500 via-emerald-300 to-white bg-clip-text text-transparent">
                    Optimized?
                  </span>
                </h2>
                <p className="text-brand-300/80 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                  Chronic stress, environmental noise, and constant stimulation
                  can quietly disrupt sleep while limiting recovery, repair, and
                  mental clarity.
                </p>
              </FadeIn>

              {/* Pain Point Cards */}
              <FadeIn delay={200}>
                <div className="space-y-3 md:space-y-4 max-w-2xl mx-auto">
                  {[
                    { text: "Overactive Mind at Night", delay: "0s" },
                    {
                      text: "Disrupted Circadian Rhythm",
                      delay: "0.05s",
                    },
                    {
                      text: "Nervous System Stuck in High Alert",
                      delay: "0.1s",
                    },
                    {
                      text: "Unseen EMF Exposure",
                      delay: "0.15s",
                    },
                    { text: "Tension That Won't Release", delay: "0.2s" },
                    { text: "Sleep Anxiety", delay: "0.25s" },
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
              </FadeIn>

              {/* Footer text */}
              <FadeIn
                delay={400}
                className="text-center mt-10 md:mt-12 max-w-2xl mx-auto"
              >
                <p className="text-brand-300/70 text-sm md:text-base italic">
                  These aren&apos;t voluntary habits — they&apos;re
                  physiological bottlenecks.
                </p>
                <p className="text-brand-300 font-medium text-sm md:text-base mt-1">
                  And they can be corrected.
                </p>
              </FadeIn>
            </div>
          </section>
        </div>
        {/* End hero-puck-trigger */}

        {/* Solution Section with Puck Assembly */}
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

          {/* 3D Puck Assembly Scene - Fixed position, doesn't affect layout */}
          {/* Temporarily hidden for hero video
          <div
            className="fixed top-0 left-0 right-0 bottom-0 pointer-events-none"
            style={{ zIndex: 1 }}
          >
            <PuckAssemblyScene triggerId="#solution-section" />
          </div>
          */}

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Solution Intro - Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 lg:mb-24">
              {/* Left: Text Content */}
              <FadeIn direction="right">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
                  <span className="text-white">A System Designed for </span>
                  <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-[#7dd3a8] bg-clip-text text-transparent">
                    Better Sleep
                  </span>
                </h2>

                <p className="text-brand-300/90 text-base md:text-lg leading-relaxed mb-8">
                  Searching for something that engages the body as deeply as the
                  mind? Sound Blanket creates a grounded sleep environment
                  designed to{" "}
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

                {/* CTA Button - Opens Modal */}
                <button
                  onClick={() =>
                    document
                      .getElementById("how-it-works")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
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
                  <span className="relative z-10">See How It Works</span>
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
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </button>
              </FadeIn>

              {/* Right: Image/3D Model Placeholder */}
              <FadeIn direction="left" delay={200} className="relative">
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
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Engineered Section */}
        <section
          id="how-it-works"
          className="py-16 md:py-24 px-4 relative overflow-hidden"
        >
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/50 to-brand-950 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(99,99,216,0.15)_0%,transparent_60%)] pointer-events-none" />

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Header */}
            <FadeIn className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                <span className="text-white">Engineered for </span>
                <br className="md:hidden" />
                <span className="bg-gradient-to-r from-[#7dd3a8] via-brand-300 to-brand-400 bg-clip-text text-transparent">
                  Deep Recovery
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg italic">
                Every layer serves a purpose: supporting natural rhythms,
                reducing environmental interference, and reconnecting you to a
                grounded sleep environment.
              </p>
            </FadeIn>

            {/* Main content grid */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-16">
              {/* Left: Product Inspector with Hotspots */}
              <FadeIn direction="right" className="relative order-2 lg:order-1">
                <ProductInspector />
              </FadeIn>

              {/* Right: Feature Cards */}
              <FadeIn
                direction="left"
                delay={200}
                className="space-y-6 order-1 lg:order-2"
              >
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
                  p-6"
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

            {/* Pricing Section */}
            <FadeIn className="max-w-2xl mx-auto">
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
                  <p className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-[#7dd3a8] to-[#4ade80] bg-clip-text text-transparent mb-2">
                    ONLY $699
                  </p>
                  <p className="text-brand-400/60 text-lg line-through">
                    Future Retail Price: $1,199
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
                  <span className="relative z-10">Get Founder Pricing</span>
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
            </FadeIn>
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
            <FadeIn className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
                <span className="text-white">One Device.</span>
                <br className="md:hidden" />
                <span className="hidden md:inline"> </span>
                <span className="bg-gradient-to-r from-brand-400 via-brand-300 to-emerald-400 bg-clip-text text-transparent">
                  Six Solutions.
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
                Most wellness products focus on a single approach.
                <br className="hidden md:block" />
                <span className="text-white/90 font-medium">
                  {" "}
                  The Sound Blanket integrates them all into one system.{" "}
                </span>
              </p>
            </FadeIn>

            {/* Comparison Grid */}
            <FadeIn delay={200}>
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
                    device: "EMF Blockers",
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
                    <div className="w-[180px] md:w-[230px]">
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
            </FadeIn>

            {/* Sound Blanket - The Complete Solution */}
            <FadeIn delay={300} className="relative mt-8">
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
                      The first wellness technology to integrate six core
                      regulatory inputs into a single, elegant system.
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
            </FadeIn>

            {/* CTA Button */}
            <FadeIn delay={400} className="flex justify-center mt-10">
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
                <span className="relative z-10">Join the Waitlist</span>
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
            <FadeIn className="text-center mb-10 md:mb-14">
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
                {/* Table */}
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
                      <th className="text-left p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        Category
                      </th>
                      <th className="text-center p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        Cost
                      </th>
                      <th className="text-center p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        Frequency
                      </th>
                      <th className="text-center p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        Vibration
                      </th>
                      <th className="text-center p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        Grounding
                      </th>
                      <th className="text-center p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        EMF
                      </th>
                      <th className="text-center p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        No Subscription
                      </th>
                      <th className="text-center p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        Materials
                      </th>
                      <th className="text-right p-3 text-brand-200 font-semibold text-[10px] uppercase tracking-wider">
                        Integrated System
                      </th>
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
                      {/* Frequency Response - Full Spectrum */}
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
                          <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <svg
                              className="w-3.5 h-3.5 text-emerald-400"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-[9px] text-emerald-300 font-medium">
                            Full-body
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
                          <svg
                            className="w-3.5 h-3.5 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
                          <svg
                            className="w-3.5 h-3.5 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </td>
                      {/* No Subscription - Yes */}
                      <td className="p-3 text-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
                          <svg
                            className="w-3.5 h-3.5 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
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

                    {/* Vibroacoustic Furniture */}
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-3">
                        <span className="text-brand-200 font-medium text-sm">
                          Vibroacoustic Furniture
                        </span>
                      </td>
                      <td className="p-3 text-center whitespace-nowrap">
                        <span className="text-sm font-semibold text-brand-300">
                          $1.5k–$10k+
                        </span>
                      </td>
                      {/* Frequency Response - Low Frequency Only */}
                      <td className="p-3 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-brand-400/70 text-[10px] leading-tight">
                            Low Frequency Only
                          </span>
                          <span className="text-brand-400/50 text-[9px]">
                            (Headphones)
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex flex-col items-center gap-0.5">
                          <div className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center">
                            <svg
                              className="w-3 h-3 text-amber-400/70"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-[8px] text-amber-400/70">
                            Partial
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      {/* No Subscription - No */}
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-brand-400/70 text-[10px]">
                            Synthetic
                          </span>
                          <span className="text-brand-400/50 text-[9px]">
                            Foam-Based
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-brand-400/70 text-[10px]">
                          Vibration Only
                        </span>
                      </td>
                    </tr>

                    {/* Thermal Sleep Systems */}
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-3">
                        <span className="text-brand-200 font-medium text-sm">
                          Thermal Sleep Systems
                        </span>
                      </td>
                      <td className="p-3 text-center whitespace-nowrap">
                        <span className="text-sm font-semibold text-brand-300">
                          ~$1,400+
                        </span>
                      </td>
                      {/* Frequency Response - N/A */}
                      <td className="p-3 text-center">
                        <span className="text-brand-400/50 text-[10px]">
                          N/A
                        </span>
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      {/* No Subscription - No */}
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
                        <span className="text-brand-400/70 text-[10px]">
                          Synthetic Based
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-brand-400/70 text-[10px]">
                          Temperature Only
                        </span>
                      </td>
                    </tr>

                    {/* EMF Blanket */}
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-3">
                        <span className="text-brand-200 font-medium text-sm">
                          EMF Blanket
                        </span>
                      </td>
                      <td className="p-3 text-center whitespace-nowrap">
                        <span className="text-sm font-semibold text-brand-300">
                          ~$600+
                        </span>
                      </td>
                      {/* Frequency Response - N/A */}
                      <td className="p-3 text-center">
                        <span className="text-brand-400/50 text-[10px]">
                          N/A
                        </span>
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
                          <svg
                            className="w-3.5 h-3.5 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </td>
                      {/* No Subscription - N/A */}
                      <td className="p-3 text-center">
                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mx-auto">
                          <span className="text-[8px] text-white/40 font-medium">
                            N/A
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-brand-400/70 text-[10px]">
                            Silver Based
                          </span>
                          <span className="text-brand-400/50 text-[9px]">
                            Fabric
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-brand-400/70 text-[10px]">
                          Shielding Only
                        </span>
                      </td>
                    </tr>

                    {/* Weighted Blankets */}
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-3">
                        <span className="text-brand-200 font-medium text-sm">
                          Weighted Blankets
                        </span>
                      </td>
                      <td className="p-3 text-center whitespace-nowrap">
                        <span className="text-sm font-semibold text-brand-300">
                          ~$200+
                        </span>
                      </td>
                      {/* Frequency Response - N/A */}
                      <td className="p-3 text-center">
                        <span className="text-brand-400/50 text-[10px]">
                          N/A
                        </span>
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      {/* No Subscription - N/A */}
                      <td className="p-3 text-center">
                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mx-auto">
                          <span className="text-[8px] text-white/40 font-medium">
                            N/A
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-brand-400/70 text-[10px]">
                            Polyester
                          </span>
                          <span className="text-brand-400/50 text-[9px]">
                            Synthetic Beads
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-brand-400/70 text-[10px]">
                          Pressure Only
                        </span>
                      </td>
                    </tr>

                    {/* Grounding Sheets & Mats */}
                    <tr className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-3">
                        <span className="text-brand-200 font-medium text-sm">
                          Grounding Fabrics
                        </span>
                      </td>
                      <td className="p-3 text-center whitespace-nowrap">
                        <span className="text-sm font-semibold text-brand-300">
                          ~$150+
                        </span>
                      </td>
                      {/* Frequency Response - N/A */}
                      <td className="p-3 text-center">
                        <span className="text-brand-400/50 text-[10px]">
                          N/A
                        </span>
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      <td className="p-3 text-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
                          <svg
                            className="w-3.5 h-3.5 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </td>
                      <td className="p-3 text-center">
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
                      </td>
                      {/* No Subscription - N/A */}
                      <td className="p-3 text-center">
                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mx-auto">
                          <span className="text-[8px] text-white/40 font-medium">
                            N/A
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-brand-400/70 text-[10px]">
                            Natural Fibers
                          </span>
                          <span className="text-brand-400/50 text-[9px]">
                            + Conductive
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-right">
                        <span className="text-brand-400/70 text-[10px]">
                          Grounding Only
                        </span>
                      </td>
                    </tr>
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
                  <div className="text-center p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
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
                      Vibration
                    </span>
                  </div>
                  <div className="text-center p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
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
                      Grounding
                    </span>
                  </div>
                  <div className="text-center p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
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
                      EMF
                    </span>
                  </div>
                  <div className="text-center p-2 rounded-xl bg-emerald-500/10 border border-emerald-400/20">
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
                      No Subscription
                    </span>
                  </div>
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
              {[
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
              ].map((product, i) => (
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
                      {product.vibrationPartial ? (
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
                        Vibration
                      </span>
                    </div>
                    {/* Grounding */}
                    <div className="flex items-center gap-1">
                      {product.groundingYes ? (
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
                        Grounding
                      </span>
                    </div>
                    {/* EMF Shielding */}
                    <div className="flex items-center gap-1">
                      {product.emfYes ? (
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
                      <span className="text-xs text-brand-400/60">EMF</span>
                    </div>
                    {/* No Subscription */}
                    <div className="flex items-center gap-1">
                      {product.noSubNA ? (
                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                          <span className="text-[8px] text-white/40 font-medium">
                            N/A
                          </span>
                        </div>
                      ) : product.noSubNo ? (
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
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-emerald-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      )}
                      <span className="text-xs text-brand-400/60">
                        No Subscription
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
            </FadeIn>

            {/* Bottom CTA */}
            <FadeIn delay={300} className="text-center mt-10">
              <p className="text-brand-300/70 text-sm mb-4">
                Choose a sleep system designed to support the whole body.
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
                wellness, the Sound Blanket fits into any sleep or wellness
                routine.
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
                  Designed to help calm racing thoughts and ease tension with
                  gentle vibrations, while grounding your body to facilitate
                  deeper rest.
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
                    viewBox="0 0 24 24"
                  >
                    {/* Yin Yang symbol */}
                    {/* Outer circle */}
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    {/* Dark half (left) */}
                    <path
                      d="M12 2a10 10 0 0 0 0 20 5 5 0 0 0 0-10 5 5 0 0 1 0-10z"
                      fill="currentColor"
                    />
                    {/* Light dot in dark half */}
                    <circle
                      cx="12"
                      cy="7"
                      r="1.5"
                      fill="currentColor"
                      className="text-brand-900"
                    />
                    {/* Dark dot in light half */}
                    <circle cx="12" cy="17" r="1.5" fill="currentColor" />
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
                  Fits naturally into recovery-focused wellness routines to
                  support rest, comfort, and intentional unwinding.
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
                  Designed to integrate into grounding-focused and energy-aware
                  wellness practices, complementing sound, breath, and
                  relaxation-centered modalities.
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
                  Complements structured training and recovery routines with
                  vibration-based relaxation between sessions.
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
                  Made for those who approach their wellbeing with intention,
                  consistency, and longevity at the forefront.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TODO: RE-ADD "WHY IT WORKS" SECTION
        {/* Why It Works Section */}
        {/* <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-950 pointer-events-none" />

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
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                <span className="text-white">Why the Sound Blanket Works</span>
                <br />
                <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                  When Other Tools Don't
                </span>
              </h2>
              <p className="text-brand-300/70 text-base md:text-lg italic">
                A fully engineered system — not a weighted blanket, not noise,
                not guesswork.
              </p>
            </div>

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
                  <div
                    className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent 
                    group-hover:via-brand-400/60 transition-all"
                  />

                  <div
                    className="absolute -top-20 -right-20 w-40 h-40 bg-brand-400/0 rounded-full blur-3xl 
                    group-hover:bg-brand-400/10 transition-all duration-500"
                  />

                  <div className="flex gap-4 md:gap-6">
                    <div className="flex-shrink-0">
                      <span
                        className="text-6xl md:text-7xl font-display font-bold 
                        bg-gradient-to-b from-brand-400 to-brand-600 bg-clip-text text-transparent
                        opacity-80 group-hover:opacity-100 transition-opacity"
                      >
                        {card.num}
                      </span>
                    </div>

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
        </section> */}

        {/* TODO: ADD VIDEOS
        {/* Educational Videos Section */}
        {/* <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/30 to-transparent pointer-events-none" />
          <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none" />

          <div className="max-w-6xl mx-auto relative z-10">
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
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-brand-400/50 transition-all" />

                  <div className="relative aspect-video bg-gradient-to-br from-brand-800 to-brand-900 overflow-hidden">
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
                    <div className="absolute bottom-4 left-4 right-4 h-1 bg-brand-600/30 rounded-full overflow-hidden">
                      <div className="h-full w-1/3 bg-brand-400/50 rounded-full" />
                    </div>
                  </div>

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

            <FadeIn className="text-center mb-12">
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
            </FadeIn>

            <FadeIn
              delay={200}
              className="grid md:grid-cols-3 gap-5 md:gap-6 mb-12"
            >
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
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-400/10 rounded-full blur-3xl group-hover:bg-brand-400/20 transition-all" />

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
                    <div className="absolute bottom-3 left-3 right-3 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-2/5 bg-brand-400/60 rounded-full" />
                    </div>
                  </div>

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
            </FadeIn>
          </div>
        </section> */}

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

            <EmailCapture hideHeader />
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative z-10 w-full max-w-md">
            <button
              onClick={() => setShowModal(false)}
              className="absolute -top-10 right-0 text-white/60 hover:text-white transition-colors"
            >
              <svg
                className="w-8 h-8"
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
              variant="modal"
              onSuccess={() => setShowModal(false)}
            />
          </div>
        </div>
      )}

      {/* Fullscreen Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
          {/* Close button */}
          <button
            onClick={() => setShowVideoModal(false)}
            className="absolute top-4 right-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <svg
              className="w-6 h-6 text-white"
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

          {/* Video Player - Desktop version */}
          <div className="hidden md:block w-full h-full">
            <iframe
              src="https://player.vimeo.com/video/1145508475?autoplay=1&loop=1&quality=1080p&dnt=1"
              className="w-full h-full"
              style={{ border: "none" }}
              allow="autoplay; fullscreen"
              title="Sound Blanket Full Video"
            />
          </div>

          {/* Video Player - Mobile version */}
          <div className="block md:hidden w-full h-full">
            <iframe
              src="https://player.vimeo.com/video/1145509274?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&playsinline=1"
              className="w-full h-full"
              style={{ border: "none" }}
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Sound Blanket Full Video Mobile"
            />
          </div>
        </div>
      )}
    </div>
  );
}
