"use client";

export default function VideoNativeDemo() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-red-500">
      {/* RED BACKGROUND - If you see red, the video isn't covering */}

      {/* === FULLSCREEN HERO VIDEO BACKGROUND === */}
      <div className="fixed inset-0" style={{ zIndex: 0 }}>
        {/* Native HTML5 video with object-fit: cover */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            objectFit: "cover",
          }}
          src="/videos/old-hero.mp4"
        />
      </div>

      {/* Overlay gradient - DISABLED FOR TESTING */}
      {/* <div className="fixed inset-0 bg-gradient-to-b from-brand-950/70 via-brand-950/50 to-brand-950 z-10 pointer-events-none" /> */}

      {/* Debug overlay showing viewport info */}
      <div className="fixed bottom-4 left-4 z-50 bg-black/80 text-white text-xs font-mono p-3 rounded-lg space-y-1">
        <div>Native Video Demo - RAW TEST</div>
        <div className="text-brand-300">
          No overlay, red bg = gap in coverage
        </div>
        <div className="text-green-400 mt-2">✓ object-fit: cover</div>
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
