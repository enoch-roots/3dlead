"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function HeroVideoBackground() {
  const [loadDesktopVideo, setLoadDesktopVideo] = useState(false);
  const [loadMobileVideo, setLoadMobileVideo] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [fadeOutImage, setFadeOutImage] = useState(false);
  const [viewportSize, setViewportSize] = useState<{
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    // Capture viewport size on mount - this prevents jitter on iOS
    // Use the maximum of innerHeight and screen height to ensure coverage
    const width = window.innerWidth;
    const height = Math.max(window.innerHeight, window.screen.height);
    setViewportSize({ width, height });

    // Detect mobile on mount
    const checkMobile = window.matchMedia("(max-width: 767px)").matches;
    setIsMobile(checkMobile);

    // Defer video loading until after critical content
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(
        () => {
          if (checkMobile) {
            setLoadMobileVideo(true);
          } else {
            setLoadDesktopVideo(true);
          }
        },
        { timeout: 3000 }
      );
      return () => cancelIdleCallback(id);
    } else {
      const timer = setTimeout(() => {
        if (checkMobile) {
          setLoadMobileVideo(true);
        } else {
          setLoadDesktopVideo(true);
        }
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Gradually fade out the image once video has had time to buffer and play
  // Using a longer delay to ensure video is actually playing before fading
  useEffect(() => {
    if (loadDesktopVideo || loadMobileVideo) {
      // Wait 5 seconds for video to buffer and start playing
      // This is conservative to prevent showing background color
      const timer = setTimeout(() => {
        setFadeOutImage(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [loadDesktopVideo, loadMobileVideo]);

  // Calculate fixed dimensions for mobile video (9:16 aspect ratio)
  const getMobileVideoDimensions = () => {
    if (!viewportSize) return { width: "100vw", height: "100vh" };
    const { width: vw, height: vh } = viewportSize;
    // For 9:16 video to cover viewport
    const videoWidth = Math.max(vw, vh * (9 / 16));
    const videoHeight = Math.max(vh, vw * (16 / 9));
    return { width: `${videoWidth}px`, height: `${videoHeight}px` };
  };

  const mobileDimensions = getMobileVideoDimensions();

  return (
    <div
      className="fixed inset-0 overflow-hidden z-0"
      style={{
        // Use fixed pixel dimensions on mobile to prevent iOS jitter
        width: viewportSize ? `${viewportSize.width}px` : "100vw",
        height: viewportSize ? `${viewportSize.height}px` : "100vh",
      }}
    >
      {/* Background image - fades out gradually when video is ready */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          opacity: fadeOutImage ? 0 : 1,
          transition: "opacity 4s ease-out",
          pointerEvents: fadeOutImage ? "none" : "auto",
        }}
      >
        <Image
          src="/images/gradientRoomLogo.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIBAAAgEEAgMBAAAAAAAAAAAAAQIDAAQFERIhBjFBUf/EABQBAQAAAAAAAAAAAAAAAAAAAAP/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEA/AM+8fzl3jLqSXIRm5jcARxyEE7YD2OtdVWn+XeXO8DPgSTzMTHkJmUF2JBDAfDvVKUqxMSoWdwkRP//Z"
        />
      </div>

      {/* Video overlay gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/60 via-brand-950/40 to-brand-950/95 z-10 pointer-events-none" />

      {/* Desktop video (16:9) - deferred loading, hidden on mobile */}
      {loadDesktopVideo && !isMobile && (
        <iframe
          src="https://player.vimeo.com/video/1145508475?autopause=0&background=1&quality=540p"
          className="hidden md:block"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "max(100vw, 177.78vh)",
            height: "max(100vh, 56.25vw)",
            transform: "translate(-50%, -50%)",
            border: "none",
            pointerEvents: "none",
          }}
          allow="autoplay; fullscreen; picture-in-picture;"
          referrerPolicy="strict-origin-when-cross-origin"
          title="SB-Animation_Final_16x9"
        />
      )}

      {/* Mobile video (9:16) - uses fixed pixel dimensions to prevent iOS jitter */}
      {loadMobileVideo && isMobile && viewportSize && (
        <iframe
          src="https://player.vimeo.com/video/1150229558?autopause=0&background=1&autoplay=1&muted=1&loop=1&playsinline=1&quality=360p"
          className="block md:hidden"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: mobileDimensions.width,
            height: mobileDimensions.height,
            transform: "translate(-50%, -50%)",
            border: "none",
            pointerEvents: "none",
          }}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Haptic Turning Loop 9x16"
        />
      )}
    </div>
  );
}
