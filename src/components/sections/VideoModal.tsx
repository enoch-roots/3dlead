"use client";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoModal({ isOpen, onClose }: VideoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
      {/* Close button */}
      <button
        onClick={onClose}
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
  );
}

