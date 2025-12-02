'use client'

import dynamic from 'next/dynamic'

const ScrollRevealComforterScene = dynamic(() => import('@/components/ui/sections/ScrollRevealComforterScene'), {
  ssr: false,
})

export default function ComforterRevealDemo() {
  return (
    <div className="bg-gradient-to-b from-amber-900 via-orange-900 to-red-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Comforter Reveal</h1>
          <p className="text-2xl text-gray-300 mb-4">
            Dramatic materialization effect
          </p>
          <p className="text-lg text-gray-400 mb-8">
            Scroll to watch the Comforter fade into existence • Hidden → Appearing → Revealed
          </p>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        <div className="flex-1" />
      </section>

      {/* Reveal Section */}
      <section id="comforter-reveal-section" className="h-[200vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollRevealComforterScene />
        </div>
      </section>

      {/* Features */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-red-900 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-center">Reveal Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">👻 Fade In</h3>
              <p className="text-gray-300 text-lg">
                Comforter materializes from invisible to fully opaque as you scroll
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">📏 Scale Grow</h3>
              <p className="text-gray-300 text-lg">
                Starts small and grows to full size during the reveal process
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">💫 Particle Ring</h3>
              <p className="text-gray-300 text-lg">
                20 glowing orange particles orbit the comforter, fading in with progress
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">💡 Dynamic Lights</h3>
              <p className="text-gray-300 text-lg">
                Orange and amber lights intensify as reveal completes
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block px-8 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white rounded-lg font-semibold text-lg">
              Perfect for product launches and unveilings
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

