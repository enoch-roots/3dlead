"use client";

import { useState, useEffect, useCallback, useRef, useImperativeHandle, forwardRef } from "react";
import Image from "next/image";
import ProductDrawer from "./ProductDrawer";
import { EmailCaptureModal } from "./sections";
import { preloadModel } from "./ModelViewer";

export interface ProductInspectorRef {
  openHotspot: (id: string) => void;
}

interface StructuredDescription {
  main: string; // Primary description sentence
  points: string[]; // Supporting bullet points
}

interface HotspotData {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  label: string;
  title: string;
  description?: string; // Legacy single description
  structured?: StructuredDescription; // New format: main sentence + bullet points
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
  pillColor?: string; // color theme for pill (green, teal, purple, violet, indigo)
}

const hotspots: HotspotData[] = [
  {
    id: "A",
    x: 27,
    y: 36.75, // moved down 10%
    label: "A",
    title: "Duvet Cover",
    pillColor: "purple", // All-Natural Materials
    structured: {
      main: "The duvet cover is constructed from organic bamboo fabric woven with silver-threaded conductive fibers, forming a soft, breathable surface that supports electrical continuity through the system's integrated grounding connection.",
      points: [
        "Bamboo fabric selected for softness, airflow, and moisture handling",
        "Silver-threaded fibers provide surface-level conductivity",
        "Conductive fibers are woven directly into the textile structure",
        "Fabric maintains flexibility and drape under regular use",
        "Easily removable and washable",
      ],
    },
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
    x: 75, // moved right 5%
    y: 53, // moved down 5%
    label: "B",
    title: "Haptic Resonator Array",
    pillColor: "green", // Multi-Layer System
    structured: {
      main: "An array of 18 precision-tuned haptic resonators translates full-spectrum audio into physical vibration distributed evenly throughout the blanket, delivering deep bass sensation while preserving mid and high frequency detail without the need for headphones.",
      points: [
        "Resonators are mechanically integrated to reproduce a unified stereo audio field",
        "Responds dynamically to full-bandwidth audio signals",
        "Low frequencies contribute to perceived depth and sensation",
        "Mid and high frequencies preserve clarity and spatial definition",
      ],
    },
    image: "/images/waves.jpeg", // Placeholder B
    model: "/models/puck-web2.glb",
    modelScale: 2.5, // Scale up to match A, C, E size
    matteBlack: true, // Render in matte black finish
  },
  {
    id: "C",
    x: 49, // moved left 3%
    y: 69, // moved down 3%
    label: "C",
    title: "EMF Shielding Liner",
    pillColor: "green", // Multi-Layer System
    structured: {
      main: "The system incorporates a pure-silver mesh liner that passively attenuates electromagnetic interference (EMI) at the material level by reflecting and dissipating electromagnetic energy across commonly encountered frequency ranges.",
      points: [
        "Silver mesh is used for its high electrical conductivity and effectiveness in EMI shielding applications",
        "The liner attenuates EMI across a broad range of commonly encountered frequencies",
        "Mesh geometry is designed to balance shielding performance with flexibility and breathability",
        "The liner integrates with the system's grounding strategy to manage electromagnetic interaction at the material level",
      ],
    },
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
    x: 74,
    y: 15, // moved down 5%
    label: "D",
    title: "Grounding Connection",
    pillColor: "green", // Multi-Layer System
    structured: {
      main: "The system integrates an isolated copper grounding conductor within the duvet cover, creating a passive, controlled pathway that connects the cover’s conductive layer to earth for surface-level charge dissipation without introducing power or active electronics.",
      points: [
        "Copper grounding conductor is embedded within the duvet cover",
        "Dedicated grounding cable connects to a standard earth ground",
        "Conductive layer dissipates surface-level electrical charge",
        "Grounding pathway is separate from all powered systems",
        "Functions purely as a passive electrical reference",
      ],
    },
    image: "/images/gradientRoom.jpg", // Placeholder D
    model: "/models/copper-cable.glb",
    modelScale: 3.0, // Scale up to match A, C, E size
    modelPosition: [0, -2.0, 0], // Move down to center in frame
  },
  {
    id: "E",
    x: 55, // intersection I15/I16/J15/J16
    y: 28, // moved 20% up
    label: "E",
    title: "Comforter",
    pillColor: "purple", // All-Natural Materials
    structured: {
      main: "The comforter is a 100% ethically sourced cotton layer that provides insulation and breathability while preserving a familiar bedding feel and allowing the underlying system components to function as designed.",
      points: [
        "Cotton fibers support natural airflow and moisture vapor transfer",
        "Provides insulation without excessive heat retention",
        "Durable under repeated use and laundering",
        "Contains no electrical or haptic components",
      ],
    },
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

const ProductInspector = forwardRef<ProductInspectorRef>(function ProductInspector(_, ref) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<HotspotData | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modelsPreloaded, setModelsPreloaded] = useState(false);

  const handleHotspotClick = (hotspot: HotspotData) => {
    setActiveHotspot(hotspot);
    setIsDrawerOpen(true);
  };

  // Expose openHotspot function via ref
  useImperativeHandle(ref, () => ({
    openHotspot: (id: string) => {
      const hotspot = hotspots.find(h => h.id === id);
      if (hotspot) {
        handleHotspotClick(hotspot);
      }
    }
  }));

  const handleClose = () => {
    setIsDrawerOpen(false);
  };

  const handleNavigate = useCallback(
    (direction: "prev" | "next") => {
      if (!activeHotspot) return;
      const currentIndex = hotspots.findIndex((h) => h.id === activeHotspot.id);
      let newIndex: number;
      if (direction === "next") {
        newIndex = (currentIndex + 1) % hotspots.length;
      } else {
        newIndex = (currentIndex - 1 + hotspots.length) % hotspots.length;
      }
      setActiveHotspot(hotspots[newIndex]);
    },
    [activeHotspot]
  );

  // Keyboard navigation when drawer is open
  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleNavigate("prev");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNavigate("next");
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen, handleNavigate]);

  // Preload 3D models progressively when section comes into view
  useEffect(() => {
    if (modelsPreloaded) return;
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setModelsPreloaded(true);
          // Stagger preloading to avoid bandwidth saturation
          hotspots.forEach((hotspot, index) => {
            setTimeout(() => {
              preloadModel(hotspot.model);
            }, index * 200); // 200ms between each model
          });
          observer.disconnect();
        }
      },
      { rootMargin: "200px" } // Start preloading 200px before visible
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [modelsPreloaded]);

  return (
    <>
      <div
        ref={containerRef}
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

        {/* Product X-ray image */}
        <Image
          src="/images/x-ray-room.png"
          alt="Sound Blanket X-ray view"
          fill
          className="object-cover"
          loading="lazy"
        />

        {/* Hotspot dots */}
        {hotspots.map((hotspot) => {
          // Color themes matching the bullet points in EngineeredSection
          // Green = Multi-Layer Sleep System (#7dd3a8), Purple = All-Natural Materials (brand-500)
          const pillColors: Record<string, { bg: string; border: string; hoverBg: string; hoverBorder: string; glow: string }> = {
            green: {
              bg: "bg-black/30 shadow-[0_4px_12px_rgba(0,0,0,0.4)]",
              border: "border-[#4ade80]/50",
              hoverBg: "group-hover:bg-black/40",
              hoverBorder: "group-hover:border-[#4ade80]/80",
              glow: "group-hover:shadow-[0_0_25px_rgba(74,222,128,0.5),0_6px_20px_rgba(0,0,0,0.5)]",
            },
            purple: {
              bg: "bg-black/30 shadow-[0_4px_12px_rgba(0,0,0,0.4)]",
              border: "border-brand-400/50",
              hoverBg: "group-hover:bg-black/40",
              hoverBorder: "group-hover:border-brand-400/80",
              glow: "group-hover:shadow-[0_0_20px_rgba(99,99,216,0.5),0_6px_20px_rgba(0,0,0,0.5)]",
            },
          };
          const colors = pillColors[hotspot.pillColor || "green"];
          
          return (
            <button
              key={hotspot.id}
              onClick={() => handleHotspotClick(hotspot)}
              className="absolute group cursor-pointer"
              style={{
                left: `${hotspot.x}%`,
                top: `${hotspot.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              aria-label={`View ${hotspot.title}`}
            >
              {/* Hotspot dot container */}
              <div className="relative w-10 h-10 flex items-center justify-center">
                {/* Outer pulse ring */}
                <span
                  className="absolute w-10 h-10 rounded-full bg-white/20 animate-ping"
                  style={{ animationDuration: "2s" }}
                />
                {/* Middle ring - glows on hover */}
                <span
                  className="absolute w-8 h-8 rounded-full bg-white/10 border border-white/30
                  group-hover:bg-white/30 group-hover:border-white/60 
                  group-hover:shadow-[0_0_20px_rgba(255,255,255,0.5),0_0_40px_rgba(99,99,216,0.4)]
                  transition-all duration-300"
                />
                {/* Center dot */}
                <span
                  className="relative w-3 h-3 rounded-full bg-white 
                  shadow-[0_0_10px_rgba(255,255,255,0.8),0_0_20px_rgba(255,255,255,0.4)]
                  group-hover:scale-125 group-hover:shadow-[0_0_15px_rgba(255,255,255,1),0_0_30px_rgba(255,255,255,0.6)]
                  transition-all duration-300"
                />
              </div>
              {/* Label pill - always visible, glows on hover */}
              <span
                className={`absolute left-1/2 -translate-x-1/2 -top-3 
                px-3 py-1.5 rounded-full backdrop-blur-md 
                text-sm text-white font-bold whitespace-nowrap
                shadow-[0_2px_10px_rgba(0,0,0,0.2)]
                group-hover:text-white group-hover:scale-105
                transition-all duration-300
                ${colors.bg} ${colors.border} ${colors.hoverBg} ${colors.hoverBorder} ${colors.glow}`}
              >
                {hotspot.title}
              </span>
            </button>
          );
        })}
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
        onOpenModal={() => setShowModal(true)}
      />

      {/* Email Capture Modal */}
      <EmailCaptureModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
});

export default ProductInspector;
