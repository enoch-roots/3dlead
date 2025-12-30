"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function HeroVideoBackground() {
  const [loadDesktopVideo, setLoadDesktopVideo] = useState(false);
  const [loadMobileVideo, setLoadMobileVideo] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [fadeOutImage, setFadeOutImage] = useState(false);

  useEffect(() => {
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

  // Gradually fade out the image once video starts loading
  useEffect(() => {
    if (loadDesktopVideo || loadMobileVideo) {
      // Wait for video to buffer/start playing before fading
      const timer = setTimeout(() => {
        setFadeOutImage(true);
      }, 2000); // 2 second delay to let video buffer
      return () => clearTimeout(timer);
    }
  }, [loadDesktopVideo, loadMobileVideo]);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden z-0">
      {/* Background image - fades out gradually when video is ready */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          opacity: fadeOutImage ? 0 : 1,
          transition: "opacity 4s ease-out", // Very gradual 4 second fade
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

      {/* Mobile video (9:16) - deferred loading, hidden on desktop */}
      {loadMobileVideo && isMobile && (
        <iframe
          src="https://player.vimeo.com/video/1150229558?autopause=0&background=1&autoplay=1&muted=1&loop=1&playsinline=1&quality=360p"
          className="block md:hidden"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "max(100vw, 56.25vh)",
            height: "max(100vh, 177.78vw)",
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
