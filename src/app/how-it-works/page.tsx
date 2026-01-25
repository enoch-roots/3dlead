"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import EngineeredSection from "@/components/EngineeredSection";
import FadeIn from "@/components/FadeIn";
import EmailCapture from "@/components/EmailCapture";
import CircleDivider from "@/components/CircleDivider";
import { VideoModal, type VideoSource } from "@/components/sections";

// Main video (default VideoModal video)
const mainVideoId = "1145508475"; // Desktop
const mainVideoMobileId = "1145509274"; // Mobile

// Testimonial video
const testimonialVideo: VideoSource = {
  id: "testimonial-exhaled",
  title: "It felt like my whole body exhaled",
  vimeoId: "1148751320", // Desktop
  mobileVimeoId: "1150178179", // Mobile
};

// Get Vimeo thumbnail URL
const getVimeoThumbnail = (vimeoId: string) =>
  `https://vumbnail.com/${vimeoId}.jpg`;

export default function HowItWorksPage() {
  const [showModal, setShowModal] = useState(false);
  const [showMainVideo, setShowMainVideo] = useState(false);
  const [showTestimonialVideo, setShowTestimonialVideo] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile for showing correct thumbnail
  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      {/* Spacer for fixed nav */}

      {/* Engineered Section with page fade-in */}
      <FadeIn forceAnimate duration={500}>
        <EngineeredSection />
      </FadeIn>

      <CircleDivider />

      {/* Educational Videos Section */}
      <section className="py-16 md:py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/30 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.08)_0%,transparent_60%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <FadeIn duration={500} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              <span className="text-white">How Sound Becomes&nbsp;</span>
              <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                Sensation
              </span>
            </h2>
            <p className="text-brand-300/70 text-base md:text-lg">
              Experience how the Sound Blanket translates audio into gentle,
              full-body vibration.
            </p>
          </FadeIn>

          <FadeIn
            duration={600}
            delay={100}
            direction="up"
            className="flex justify-center mb-10"
          >
            {/* Video Preview Card - Centered and larger on desktop */}
            <button
              onClick={() => setShowMainVideo(true)}
              className="group relative rounded-2xl md:rounded-3xl overflow-hidden text-left
                w-full max-w-2xl
                bg-gradient-to-b from-brand-800/60 to-brand-900/40
                border border-white/10
                shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                hover:border-brand-400/30 hover:shadow-[0_8px_50px_rgba(99,99,216,0.15)]
                transition-all duration-300 cursor-pointer"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent group-hover:via-brand-400/50 transition-all" />
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-brand-400/10 rounded-full blur-3xl group-hover:bg-brand-400/20 transition-all" />

              <div className="relative aspect-video bg-gradient-to-br from-brand-800 to-brand-900 overflow-hidden">
                {/* Video thumbnail */}
                <Image
                  src={getVimeoThumbnail(
                    isMobile ? mainVideoMobileId : mainVideoId
                  )}
                  alt="Video thumbnail"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                {/* Overlay for better play button visibility */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 
                    flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300
                    shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                  >
                    <svg
                      className="w-7 h-7 md:w-8 md:h-8 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3">
                  Look Inside Sound Blanket&apos;s Design
                </h3>
                <p className="text-brand-300/80 text-sm md:text-base leading-relaxed">
                  Sound Blanket uses embedded transducers to convert sound into
                  subtle, tactile vibrations that move through the body. The
                  sensation is quiet, immersive, and deeply physical — designed
                  to help the body settle without stimulation, noise, or
                  complexity.
                </p>
              </div>
            </button>
          </FadeIn>

          <CircleDivider className="mb-16" />

          <FadeIn duration={500} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              <span className="text-white">Genuine Relief, Felt by </span>
              <br className="md:hidden" />
              <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                Real People
              </span>
            </h2>
            <p className="text-brand-300/70 text-base md:text-lg max-w-3xl mx-auto">
              Early users describe the experience of feeling the Sound
              Blanket&apos;s calming, grounding power wash over them instantly.
            </p>
          </FadeIn>

          <FadeIn
            duration={600}
            delay={100}
            direction="up"
            className="flex justify-center mb-12"
          >
            {/* Testimonial Video Card - Centered and larger on desktop */}
            <button
              onClick={() => setShowTestimonialVideo(true)}
              className="group relative rounded-2xl md:rounded-3xl overflow-hidden text-left
                w-full max-w-2xl
                bg-gradient-to-b from-brand-800/50 to-brand-900/30
                border border-brand-400/20
                shadow-[0_4px_40px_rgba(0,0,0,0.3),0_0_20px_rgba(99,99,216,0.1)]
                hover:border-brand-400/40 hover:shadow-[0_8px_50px_rgba(99,99,216,0.2)]
                transition-all duration-300 cursor-pointer"
            >
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-brand-400/10 rounded-full blur-3xl group-hover:bg-brand-400/20 transition-all" />

              <div className="relative aspect-video bg-gradient-to-br from-brand-800 to-brand-950 overflow-hidden">
                {/* Video thumbnail */}
                <Image
                  src={getVimeoThumbnail(
                    isMobile
                      ? testimonialVideo.mobileVimeoId!
                      : testimonialVideo.vimeoId
                  )}
                  alt="Video thumbnail"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                {/* Overlay for better play button visibility */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-brand-400/20 backdrop-blur-sm border border-brand-400/30 
                    flex items-center justify-center group-hover:bg-brand-400/30 group-hover:scale-110 transition-all duration-300
                    shadow-[0_0_40px_rgba(99,99,216,0.3)]"
                  >
                    <svg
                      className="w-7 h-7 md:w-8 md:h-8 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <p className="text-base md:text-lg text-brand-200/90 leading-relaxed">
                  &ldquo;Okay, that&apos;s kind of{" "}
                  <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent font-bold">
                    incredible
                  </span>{" "}
                  actually. It&apos;s like an{" "}
                  <span className="text-white font-semibold">
                    immersive sound experience
                  </span>
                  . I&apos;ve never{" "}
                  <span className="text-white font-semibold">
                    felt the sound
                  </span>{" "}
                  in my body before. Sound Blanket – I love it!&rdquo;
                </p>
                <p className="text-lg md:text-xl font-display font-bold text-brand-200 italic">
                  &ldquo;Oh I could{" "}
                  <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                    sleep hard
                  </span>{" "}
                  in this!&rdquo;
                </p>
                <p className="text-lg md:text-xl font-display font-bold text-brand-200 italic">
                  &ldquo;It&apos;s{" "}
                  <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                    SO relaxing
                  </span>
                  !&rdquo;
                </p>
              </div>
            </button>
          </FadeIn>
        </div>

        <FadeIn duration={500} delay={200}>
          <div className="text-center">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base
                bg-gradient-to-r from-brand-600 to-brand-400 text-white
                shadow-[0_4px_30px_rgba(99,99,216,0.4)]
                hover:shadow-[0_4px_50px_rgba(99,99,216,0.6)]
                hover:scale-[1.02] active:scale-[0.99]
                transition-all duration-300
                relative overflow-hidden group"
            >
              <span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                  -translate-x-full group-hover:translate-x-full transition-transform duration-700"
              />
              <span className="relative z-10">Join The Waitlist</span>
              <svg
                className="w-5 h-5 relative z-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-brand-400/50 text-sm">
            © {new Date().getFullYear()} Sound Blanket. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Email Capture Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative z-10 w-full max-w-md">
            <button
              onClick={() => setShowModal(false)}
              className="absolute -top-10 right-0 text-white/60 hover:text-white transition-colors"
            >
              <svg
                className="w-8 h-8"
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
            <EmailCapture
              variant="modal"
              onSuccess={() => setShowModal(false)}
            />
          </div>
        </div>
      )}

      {/* Main Video Modal - Uses default Vimeo IDs */}
      <VideoModal
        isOpen={showMainVideo}
        onClose={() => setShowMainVideo(false)}
      />

      {/* Testimonial Video Modal */}
      <VideoModal
        isOpen={showTestimonialVideo}
        onClose={() => setShowTestimonialVideo(false)}
        videos={testimonialVideo}
      />
    </div>
  );
}
