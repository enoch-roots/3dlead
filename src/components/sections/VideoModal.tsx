"use client";

import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";

export interface VideoSource {
  id: string;
  title: string;
  /** Vimeo video ID (e.g., "1145508475") */
  vimeoId: string;
  /** Optional mobile-specific Vimeo ID for portrait videos */
  mobileVimeoId?: string;
  /** Optional thumbnail URL for gallery display */
  thumbnail?: string;
}

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Single video or array of videos for gallery mode */
  videos?: VideoSource | VideoSource[];
  /** Starting index when in gallery mode */
  initialIndex?: number;
}

// Default videos (original behavior)
const DEFAULT_VIDEOS: VideoSource[] = [
  {
    id: "main",
    title: "Sound Blanket Full Video",
    vimeoId: "1145508475",
    mobileVimeoId: "1145509274",
  },
];

/**
 * Build Vimeo embed URL with standard parameters
 */
function buildVimeoUrl(vimeoId: string, isMobile: boolean = false): string {
  const params = new URLSearchParams({
    autoplay: "1",
    autopause: "0",
    dnt: "1",
    title: "0",
    byline: "0",
    portrait: "0",
  });

  if (isMobile) {
    params.set("playsinline", "1");
  }

  return `https://player.vimeo.com/video/${vimeoId}?${params.toString()}`;
}

export default function VideoModal({
  isOpen,
  onClose,
  videos,
  initialIndex = 0,
}: VideoModalProps) {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // Normalize videos to array
  const videoList: VideoSource[] = videos
    ? Array.isArray(videos)
      ? videos
      : [videos]
    : DEFAULT_VIDEOS;

  const currentVideo = videoList[currentIndex];
  const hasMultiple = videoList.length > 1;

  // Reset index when videos change
  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, videos]);

  // Detect mobile on mount
  useEffect(() => {
    setMounted(true);
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  // Lock body scroll when modal is open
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

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
      } else if (hasMultiple) {
        if (e.key === "ArrowLeft") {
          setCurrentIndex(
            (prev) => (prev - 1 + videoList.length) % videoList.length
          );
        } else if (e.key === "ArrowRight") {
          setCurrentIndex((prev) => (prev + 1) % videoList.length);
        }
      }
    },
    [isOpen, onClose, hasMultiple, videoList.length]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!isOpen || !mounted) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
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

      {/* Navigation arrows (gallery mode) */}
      {hasMultiple && (
        <>
          <button
            onClick={() =>
              setCurrentIndex(
                (prev) => (prev - 1 + videoList.length) % videoList.length
              )
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={() =>
              setCurrentIndex((prev) => (prev + 1) % videoList.length)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </>
      )}

      {/* Video title and counter (gallery mode) */}
      {hasMultiple && (
        <div className="absolute top-4 left-4 z-20 text-white">
          <p className="text-sm text-white/60">
            {currentIndex + 1} / {videoList.length}
          </p>
          <p className="text-lg font-medium">{currentVideo.title}</p>
        </div>
      )}

      {/* Single Video Player - renders only one iframe to prevent double audio */}
      <div className="w-full h-full">
        <iframe
          key={`${isMobile ? "mobile" : "desktop"}-${currentVideo.id}`}
          src={buildVimeoUrl(
            isMobile && currentVideo.mobileVimeoId
              ? currentVideo.mobileVimeoId
              : currentVideo.vimeoId,
            isMobile
          )}
          className="w-full h-full"
          style={{ border: "none" }}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          title={currentVideo.title}
        />
      </div>

      {/* Thumbnail gallery (gallery mode) */}
      {hasMultiple && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {videoList.map((video, index) => (
            <button
              key={video.id}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-white scale-110"
                  : "bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to video ${index + 1}: ${video.title}`}
            />
          ))}
        </div>
      )}
    </div>
  );

  return createPortal(modalContent, document.body);
}
