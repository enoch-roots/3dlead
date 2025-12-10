"use client";

import { useState } from "react";
import ProductDrawer from "./ProductDrawer";

interface HotspotData {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  label: string;
  title: string;
  description: string;
  image: string; // placeholder for now
  model: string; // path to 3D model file
  modelRotation?: [number, number, number]; // initial rotation [x, y, z] in radians
  spinAxis?: "x" | "y" | "z"; // which axis to spin on (default: y)
  modelScale?: number; // scale multiplier for the model (default: 1.2)
  modelPosition?: [number, number, number]; // position offset [x, y, z]
  shadowY?: number; // Y position of contact shadow (default: -1.5)
  matteBlack?: boolean; // render model in matte black material
  lightColor?: string; // custom light color for 3D model
  lightIntensity?: number; // multiplier for all light intensities (default: 1)
}

const hotspots: HotspotData[] = [
  {
    id: "A",
    x: 25,
    y: 20,
    label: "A",
    title: "Duvet Cover",
    description:
      "Our premium organic bamboo cover features silver-threaded conductive fibers that ground your body naturally while you sleep. The breathable fabric wicks moisture and regulates temperature for optimal comfort.",
    image: "/images/forest-bedroom.jpeg", // Placeholder A
    model: "/models/cover-stack.glb",
    modelRotation: [Math.PI / 2, 0, 0], // Rotate 90 degrees on X axis to stand upright
    spinAxis: "z", // Spin on Z axis to show front and back
    modelPosition: [0, 0.0, 0], // Moved down 20%
    shadowY: -1.0, // Shadow directly beneath model
    modelScale: 1.4,
  },
  {
    id: "B",
    x: 70,
    y: 35,
    label: "B",
    title: "Haptic Resonator Array",
    description:
      "18 precision-tuned haptic resonators deliver low-frequency vibrations (30-80Hz) that sync with your body's natural rhythms. Each resonator is strategically positioned to target key relaxation points.",
    image: "/images/waves.jpeg", // Placeholder B
    model: "/models/puck-web2.glb",
    modelScale: 2.5, // Scale up to match A, C, E size
    matteBlack: true, // Render in matte black finish
  },
  {
    id: "C",
    x: 40,
    y: 60,
    label: "C",
    title: "EMF Shielding Liner",
    description:
      "A pure-silver mesh liner creates a protective sanctuary from electromagnetic interference. Laboratory tested to block up to 99% of EMF radiation for undisturbed, restorative sleep.",
    image: "/images/gradientRoom.jpg", // Placeholder C
    model: "/models/liner-stack.glb",
    modelRotation: [Math.PI / 2, 0, 0], // Rotate 90 degrees on X axis to stand upright
    spinAxis: "z", // Spin on Z axis to show front and back
    modelPosition: [0, 0.3, 0], // Moved down more
    shadowY: -1.0, // Shadow directly beneath model
    lightColor: "#63a2a4", // Teal light for EMF shielding effect
  },
  {
    id: "D",
    x: 75,
    y: 75,
    label: "D",
    title: "Grounding Connection",
    description:
      "A grounding cable connects the product to a grounding point for optimal electrical balance.",
    image: "/images/gradientRoom.jpg", // Placeholder D
    model: "/models/copper-cable.glb",
    modelScale: 3.0, // Scale up to match A, C, E size
    modelPosition: [0, -2.0, 0], // Move down to center in frame
  },
  {
    id: "E",
    x: 25,
    y: 90,
    label: "E",
    title: "Comforter",
    description:
      "A warm, comfortable layer of bedding that adds extra insulation and comfort to the sleep environment.",
    image: "/images/gradientRoom.jpg", // Placeholder E
    model: "/models/comforter.glb",
    modelRotation: [Math.PI / 2, 0, 0], // Rotate 90 degrees on X axis to stand upright
    spinAxis: "z", // Spin on Z axis to show front and back
    modelPosition: [0, 0.5, 0], // Move up to show shadow beneath
    shadowY: -1.0, // Shadow directly beneath model
    lightColor: "#c2ac91", // Warm cotton color to match background
    lightIntensity: 0.25, // Dim lighting for cozy atmosphere
  },
];

