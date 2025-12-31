"use client";

import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export default function AboutPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      {/* Spacer for fixed nav */}

      {/* Meet the Founders Section */}
      <section className="py-16 md:py-24 px-4 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950 via-brand-900/20 to-brand-950 pointer-events-none" />

        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M0 20h40M20 0v40' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Decorative glows */}
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-brand-400/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <FadeIn forceAnimate duration={400} delay={0}>
              <p className="text-brand-400 text-xs uppercase tracking-[0.3em] font-medium mb-4">
                The Visionaries
              </p>
            </FadeIn>
            <FadeIn forceAnimate duration={400} delay={100}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-5 leading-tight">
                <span className="text-white">Meet the</span>
                <br className="md:hidden" />
                <span className="hidden md:inline"> </span>
                <span className="bg-gradient-to-r from-brand-400 to-emerald-400 bg-clip-text text-transparent">
                  Founders
                </span>
              </h2>
            </FadeIn>
            <FadeIn forceAnimate duration={400} delay={200}>
              <p className="text-brand-300/70 text-base md:text-lg max-w-2xl mx-auto">
                Designed by audio engineers and musicians who understand sound
                as something you don&apos;t just hear, but feel.
              </p>
            </FadeIn>
          </div>

          {/* Founders Grid */}
          <div className="space-y-16 md:space-y-24">
            {/* Founder 1 */}
            <div
              className="relative rounded-3xl overflow-hidden
                bg-gradient-to-br from-brand-900/80 via-brand-950/90 to-emerald-950/60
                border border-emerald-500/10
                shadow-[0_20px_80px_rgba(52,211,153,0.08),0_8px_32px_rgba(0,0,0,0.4)]
                p-6 md:p-10"
            >
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(52,211,153,0.08)_0%,transparent_50%)] pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(99,99,216,0.06)_0%,transparent_50%)] pointer-events-none" />

              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-l border-t border-emerald-400/20 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-r border-b border-teal-400/20 rounded-br-3xl" />

              <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Image - always visible, fades in smoothly */}
                <FadeIn forceAnimate duration={700} delay={300} direction="left">
                  <div
                    className="relative rounded-2xl overflow-hidden
                      bg-gradient-to-br from-brand-800/60 to-brand-900/40
                      border border-emerald-400/20
                      shadow-[0_8px_40px_rgba(52,211,153,0.15),0_4px_20px_rgba(0,0,0,0.3)]
                      aspect-[4/5] md:aspect-[3/4]"
                  >
                    <Image
                      src="/images/lance.jpeg"
                      alt="Lance - Founder"
                      fill
                      className="object-cover object-top"
                      loading="eager"
                    />
                    {/* Top glow */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                  </div>
                </FadeIn>

                {/* Content - fades in with slight delay */}
                <FadeIn forceAnimate duration={600} delay={400} direction="right">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                      <span className="bg-gradient-to-r from-emerald-300 via-teal-400 to-cyan-300 bg-clip-text text-transparent">
                        Lance Holloway Jr.
                      </span>
                    </h3>

                    <p className="text-brand-200/80 text-base md:text-lg leading-relaxed mb-6">
                      is an audio systems engineer and function-driven product
                      designer with over 12 years of experience designing, tuning,
                      and deploying sound systems at every scale—from private
                      events to large festivals and arenas. A lifelong mechanic
                      known for rebuilding his family&apos;s cars from the ground
                      up, he brings a deep, practical understanding of complex
                      system construction, component interaction, and engineering
                      synergy. His work is defined by precision, efficiency, and
                      reliability, shaped by years of optimizing live audio
                      systems under real-world constraints.
                    </p>

                    {/* Credentials */}
                    <div className="space-y-4">
                      {[
                        "Designs and tunes large-scale sound systems with a focus on performance, stability, and efficiency.",
                        "Applies hands-on mechanical thinking to product design, grounded in real-world durability and build practicality.",
                        "Brings systems-level discipline to building robust, efficient products designed to redefine how the world sleeps.",
                      ].map((credential, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mt-0.5">
                            <svg
                              className="w-4 h-4 text-emerald-400"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-brand-200 leading-relaxed">
                            {credential}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>

            {/* Founder 2 - Reversed Layout */}
            <div
              className="relative rounded-3xl overflow-hidden
                bg-gradient-to-br from-brand-900/80 via-brand-950/90 to-blue-950/60
                border border-blue-500/10
                shadow-[0_20px_80px_rgba(56,189,248,0.08),0_8px_32px_rgba(0,0,0,0.4)]
                p-6 md:p-10"
            >
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.08)_0%,transparent_50%)] pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,99,216,0.06)_0%,transparent_50%)] pointer-events-none" />

              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/30 to-transparent" />

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-l border-t border-sky-400/20 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-r border-b border-blue-400/20 rounded-br-3xl" />

              <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Content - Desktop Order First */}
                <FadeIn duration={600} delay={0} direction="left" className="md:order-1 order-2">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                      <span className="bg-gradient-to-r from-brand-400 via-blue-400 to-sky-300 bg-clip-text text-transparent">
                        Kyle Lensch
                      </span>
                    </h3>

                    <p className="text-brand-200/80 text-base md:text-lg leading-relaxed mb-6">
                      is an audio engineer with over 12 years of experience, as
                      well as a product designer and immersive artist working at
                      the intersection of sound, vibration, and human physiology.
                      His work blends lifelong multidisciplinary artistic practice
                      with a deep interest in wellness, mindful living, and the
                      merging of seemingly disparate worlds. Through clear
                      language and visually compelling storytelling, he transforms
                      complex technical systems into intuitive, felt experiences.
                    </p>

                    {/* Credentials */}
                    <div className="space-y-4">
                      {[
                        "Serves as the primary designer and creative director, shaping both the conceptual vision and its experiential execution.",
                        "Bridges vision-focused design and tangible realization, ensuring narrative clarity and experiential coherence across all technical layers.",
                        "Approaches creative work as systems thinking: aligning hardware, software, environment, and narrative into a single experiential arc.",
                      ].map((credential, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center mt-0.5">
                            <svg
                              className="w-4 h-4 text-sky-300"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-brand-200 leading-relaxed">
                            {credential}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Image - Desktop Order Second */}
                <FadeIn duration={700} delay={100} direction="right" className="md:order-2 order-1">
                  <div
                    className="relative rounded-2xl overflow-hidden
                      bg-gradient-to-br from-brand-800/60 to-brand-900/40
                      border border-sky-400/20
                      shadow-[0_8px_40px_rgba(56,189,248,0.15),0_4px_20px_rgba(0,0,0,0.3)]
                      aspect-[4/5] md:aspect-[3/4]"
                  >
                    {/* Founder Image */}
                    <Image
                      src="/images/kyle.jpeg"
                      alt="Kyle - Co-Founder"
                      fill
                      className="object-cover"
                      loading="eager"
                    />
                    {/* Subtle overlay for consistency */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent to-transparent" />
                    {/* Top glow */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>

          {/* Bottom Quote/Mission */}
          <FadeIn duration={600} delay={100}>
            <div className="mt-16 text-center">
              <div
                className="relative rounded-2xl overflow-hidden
                  bg-gradient-to-br from-brand-800/40 to-brand-900/20
                  border border-brand-400/20
                  shadow-[0_4px_40px_rgba(0,0,0,0.3)]
                  p-8 md:p-10
                  max-w-3xl mx-auto"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />

                <svg
                  className="w-12 h-12 text-brand-400/20 mx-auto mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                <p className="text-xl md:text-2xl font-display text-white/90 italic mb-4 leading-relaxed">
                  Everything we design starts with sound — how it&apos;s perceived,
                  felt, and integrated into the human experience.
                </p>

                <div className="flex items-center justify-center gap-3 text-brand-300/70">
                  <div className="h-px w-12 bg-brand-400/30" />
                  <span className="text-sm uppercase tracking-wider">
                    The Sound Blanket Team
                  </span>
                  <div className="h-px w-12 bg-brand-400/30" />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-brand-400/50 text-sm">
            © {new Date().getFullYear()} Sound Blanket. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
