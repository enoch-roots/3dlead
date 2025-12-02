'use client'

import dynamic from 'next/dynamic'

const ScrollMorphComforterScene = dynamic(() => import('@/components/ui/sections/ScrollMorphComforterScene'), {
  ssr: false,
})

export default function ComforterMorphDemo() {
  return (
    <div className="bg-gradient-to-b from-orange-900 via-amber-900 to-yellow-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Comforter Morph</h1>
          <p className="text-2xl text-gray-300 mb-4">
            Watch the Comforter transform and float
          </p>
          <p className="text-lg text-gray-400 mb-8">
            Scroll to see dynamic transformations • Wave → Rise → Float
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
      <section id="comforter-morph-section" className="h-[200vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollMorphComforterScene />
        </div>
      </section>

      {/* Features */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-yellow-900 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-center">Transformation Stages</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🌊 Wave</h3>
              <p className="text-gray-300 text-lg">
                Gentle undulating motion introduces the comforter with organic movement
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">⬆️ Rise</h3>
              <p className="text-gray-300 text-lg">
                Comforter elevates and rotates, revealing its form from multiple angles
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">✨ Float</h3>
              <p className="text-gray-300 text-lg">
                Dynamic floating with pulsing scale and dramatic lighting effects
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <button className="px-12 py-4 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white rounded-lg font-semibold text-xl hover:shadow-2xl transition">
              Experience the Comforter
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

