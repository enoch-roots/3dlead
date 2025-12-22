"use client";

export default function BackgroundLayers() {
  return (
    <>
      {/* Main gradient overlay */}
      <div
        className="fixed inset-0 bg-gradient-to-b from-transparent via-brand-950/40 to-brand-950 pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Radial glow from top */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[800px] 
        bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.2)_0%,rgba(99,99,216,0.12)_40%,transparent_70%)] 
        pointer-events-none"
        style={{ zIndex: 2 }}
      />

      {/* Side glows */}
      <div
        className="fixed top-1/4 -left-60 w-[600px] h-[800px] 
        bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.2)_0%,transparent_60%)] 
        pointer-events-none blur-3xl"
        style={{ zIndex: 2 }}
      />
      <div
        className="fixed top-1/3 -right-60 w-[600px] h-[800px] 
        bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.15)_0%,transparent_60%)] 
        pointer-events-none blur-3xl"
        style={{ zIndex: 2 }}
      />

      {/* Bottom ambient */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] 
        bg-[radial-gradient(ellipse_at_bottom,rgba(62,29,119,0.25)_0%,transparent_60%)] 
        pointer-events-none"
        style={{ zIndex: 2 }}
      />
    </>
  );
}

