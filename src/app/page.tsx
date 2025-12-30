"use client";

import { useState } from "react";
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
import CircleDivider from "@/components/CircleDivider";

export default function HomePage() {
  const [showModal, setShowModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      <HeroVideoBackground />
      <BackgroundLayers />
      <div className="relative z-10">
        <HeroSection onWatchVideo={() => setShowVideoModal(true)} />
        <ThreeTechnologiesSection />
        <PainPointsSection />
        <EngineeredSection id="how-it-works">
          <PricingCard onOpenModal={() => setShowModal(true)} />
        </EngineeredSection>
        <SolutionSection />
        <CompetitiveComparisonSection onOpenModal={() => setShowModal(true)} />
        <ComparisonTableSection onOpenModal={() => setShowModal(true)} />

        <DesignedForSection />
        <BottomCTASection />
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
