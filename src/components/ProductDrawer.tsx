"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface HotspotData {
  id: string;
  x: number;
  y: number;
  label: string;
  title: string;
  description: string;
  image: string;
}

interface ProductDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  hotspot: HotspotData | null;
  onNavigate: (direction: "prev" | "next") => void;
  currentIndex: number;
  totalCount: number;
}

export default function ProductDrawer({
  isOpen,
  onClose,
  hotspot,
  onNavigate,
  currentIndex,
  totalCount,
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

  const backdropClasses = isAnimating
    ? "opacity-100"
    : "opacity-0";

  const drawerClasses = isAnimating
    ? "translate-x-0"
    : "translate-x-full";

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
          <div
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-300"
            style={{ backgroundImage: `url(${hotspot.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/20 to-transparent" />

          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-brand-900 font-bold text-base shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              {hotspot.label}
            </span>
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-[radial-gradient(ellipse_at_bottom,rgba(99,99,216,0.3)_0%,transparent_70%)] pointer-events-none" />
        </div>

        <div className="flex-1 flex flex-col p-6 md:p-8 overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 leading-tight">
              {hotspot.title}
            </h3>

            <p className="text-brand-300/80 text-base md:text-lg leading-relaxed mb-6">
              {hotspot.description}
            </p>

            <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-base bg-gradient-to-r from-brand-600 to-brand-400 text-white shadow-[0_4px_20px_rgba(99,99,216,0.4)] hover:shadow-[0_4px_30px_rgba(99,99,216,0.6)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300">
              Learn More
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
          </div>

          <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/10">
            <span className="text-brand-300/60 text-sm">
              {currentIndex + 1} / {totalCount}
            </span>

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
