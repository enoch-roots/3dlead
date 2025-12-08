"use client";

export default function VideoBGDemo() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      {/* === FULLSCREEN HERO VIDEO BACKGROUND === */}
      <div
        className="fixed inset-0 w-full h-screen overflow-hidden"
        style={{ zIndex: 0 }}
      >
        {/* Video overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-brand-950/50 to-brand-950 z-10 pointer-events-none" />

        {/* Desktop video (16:9) - shows on all screens until mobile video is added */}
        <iframe
          src="https://player.vimeo.com/video/1143694705?background=1&autoplay=1&muted=1&loop=1&quality=1080p&dnt=1"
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
          allow="autoplay; fullscreen"
          title="Sound Blanket Hero Video"
        />
      </div>

      {/* Debug overlay showing viewport info */}
      <div className="fixed bottom-4 left-4 z-50 bg-black/80 text-white text-xs font-mono p-3 rounded-lg space-y-1">
        <div>Video BG Demo - Testing Responsiveness</div>
        <div className="text-brand-300">Resize window to test coverage</div>
      </div>

      {/* Corner markers to verify full coverage */}
      <div
        className="fixed top-0 left-0 w-4 h-4 bg-red-500/50 z-50"
        title="Top Left"
      />
      <div
        className="fixed top-0 right-0 w-4 h-4 bg-green-500/50 z-50"
        title="Top Right"
      />
      <div
        className="fixed bottom-0 left-0 w-4 h-4 bg-blue-500/50 z-50"
        title="Bottom Left"
      />
      <div
        className="fixed bottom-0 right-0 w-4 h-4 bg-yellow-500/50 z-50"
        title="Bottom Right"
      />
    </div>
  );
}
