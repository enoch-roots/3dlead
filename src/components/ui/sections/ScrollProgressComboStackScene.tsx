"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { Canvas } from "@react-three/fiber";
import ScrollProgressComboStack from "@/components/3d/showcase/ScrollProgressComboStack";

const stages = [
  "Puck Base",
  "Add Speaker",
  "Seal Puck",
  "Liner Layer",
  "Add Comforter",
  "Add Cover",
];
const stageColors = [
  "#3b82f6",
  "#8B5CF6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#a855f7",
];
const stageIcons = ["🔵", "🔊", "🔒", "🛏️", "🧶", "✨"];
const stageDescriptions = [
  "Puck base positioned",
  "Speaker descends into place",
  "Cap seals the puck",
  "Liner layer appears",
  "Comforter covers liner",
  "Cover completes the stack",
];

// Check if section is visible on initial load (runs once on client)
function getInitialLoadState(): { shouldLoad: boolean; isLoaded: boolean } {
  if (typeof window === "undefined") {
    return { shouldLoad: false, isLoaded: false };
  }
  // For direct navigation to this page, load immediately without spinner
  // This runs during useState init, before first paint
  return { shouldLoad: true, isLoaded: true };
}

export default function ScrollProgressComboStackScene() {
  const [progressPercent, setProgressPercent] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);

  // Initialize to loaded state for direct navigation (no spinner flash)
  const initialState = getInitialLoadState();
  const [shouldLoad, setShouldLoad] = useState(initialState.shouldLoad);
  const [isLoaded, setIsLoaded] = useState(initialState.isLoaded);
  const [isLazyMode, setIsLazyMode] = useState(false);

  // Only use lazy loading if section starts off-screen (scrolling from another page)
  useEffect(() => {
    const section = document.querySelector("#combo-stack-section");
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const isOffScreen = rect.top > window.innerHeight + 100;

    if (isOffScreen) {
      // Section is below fold - switch to lazy loading mode
      setIsLazyMode(true);
      setShouldLoad(false);
      setIsLoaded(false);

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            // Small delay before hiding spinner
            setTimeout(() => setIsLoaded(true), 100);
            observer.disconnect();
          }
        },
        { rootMargin: "400px", threshold: 0 }
      );

      observer.observe(section);
      return () => observer.disconnect();
    }
    // If section is visible, we already initialized to loaded state
  }, []);

  const handleProgressChange = useCallback((percent: number, stage: number) => {
    setProgressPercent(percent);
    setCurrentStage(stage);
  }, []);

  const isPuckPhase = currentStage < 3;
  const phaseLabel = isPuckPhase ? "PUCK ASSEMBLY" : "BLANKET STACK";
  const phaseColor = isPuckPhase ? "#ec4899" : "#14b8a6";

  // Calculate background opacities for transitions
  // Gradient room: fades in 0-15%, fully visible 15-40%, fades out 40-60%
  const gradientRoomFadeIn = Math.min(1, progressPercent / 15); // 0-15% fade in
  const gradientRoomFadeOut = Math.max(0, 1 - (progressPercent - 40) / 20); // 40-60% fade out
  const gradientRoomOpacity = Math.min(gradientRoomFadeIn, gradientRoomFadeOut);
  // Forest: starts fading in at 45%, fully visible by 70%
  const forestOpacity = Math.max(0, Math.min(1, (progressPercent - 45) / 25));
  // Final glow: appears when stack completes (100%) and blanket flips up
  const finalGlowOpacity = progressPercent >= 100 ? 1 : 0;

  return (
    <div
      id="combo-stack-section"
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Base dark background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-purple-900" />

      {/* Studio gradient background - CSS version, visible during puck assembly */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: gradientRoomOpacity,
          background: `
            linear-gradient(to bottom, 
              #6b6b6b 0%, 
              #7a7a7a 30%, 
              #858585 50%, 
              #959595 70%, 
              #b8b8b8 85%, 
              #e8e8e8 95%, 
              #f5f5f5 100%
            )
          `,
        }}
      >
        {/* Floor highlight effect */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[15%]"
          style={{
            background:
              "linear-gradient(to top, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>

      {/* Forest background - lazy loaded, fades in during blanket phase */}
      {shouldLoad && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: forestOpacity }}
        >
          <Image
            src="/images/forest.jpeg"
            alt="Forest background"
            fill
            className="object-cover"
            priority={false}
            quality={80}
            loading="lazy"
          />
          {/* Subtle overlay to blend with 3D scene */}
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      {/* Loading placeholder - only shows when lazy loading (scrolled from another page) */}
      {isLazyMode && !isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-slate-900 to-purple-900 z-5">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white text-lg">Loading 3D Scene...</p>
            <p className="text-gray-400 text-sm mt-2">Preparing models</p>
          </div>
        </div>
      )}

      {/* 3D Canvas - only renders when shouldLoad is true */}
      {shouldLoad && (
        <Canvas
          className="absolute inset-0"
          camera={{ position: [0, 2, 12], fov: 45 }}
          gl={{ alpha: true }}
          style={{ background: "transparent" }}
        >
          <ScrollProgressComboStack
            triggerId="#combo-stack-section"
            onProgressChange={handleProgressChange}
            stages={stages}
          />
        </Canvas>
      )}

      {/* Highlight gradient overlay - warm light from top-left */}
      {/* Simulates sunlight coming from top-left, fades in with forest */}
      <div
        className="absolute inset-0 pointer-events-none z-[5] transition-opacity duration-500"
        style={{
          opacity: forestOpacity * 0.6,
          background:
            "linear-gradient(to bottom right, rgba(233,221,209,0.5) 0%, rgba(233,221,209,0.35) 15%, rgba(233,221,209,0.15) 35%, rgba(233,221,209,0) 50%)",
        }}
      />

      {/* Shadow gradient overlay - moderate dark at bottom-right, rapidly transparent at top-left */}
      {/* Simulates shadow opposite to light source */}
      <div
        className="absolute inset-0 pointer-events-none z-[5] transition-opacity duration-500"
        style={{
          opacity: forestOpacity,
          background:
            "linear-gradient(to top left, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.55) 20%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0) 65%)",
        }}
      />

      {/* Final presentation glow - warm backlight effect when blanket flips up */}
      <div
        className="absolute inset-0 pointer-events-none z-[4] transition-opacity duration-300"
        style={{
          opacity: finalGlowOpacity * 0.5,
        }}
      >
        {/* Primary warm glow - positioned left, fades completely before center */}
        <div
          className="absolute"
          style={{
            top: "30%",
            left: "10%",
            width: "40%",
            height: "50%",
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(255,232,192,0.5) 0%, rgba(255,216,158,0.2) 30%, rgba(255,200,120,0.05) 50%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Secondary softer glow - left side only */}
        <div
          className="absolute"
          style={{
            top: "20%",
            left: "0%",
            width: "45%",
            height: "60%",
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(255,245,224,0.3) 0%, rgba(255,235,200,0.1) 35%, transparent 60%)",
            filter: "blur(60px)",
          }}
        />
        {/* Left edge highlight - subtle wrap-around */}
        <div
          className="absolute"
          style={{
            top: "25%",
            left: "0%",
            width: "25%",
            height: "45%",
            background:
              "linear-gradient(to right, rgba(255,232,192,0.35) 0%, rgba(255,232,192,0.1) 60%, transparent 100%)",
            filter: "blur(30px)",
          }}
        />
      </div>

      {/* Side Panel */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 w-80 pointer-events-none z-10">
        <div className="bg-black/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl">
          {/* Phase Label */}
          <div
            className="text-xs font-bold tracking-wider text-center mb-2 px-3 py-1 rounded-full mx-auto w-fit"
            style={{ backgroundColor: `${phaseColor}30`, color: phaseColor }}
          >
            {phaseLabel}
          </div>

          {/* Progress Percentage */}
          <div
            className="text-6xl font-black mb-2 transition-all duration-300 text-center"
            style={{
              color: stageColors[currentStage],
              textShadow: `0 0 30px ${stageColors[currentStage]}`,
            }}
          >
            {progressPercent}%
          </div>

          {/* Current Stage Icon & Name */}
          <div className="text-center mb-1">
            <span className="text-3xl mr-2">{stageIcons[currentStage]}</span>
            <span
              className="text-xl font-bold"
              style={{ color: stageColors[currentStage] }}
            >
              {stages[currentStage]}
            </span>
          </div>

          {/* Stage Description */}
          <div className="text-gray-400 text-center mb-4 text-xs">
            {stageDescriptions[currentStage]}
          </div>

          {/* Step Counter */}
          <div className="text-center text-gray-500 text-sm mb-4">
            Step {currentStage + 1} of 6
          </div>

          {/* Stage Progress Steps */}
          <div className="flex justify-between items-center mb-4 px-2">
            {stages.map((_, index) => (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    index <= currentStage ? "scale-110" : "scale-100"
                  }`}
                  style={{
                    backgroundColor:
                      index <= currentStage ? stageColors[index] : "#333",
                    boxShadow:
                      index === currentStage
                        ? `0 0 15px ${stageColors[index]}`
                        : "none",
                    color: index <= currentStage ? "#fff" : "#666",
                  }}
                >
                  {index < currentStage ? "✓" : index + 1}
                </div>
                {index < stages.length - 1 && (
                  <div
                    className="w-6 h-0.5 mt-4 -mr-6 absolute"
                    style={{
                      backgroundColor:
                        index < currentStage ? stageColors[index] : "#333",
                      marginLeft: "2rem",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden mb-4">
            <div
              className="h-full transition-all duration-300 rounded-full"
              style={{
                width: `${progressPercent}%`,
                background: `linear-gradient(90deg, ${stageColors[0]}, ${stageColors[2]}, ${stageColors[3]}, ${stageColors[5]})`,
                boxShadow: `0 0 15px ${stageColors[currentStage]}`,
              }}
            />
          </div>

          {/* Phase Indicators */}
          <div className="flex gap-2">
            <div
              className={`flex-1 p-2 rounded-lg text-center text-xs transition-all ${
                isPuckPhase
                  ? "bg-pink-500/20 border border-pink-500/50"
                  : "bg-gray-800/50"
              }`}
            >
              <div className={isPuckPhase ? "text-pink-400" : "text-gray-500"}>
                🔊 Puck
              </div>
              <div
                className={`font-bold ${
                  isPuckPhase ? "text-white" : "text-gray-600"
                }`}
              >
                {Math.min(currentStage + 1, 3)}/3
              </div>
            </div>
            <div
              className={`flex-1 p-2 rounded-lg text-center text-xs transition-all ${
                !isPuckPhase
                  ? "bg-teal-500/20 border border-teal-500/50"
                  : "bg-gray-800/50"
              }`}
            >
              <div className={!isPuckPhase ? "text-teal-400" : "text-gray-500"}>
                🛏️ Blanket
              </div>
              <div
                className={`font-bold ${
                  !isPuckPhase ? "text-white" : "text-gray-600"
                }`}
              >
                {Math.max(currentStage - 2, 0)}/3
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
