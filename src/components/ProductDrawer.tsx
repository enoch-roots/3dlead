"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { trackCTAClicked } from "@/lib/analytics";

const ModelViewer = dynamic(() => import("./ModelViewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
    </div>
  ),
});

interface StructuredDescription {
  main: string;
  points: string[];
}

interface HotspotData {
  id: string;
  x: number;
  y: number;
  label: string;
  title: string;
  description?: string;
  structured?: StructuredDescription;
  image: string;
  model: string;
  modelRotation?: [number, number, number];
  spinAxis?: "x" | "y" | "z";
  modelScale?: number;
  modelPosition?: [number, number, number];
  shadowY?: number;
  matteBlack?: boolean;
  lightColor?: string;
  lightIntensity?: number;
}

interface ProductDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  hotspot: HotspotData | null;
  onNavigate: (direction: "prev" | "next") => void;
  currentIndex: number;
  totalCount: number;
  onOpenModal?: () => void;
}

export default function ProductDrawer({
  isOpen,
  onClose,
  hotspot,
  onNavigate,
  currentIndex,
  totalCount,
  onOpenModal,
}: ProductDrawerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsAnimating(true);
        });
      });
    } else {
      setIsAnimating(false);
      const timeout = setTimeout(() => {
        setIsVisible(false);
      }, 400);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted || !isVisible || !hotspot) return null;

  const backdropClasses = isAnimating ? "opacity-100" : "opacity-0";

  const drawerClasses = isAnimating ? "translate-x-0" : "translate-x-full";

  const drawerContent = (
    <div className="fixed inset-0 z-[9999]">
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${backdropClasses}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`absolute top-0 right-0 h-full w-full max-w-xl lg:max-w-2xl bg-gradient-to-b from-brand-900 via-brand-900 to-brand-950 shadow-[-20px_0_60px_rgba(0,0,0,0.5)] transform transition-transform duration-300 ease-out flex flex-col ${drawerClasses}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 transition-all duration-200 group"
          aria-label="Close drawer"
        >
          <svg
            className="w-5 h-5 text-white/80 group-hover:text-white transition-colors"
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

        <div className="relative w-full h-72 md:h-80 lg:h-96 bg-gradient-to-br from-brand-800 to-brand-950 overflow-hidden flex-shrink-0">
          {/* Base background - hidden for D which uses grass.jpeg */}
          {hotspot.id !== "D" && (
            <div
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-300 ${
                hotspot.id === "B" ? "opacity-25" : ""
              }`}
              style={{ backgroundImage: `url(${hotspot.image})` }}
            />
          )}
          {/* Standard darkening gradient - hidden for A and D */}
          {hotspot.id !== "D" && hotspot.id !== "A" && (
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/80 to-transparent" />
          )}

          {/* Egg background for EMF Shielding Liner (C) */}
          {hotspot.id === "C" && (
            <div
              className="absolute inset-0 bg-cover bg-center z-[2] opacity-50"
              style={{
                backgroundImage: "url(/images/egg.jpeg)",
              }}
            />
          )}

          {/* Darkening gradient for C - in front of background, behind model and mega-egg */}
          {hotspot.id === "C" && (
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/40 to-transparent z-[3]" />
          )}

          {/* Grass background for grounding connection (D) - full screen */}
          {hotspot.id === "D" && (
            <div
              className="absolute inset-0 bg-cover bg-center z-[2]"
              style={{
                backgroundImage: "url(/images/grass.jpeg)",
              }}
            />
          )}

          {/* Pulsing light orb for grounding connection (D) */}
          {hotspot.id === "D" && (
            <>
              <div
                className="absolute bottom-[-30%] left-1/2 -translate-x-1/2 w-32 h-32 rounded-full z-[3] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(157,177,133,0.5) 0%, rgba(157,177,133,0.2) 20%, rgba(157,177,133,0.05) 50%, transparent 100%)",
                  animation: "groundingOrb 2s ease-in-out infinite",
                }}
              />
              <div
                className="absolute bottom-[-30%] left-1/2 -translate-x-1/2 w-48 h-48 rounded-full z-[3] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(157,177,133,0.25) 0%, rgba(157,177,133,0.1) 30%, rgba(157,177,133,0.02) 60%, transparent 100%)",
                  animation: "groundingOrb 2s ease-in-out infinite 0.5s",
                }}
              />
              <div
                className="absolute bottom-[-30%] left-1/2 -translate-x-1/2 w-64 h-64 rounded-full z-[3] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(157,177,133,0.12) 0%, rgba(157,177,133,0.04) 40%, rgba(157,177,133,0.01) 70%, transparent 100%)",
                  animation: "groundingOrb 2s ease-in-out infinite 1s",
                }}
              />
              {/* Firefly dust motes */}
              {[
                // Large motes near center (in front, z-[12])
                { x: 45, y: 35, size: 6, delay: 0, duration: 4, z: 12 },
                { x: 55, y: 40, size: 5, delay: 1.2, duration: 3.5, z: 12 },
                { x: 48, y: 55, size: 7, delay: 0.5, duration: 4.5, z: 12 },
                { x: 52, y: 30, size: 4, delay: 2, duration: 3.8, z: 12 },
                { x: 58, y: 50, size: 5, delay: 0.8, duration: 4.2, z: 12 },
                // Medium motes slightly further (behind model, z-[5])
                { x: 35, y: 25, size: 4, delay: 1.5, duration: 5, z: 5 },
                { x: 65, y: 35, size: 3, delay: 0.3, duration: 4.8, z: 5 },
                { x: 40, y: 60, size: 4, delay: 2.2, duration: 5.2, z: 5 },
                { x: 60, y: 20, size: 3, delay: 1, duration: 4.5, z: 5 },
                { x: 30, y: 45, size: 3, delay: 1.8, duration: 5.5, z: 5 },
                { x: 70, y: 55, size: 4, delay: 0.6, duration: 4.2, z: 5 },
                // Small distant motes (behind, z-[3])
                { x: 20, y: 20, size: 2, delay: 2.5, duration: 6, z: 3 },
                { x: 80, y: 30, size: 2, delay: 1.3, duration: 5.8, z: 3 },
                { x: 15, y: 50, size: 2, delay: 0.9, duration: 6.2, z: 3 },
                { x: 85, y: 45, size: 1.5, delay: 2.8, duration: 5.5, z: 3 },
                { x: 25, y: 70, size: 2, delay: 1.6, duration: 6.5, z: 3 },
                { x: 75, y: 65, size: 1.5, delay: 0.4, duration: 5.2, z: 3 },
                // Tiny far motes (very back, z-[2])
                { x: 10, y: 35, size: 1, delay: 3, duration: 7, z: 2 },
                { x: 90, y: 25, size: 1, delay: 2.1, duration: 6.8, z: 2 },
                { x: 12, y: 65, size: 1, delay: 1.4, duration: 7.2, z: 2 },
                { x: 88, y: 60, size: 1, delay: 2.6, duration: 6.5, z: 2 },
              ].map((mote, i) => (
                <div
                  key={i}
                  className={`absolute rounded-full pointer-events-none z-[${mote.z}]`}
                  style={{
                    left: `${mote.x}%`,
                    top: `${mote.y}%`,
                    width: `${mote.size}px`,
                    height: `${mote.size}px`,
                    background: `radial-gradient(circle, rgba(157,177,133,${
                      0.9 - mote.z * 0.05
                    }) 0%, rgba(157,177,133,0.3) 50%, transparent 100%)`,
                    boxShadow: `0 0 ${mote.size * 2}px rgba(157,177,133,${
                      0.6 - mote.z * 0.04
                    })`,
                    animation: `firefly${i % 4} ${
                      mote.duration
                    }s ease-in-out infinite ${mote.delay}s`,
                    zIndex: mote.z,
                  }}
                />
              ))}
              <style jsx>{`
                @keyframes groundingOrb {
                  0%,
                  100% {
                    transform: translateX(-50%) scale(1);
                    opacity: 0.8;
                  }
                  50% {
                    transform: translateX(-50%) scale(1.15);
                    opacity: 1;
                  }
                }
                @keyframes firefly0 {
                  0%,
                  100% {
                    transform: translate(0, 0);
                    opacity: 0.4;
                  }
                  25% {
                    transform: translate(8px, -12px);
                    opacity: 0.9;
                  }
                  50% {
                    transform: translate(-5px, -8px);
                    opacity: 0.5;
                  }
                  75% {
                    transform: translate(10px, 5px);
                    opacity: 0.8;
                  }
                }
                @keyframes firefly1 {
                  0%,
                  100% {
                    transform: translate(0, 0);
                    opacity: 0.6;
                  }
                  20% {
                    transform: translate(-10px, 8px);
                    opacity: 0.3;
                  }
                  40% {
                    transform: translate(6px, 15px);
                    opacity: 0.9;
                  }
                  60% {
                    transform: translate(-8px, -5px);
                    opacity: 0.5;
                  }
                  80% {
                    transform: translate(12px, -10px);
                    opacity: 0.7;
                  }
                }
                @keyframes firefly2 {
                  0%,
                  100% {
                    transform: translate(0, 0);
                    opacity: 0.5;
                  }
                  30% {
                    transform: translate(15px, 5px);
                    opacity: 0.8;
                  }
                  50% {
                    transform: translate(8px, -15px);
                    opacity: 0.4;
                  }
                  70% {
                    transform: translate(-12px, 10px);
                    opacity: 0.9;
                  }
                }
                @keyframes firefly3 {
                  0%,
                  100% {
                    transform: translate(0, 0);
                    opacity: 0.7;
                  }
                  15% {
                    transform: translate(-6px, -10px);
                    opacity: 0.4;
                  }
                  35% {
                    transform: translate(10px, 8px);
                    opacity: 0.8;
                  }
                  55% {
                    transform: translate(-15px, -3px);
                    opacity: 0.5;
                  }
                  85% {
                    transform: translate(5px, 12px);
                    opacity: 0.9;
                  }
                }
              `}</style>
            </>
          )}

          {/* Cotton background for Comforter (E) - soft textural layer */}
          {hotspot.id === "E" && (
            <div
              className="absolute inset-0 bg-cover opacity-60 z-[2]"
              style={{
                backgroundImage: "url(/images/cotton.jpeg)",
                backgroundPosition: "center",
                // maskImage:
                //   "radial-gradient(ellipse 80% 70% at center, black 0%, transparent 70%)",
                // WebkitMaskImage:
                //   "radial-gradient(ellipse 80% 70% at center, black 0%, transparent 70%)",
              }}
            />
          )}

          {/* Darkening gradient for E - in front of background, behind model */}
          {hotspot.id === "E" && (
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/40 to-transparent z-[3]" />
          )}

          {/* 3D Model Viewer */}
          <div
            className={`absolute inset-0 z-10 ${
              hotspot.id === "B" ? "animate-vibrate" : ""
            }`}
            style={
              hotspot.id === "B"
                ? {
                    animation: "vibrate 2s ease-in-out infinite",
                  }
                : undefined
            }
          >
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                </div>
              }
            >
              <ModelViewer
                modelPath={hotspot.model}
                initialRotation={hotspot.modelRotation}
                spinAxis={hotspot.spinAxis}
                scale={hotspot.modelScale}
                position={hotspot.modelPosition}
                shadowY={hotspot.shadowY}
                matteBlack={hotspot.matteBlack}
                lightColor={hotspot.lightColor}
                lightIntensity={hotspot.lightIntensity}
              />
            </Suspense>
          </div>

          {/* Vibration effect rings for Haptic Resonator (B) */}
          {hotspot.id === "B" && (
            <>
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-white/20 z-[9] pointer-events-none"
                style={{
                  animation: "vibrateRing 2.5s ease-out infinite",
                }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-white/15 z-[9] pointer-events-none"
                style={{
                  animation: "vibrateRing 2.5s ease-out infinite 0.8s",
                }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-white/10 z-[9] pointer-events-none"
                style={{
                  animation: "vibrateRing 2.5s ease-out infinite 1.6s",
                }}
              />
              <style jsx>{`
                @keyframes vibrate {
                  0%,
                  100% {
                    transform: translate(0, 0);
                  }
                  50% {
                    transform: translate(1px, 0.8px);
                  }
                }
                @keyframes vibrateRing {
                  0% {
                    transform: translate(-50%, -50%) scale(1);
                    opacity: 0.25;
                  }
                  100% {
                    transform: translate(-50%, -50%) scale(2);
                    opacity: 0;
                  }
                }
              `}</style>
            </>
          )}

          {/* Pulsing egg-shaped rings for EMF Shielding Liner (C) */}
          {hotspot.id === "C" && (
            <>
              <div
                className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-32 rounded-[50%] border border-[#63a2a4]/30 z-[12] pointer-events-none"
                style={{
                  animation: "eggPulse 3s ease-out infinite",
                }}
              />
              <div
                className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-32 rounded-[50%] border border-[#63a2a4]/25 z-[12] pointer-events-none"
                style={{
                  animation: "eggPulse 3s ease-out infinite 1s",
                }}
              />
              <div
                className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-32 rounded-[50%] border border-[#63a2a4]/20 z-[12] pointer-events-none"
                style={{
                  animation: "eggPulse 3s ease-out infinite 2s",
                }}
              />
              <style jsx>{`
                @keyframes eggPulse {
                  0% {
                    transform: translate(-50%, -50%) scale(2.5);
                    opacity: 0.4;
                  }
                  100% {
                    transform: translate(-50%, -50%) scale(5.5);
                    opacity: 0;
                  }
                }
              `}</style>
            </>
          )}

          {/* Mega-egg foreground for EMF Shielding Liner (C) - in front of model */}
          {hotspot.id === "C" && (
            <div
              className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-contain bg-center bg-no-repeat opacity-50 z-[11] pointer-events-none"
              style={{
                backgroundImage: "url(/images/mega-egg.png)",
              }}
            />
          )}

          <div className="absolute top-4 left-4 z-20">
            <span className="inline-flex items-center justify-center px-3 h-8 rounded-full bg-transparent text-white/50 font-medium text-sm">
              {currentIndex + 1}/{totalCount}
            </span>
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-[radial-gradient(ellipse_at_bottom,rgba(99,99,216,0.3)_0%,transparent_70%)] pointer-events-none z-10" />
        </div>

        <div className="flex-1 flex flex-col p-6 md:p-8 overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-4 leading-tight text-center bg-gradient-to-r from-brand-300 via-brand-200 to-white bg-clip-text text-transparent">
              {hotspot.title}
            </h3>

            {/* Structured description format */}
            {hotspot.structured ? (
              <div className="mb-6">
                {/* Main description - inset card */}
                <div
                  className="rounded-xl p-4 mb-5
                    bg-brand-800/40 border border-brand-700/30
                    shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
                >
                  <p className="text-white/85 text-base leading-relaxed font-medium">
                    {hotspot.structured.main}
                  </p>
                </div>

                {/* Supporting bullet points */}
                <ul className="space-y-2.5 pl-1">
                  {hotspot.structured.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-400/50 mt-1.5" />
                      <span className="text-brand-300/60 text-sm leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              /* Legacy description format */
              <p className="text-brand-300/80 text-base md:text-lg leading-relaxed mb-6">
                {hotspot.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/10">
            <button
              onClick={() => {
                trackCTAClicked("product_drawer", "Join The Waitlist");
                onOpenModal?.();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-brand-600 to-brand-400 text-white shadow-[0_4px_16px_rgba(99,99,216,0.4)] hover:shadow-[0_4px_24px_rgba(99,99,216,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Join The Waitlist
              <svg
                className="w-4 h-4"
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

            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate("prev")}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 group"
                aria-label="Previous component"
              >
                <svg
                  className="w-5 h-5 text-white/70 group-hover:text-white transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={() => onNavigate("next")}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 group"
                aria-label="Next component"
              >
                <svg
                  className="w-5 h-5 text-white/70 group-hover:text-white transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(drawerContent, document.body);
}
