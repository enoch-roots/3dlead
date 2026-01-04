"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function HeroVideoBackground() {
  const [loadDesktopVideo, setLoadDesktopVideo] = useState(false);
  const [loadMobileVideo, setLoadMobileVideo] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [fadeOutImage, setFadeOutImage] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const desktopIframeRef = useRef<HTMLIFrameElement>(null);
  const mobileIframeRef = useRef<HTMLIFrameElement>(null);
  const [viewportSize, setViewportSize] = useState<{
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    // Capture viewport size - this prevents jitter on iOS
    const updateViewportSize = () => {
      const width = window.innerWidth;
      // Use the maximum of innerHeight and screen height to ensure coverage on mobile
      const height = Math.max(
        window.innerHeight,
        window.screen?.height || window.innerHeight
      );
      setViewportSize({ width, height });
    };

    // Initial capture
    updateViewportSize();

    // Detect mobile on mount and resize
    const updateMobile = () => {
      const checkMobile = window.matchMedia("(max-width: 767px)").matches;
      setIsMobile(checkMobile);
      return checkMobile;
    };
    const checkMobile = updateMobile();

    // Update on resize (important for desktop responsive testing)
    const handleResize = () => {
      updateViewportSize();
      updateMobile();
    };
    window.addEventListener("resize", handleResize);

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
      return () => {
        cancelIdleCallback(id);
        window.removeEventListener("resize", handleResize);
      };
    } else {
      const timer = setTimeout(() => {
        if (checkMobile) {
          setLoadMobileVideo(true);
        } else {
          setLoadDesktopVideo(true);
        }
      }, 1500);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("resize", handleResize);
      };
    }
  }, []);

  // Listen for Vimeo messages (play events and errors)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only process messages from Vimeo
      if (!event.origin.includes("vimeo.com")) return;

      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;

        // Check for play event - video has started playing
        // Vimeo can send this as event or method field
        if (
          data.event === "play" ||
          data.event === "playProgress" ||
          data.method === "play"
        ) {
          if (!videoError) {
            setFadeOutImage(true);
          }
        }

        // When ready event is received, subscribe to play events
        if (data.event === "ready") {
          // Subscribe to play event on the iframe that sent this
          const subscribeData = { method: "addEventListener", value: "play" };
          if (desktopIframeRef.current?.contentWindow) {
            desktopIframeRef.current.contentWindow.postMessage(
              JSON.stringify(subscribeData),
              "*"
            );
          }
          if (mobileIframeRef.current?.contentWindow) {
            mobileIframeRef.current.contentWindow.postMessage(
              JSON.stringify(subscribeData),
              "*"
            );
          }
        }

        // Check for error events from Vimeo player
        if (data.event === "error" || data.method === "error") {
          console.warn("Vimeo player error detected:", data);
          setVideoError(true);
          setFadeOutImage(false);
        }

        // Check for specific error messages in the data
        if (data.error || data.message?.toLowerCase().includes("security")) {
          console.warn("Vimeo security/error detected:", data);
          setVideoError(true);
          setFadeOutImage(false);
        }
      } catch {
        // Not JSON or parsing failed - check if it's an error string
        if (
          typeof event.data === "string" &&
          (event.data.includes("error") || event.data.includes("security"))
        ) {
          console.warn("Vimeo error string detected:", event.data);
          setVideoError(true);
          setFadeOutImage(false);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [videoError]);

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
        // Use 100vw/100vh for desktop (allows resize), fixed pixels for mobile (prevents iOS jitter)
        width: isMobile && viewportSize ? `${viewportSize.width}px` : "100vw",
        height: isMobile && viewportSize ? `${viewportSize.height}px` : "100vh",
        minWidth: "100vw",
        minHeight: "100vh",
      }}
    >
      {/* Background image - fades out gradually when video is ready */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          opacity: fadeOutImage ? 0 : 1,
          transition: "opacity 1.5s ease-out",
          pointerEvents: fadeOutImage ? "none" : "auto",
        }}
      >
        {/* Desktop placeholder image */}
        <Image
          src="/images/gradientRoomLogo.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden md:block"
          style={{ objectFit: "cover" }}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIBAAAgEEAgMBAAAAAAAAAAAAAQIDAAQFERIhBjFBUf/EABQBAQAAAAAAAAAAAAAAAAAAAAP/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEA/AM+8fzl3jLqSXIRm5jcARxyEE7YD2OtdVWn+XeXO8DPgSTzMTHkJmUF2JBDAfDvVKUqxMSoWdwkRP//Z"
        />
        {/* Mobile placeholder image */}
        <Image
          src="/images/haptic-mobile.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="block md:hidden"
          style={{ objectFit: "cover" }}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIBAAAgEEAgMBAAAAAAAAAAAAAQIDAAQFERIhBjFBUf/EABQBAQAAAAAAAAAAAAAAAAAAAAP/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEA/AM+8fzl3jLqSXIRm5jcARxyEE7YD2OtdVWn+XeXO8DPgSTzMTHkJmUF2JBDAfDvVKUqxMSoWdwkRP//Z"
        />
      </div>

      {/* Video overlay gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/60 via-brand-950/40 to-brand-950/95 z-10 pointer-events-none" />

      {/* Desktop video (16:9) - deferred loading, hidden on mobile or error */}
      {loadDesktopVideo && !isMobile && !videoError && (
        <iframe
          ref={desktopIframeRef}
          src="https://player.vimeo.com/video/1145508475?autopause=0&background=1&quality=540p&api=1"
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

      {/* Mobile video (9:16) - uses fixed pixel dimensions, hidden on error */}
      {loadMobileVideo && isMobile && viewportSize && !videoError && (
        <iframe
          ref={mobileIframeRef}
          src="https://player.vimeo.com/video/1151415099?autopause=0&background=1&autoplay=1&muted=1&loop=1&playsinline=1&quality=360p&api=1"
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
          title="Sound Blanket Haptic"
        />
      )}
    </div>
  );
}
