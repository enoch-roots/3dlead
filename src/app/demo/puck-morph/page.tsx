'use client'

import dynamic from 'next/dynamic'

const ScrollMorphPuckScene = dynamic(() => import('@/components/ui/sections/ScrollMorphPuckScene'), {
  ssr: false,
})

export default function PuckMorphDemo() {
  return (
    <div className="bg-gradient-to-b from-blue-900 via-purple-900 to-pink-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Puck Assembly</h1>
          <p className="text-2xl text-gray-300 mb-4">
            Scroll to seal the Puck
          </p>
          <p className="text-lg text-gray-400 mb-8">
            Starts open • Scroll down to close and seal • Feel the vibration at 90%
          </p>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        <div className="flex-1" />
      </section>

      {/* Assembly Section */}
      <section id="puck-morph-section" className="h-[200vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollMorphPuckScene />
        </div>
      </section>

      {/* Features */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-900 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-center">Assembly Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🔊 Puck Vibration</h3>
              <p className="text-gray-300 text-lg">
                When 90%+ sealed, the entire Puck thumps and vibrates showing active bass response
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🔒 Perfect Seal</h3>
              <p className="text-gray-300 text-lg">
                Base and cap perfectly enclose the speaker. No parts pass through each other.
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🎬 Precise Movement</h3>
              <p className="text-gray-300 text-lg">
                Base flipped 180°, cap and base move together to seal without clipping
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">✨ Speaker Stays Put</h3>
              <p className="text-gray-300 text-lg">
                Speaker remains centered with only subtle vibration until fully sealed
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

