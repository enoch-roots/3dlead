"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import EngineeredSection from "@/components/EngineeredSection";
import {
  HeroSection,
  ThreeTechnologiesSection,
  PainPointsSection,
  SolutionSection,
  PricingCard,
  CompetitiveComparisonSection,
  ComparisonTableSection,
  DesignedForSection,
  BottomCTASection,
  EmailCaptureModal,
  VideoModal,
  Footer,
  BackgroundLayers,
  HeroVideoBackground,
} from "@/components/sections";
import { observeSectionVisibility } from "@/lib/analytics";

// Wrapper component to track section visibility
function TrackedSection({ 
  name, 
  index, 
  children 
}: { 
  name: string; 
  index: number; 
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    return observeSectionVisibility(ref.current, name, index);
  }, [name, index]);
  
  return <div ref={ref}>{children}</div>;
}

export default function HomePage() {
  const [showModal, setShowModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      <HeroVideoBackground />
      <BackgroundLayers />
      <div className="relative z-10">
        <TrackedSection name="hero" index={0}>
          <HeroSection onWatchVideo={() => setShowVideoModal(true)} />
        </TrackedSection>
        <TrackedSection name="pain_points" index={1}>
          <PainPointsSection />
        </TrackedSection>
        <TrackedSection name="three_technologies" index={2}>
          <ThreeTechnologiesSection />
        </TrackedSection>
        <TrackedSection name="competitive_comparison" index={3}>
          <CompetitiveComparisonSection />
        </TrackedSection>
        <TrackedSection name="comparison_table" index={4}>
          <ComparisonTableSection onOpenModal={() => setShowModal(true)} />
        </TrackedSection>
        <TrackedSection name="pricing" index={5}>
          <PricingCard onOpenModal={() => setShowModal(true)} />
        </TrackedSection>
        <TrackedSection name="engineered" index={6}>
          <EngineeredSection id="how-it-works" />
        </TrackedSection>
        <TrackedSection name="solution" index={7}>
          <SolutionSection />
        </TrackedSection>
        <TrackedSection name="designed_for" index={8}>
          <DesignedForSection />
        </TrackedSection>
        <TrackedSection name="bottom_cta" index={9}>
          <BottomCTASection />
        </TrackedSection>
        <Footer />
      </div>
      <EmailCaptureModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
      <VideoModal
        isOpen={showVideoModal}
        onClose={() => setShowVideoModal(false)}
      />
    </div>
  );
}
