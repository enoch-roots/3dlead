"use client";

export default function HeroVideoBackground() {
  return (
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
  );
}

