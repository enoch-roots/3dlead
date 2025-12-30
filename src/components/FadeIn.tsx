"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number; // delay in ms
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number; // duration in ms
  threshold?: number; // 0-1, how much of element needs to be visible
  once?: boolean; // only animate once
  forceAnimate?: boolean; // always animate, even above fold
  blur?: boolean; // add blur effect to animation
  skeleton?: boolean; // show shimmer skeleton placeholder before animating
}

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 600,
  threshold = 0.1,
  once = true,
  forceAnimate = false,
  blur = false,
  skeleton = false,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  // For forceAnimate, start in "pending" state (hidden from first render)
  // Otherwise start "idle" (visible for SSR)
  const [state, setState] = useState<"idle" | "pending" | "hidden" | "visible">(
    forceAnimate ? "pending" : "idle"
  );

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const rect = currentRef.getBoundingClientRect();
    const isAboveFold = rect.top < window.innerHeight;

    if (forceAnimate) {
      // For forceAnimate, we start in "pending" (hidden), wait a frame, then animate
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setState("visible");
        });
      });
      return;
    }

    if (isAboveFold) {
      // Element is above fold - keep it visible, no animation needed
      setState("visible");
      return;
    }

    // Element is below fold - hide it and wait for scroll
    setState("hidden");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("visible");
          if (once) {
            observer.unobserve(currentRef);
          }
        } else if (!once) {
          setState("hidden");
        }
      },
      { threshold }
    );

    observer.observe(currentRef);

    return () => {
      observer.unobserve(currentRef);
    };
  }, [threshold, once, forceAnimate]);

  const isHidden = state === "hidden" || state === "pending";
  const showSkeleton = skeleton && isHidden;

  const getTransform = () => {
    if (!isHidden) return "translate3d(0, 0, 0)";
    switch (direction) {
      case "up":
        return "translate3d(0, 12px, 0)";
      case "down":
        return "translate3d(0, -12px, 0)";
      case "left":
        return "translate3d(12px, 0, 0)";
      case "right":
        return "translate3d(-12px, 0, 0)";
      case "none":
        return "translate3d(0, 0, 0)";
      default:
        return "translate3d(0, 12px, 0)";
    }
  };

  const opacity = isHidden ? 0 : 1;
  const filterValue = blur && isHidden ? "blur(4px)" : "blur(0px)";
  const shouldTransition = state === "visible";

  // Smooth easing curves
  const smoothEase = "cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Subtle pulsing glow placeholder */}
      {skeleton && (
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2"
          style={{
            height: "70%",
            opacity: showSkeleton ? 1 : 0,
            transitionProperty: "opacity",
            transitionDuration: `${duration * 0.4}ms`,
            transitionTimingFunction: smoothEase,
            pointerEvents: "none",
          }}
        >
          {/* Pulsing glow */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(139,92,246,0.18) 0%, rgba(99,99,216,0.10) 50%, transparent 80%)",
              animation: showSkeleton
                ? "pulse-glow 2.5s ease-in-out infinite"
                : "none",
            }}
          />
        </div>
      )}

      {/* Actual content */}
      <div
        style={{
          opacity,
          transform: getTransform(),
          filter: blur ? filterValue : undefined,
          transitionProperty: shouldTransition
            ? blur
              ? "opacity, transform, filter"
              : "opacity, transform"
            : "none",
          transitionDuration: shouldTransition
            ? blur
              ? `${duration * 1.2}ms, ${duration}ms, ${duration * 0.8}ms`
              : `${duration * 1.2}ms, ${duration}ms`
            : "0ms",
          transitionTimingFunction: smoothEase,
          transitionDelay: shouldTransition ? `${delay}ms` : "0ms",
        }}
      >
        {children}
      </div>

      {/* Keyframe styles */}
      <style jsx>{`
        @keyframes pulse-glow {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(0.95);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