export default function ProductInspector() {
  const [activeHotspot, setActiveHotspot] = useState<HotspotData | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleHotspotClick = (hotspot: HotspotData) => {
    setActiveHotspot(hotspot);
    setIsDrawerOpen(true);
  };

  const handleClose = () => {
    setIsDrawerOpen(false);
  };

  const handleNavigate = (direction: "prev" | "next") => {
    if (!activeHotspot) return;
    const currentIndex = hotspots.findIndex((h) => h.id === activeHotspot.id);
    let newIndex: number;
    if (direction === "next") {
      newIndex = (currentIndex + 1) % hotspots.length;
    } else {
      newIndex = (currentIndex - 1 + hotspots.length) % hotspots.length;
    }
    setActiveHotspot(hotspots[newIndex]);
  };

  return (
    <>
      <div
        className="relative rounded-2xl overflow-hidden aspect-square
        bg-gradient-to-br from-brand-800/80 to-brand-900/60
        border border-white/10
        shadow-[0_8px_60px_rgba(0,0,0,0.4),0_0_60px_rgba(99,99,216,0.1)]"
      >
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-24 h-24 border-l-2 border-t-2 border-brand-400/40 rounded-tl-2xl" />
        <div className="absolute bottom-0 right-0 w-24 h-24 border-r-2 border-b-2 border-brand-400/40 rounded-br-2xl" />

        {/* Glow effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)]" />

        {/* Placeholder 3D model area */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
          <div
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-600/30 to-brand-400/20 
            flex items-center justify-center mb-4 border border-brand-400/30
            shadow-[0_0_40px_rgba(99,99,216,0.3)]"
          >
            <svg
              className="w-10 h-10 text-brand-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
              />
            </svg>
          </div>
          <p className="text-brand-400/70 text-sm text-center font-medium">
            3D Product Model
          </p>
          <p className="text-brand-400/50 text-xs text-center mt-1">
            Click hotspots to explore
          </p>
        </div>

        {/* Hotspot dots */}
        {hotspots.map((hotspot) => (
          <button
            key={hotspot.id}
            onClick={() => handleHotspotClick(hotspot)}
            className="absolute group cursor-pointer w-10 h-10 flex items-center justify-center"
            style={{
              left: `${hotspot.x}%`,
              top: `${hotspot.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            aria-label={`View ${hotspot.title}`}
          >
            {/* Outer pulse ring */}
            <span
              className="absolute w-10 h-10 rounded-full bg-white/20 animate-ping"
              style={{ animationDuration: "2s" }}
            />
            {/* Middle ring */}
            <span
              className="absolute w-8 h-8 rounded-full bg-white/10 border border-white/30
              group-hover:bg-white/20 group-hover:border-white/50 transition-all duration-300"
            />
            {/* Center dot */}
            <span
              className="relative w-3 h-3 rounded-full bg-white 
              shadow-[0_0_10px_rgba(255,255,255,0.8),0_0_20px_rgba(255,255,255,0.4)]
              group-hover:scale-125 transition-transform duration-300"
            />
            {/* Label on hover */}
            <span
              className="absolute left-1/2 -translate-x-1/2 -top-2 
              px-2 py-1 rounded-md bg-brand-800/90 backdrop-blur-sm border border-white/20
              text-xs text-white font-medium whitespace-nowrap
              opacity-0 group-hover:opacity-100 transition-opacity duration-300
              pointer-events-none"
            >
              {hotspot.title}
            </span>
          </button>
        ))}
      </div>

      {/* Product Drawer */}
      <ProductDrawer
        isOpen={isDrawerOpen}
        onClose={handleClose}
        hotspot={activeHotspot}
        onNavigate={handleNavigate}
        currentIndex={
          activeHotspot
            ? hotspots.findIndex((h) => h.id === activeHotspot.id)
            : 0
        }
        totalCount={hotspots.length}
      />
    </>
  );
}
