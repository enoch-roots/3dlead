'use client'

import dynamic from 'next/dynamic'

const ScrollMorphScene = dynamic(() => import('@/components/ui/sections/ScrollMorphScene'), {
  ssr: false,
})

export default function ScrollMorphDemo() {
  return (
    <div className="bg-gradient-to-b from-blue-900 via-purple-900 to-orange-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Scroll to Morph</h1>
          <p className="text-2xl text-gray-300 mb-8">
            Watch the product transform as you scroll
          </p>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        <div className="flex-1" />
      </section>

      {/* Morph Section */}
      <section id="morph-section" className="h-screen sticky top-0">
        <ScrollMorphScene />
      </section>

      {/* Description */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-orange-900 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-8 text-center">Dynamic Transformation</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🎨 Color Morphing</h3>
              <p className="text-gray-300 text-lg">
                Smooth color transitions from blue to orange as you scroll
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🌊 Shape Distortion</h3>
              <p className="text-gray-300 text-lg">
                Dynamic mesh distortion increases with scroll progress
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">⚡ Speed Changes</h3>
              <p className="text-gray-300 text-lg">
                Animation speed intensifies as you scroll down
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">📈 Scale Pulsing</h3>
              <p className="text-gray-300 text-lg">
                Object pulses and grows based on scroll position
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

