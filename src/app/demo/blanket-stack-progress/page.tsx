'use client'

import dynamic from 'next/dynamic'

const ScrollProgressBlanketStackScene = dynamic(
  () => import('@/components/ui/sections/ScrollProgressBlanketStackScene'),
  { ssr: false }
)

export default function BlanketStackProgressDemo() {
  return (
    <div className="bg-gradient-to-b from-slate-900 via-purple-900 to-indigo-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-teal-500 via-orange-500 to-purple-500 text-white rounded-full text-sm font-bold mb-6">
            ✨ BLANKET STACK ANIMATIONS
          </span>
          <h1 className="text-7xl font-bold mb-6">Layer by Layer</h1>
          <p className="text-2xl text-gray-300 mb-4">
            Watch the perfect blanket stack come together
          </p>
          <p className="text-lg text-gray-400 mb-8">
            Liner → Comforter → Cover • Each layer precisely stacked
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-teal-500/20 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-teal-500"></div>
              <span className="text-sm">Liner</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/20 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-sm">Comforter</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-sm">Cover</span>
            </div>
          </div>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        <div className="flex-1" />
      </section>

      {/* Progress Assembly Section */}
      <section id="blanket-stack-section" className="h-[300vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollProgressBlanketStackScene />
        </div>
      </section>

      {/* Layer Details */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-900 to-black">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-center">The Perfect Stack</h2>
          
          <div className="space-y-8">
            {/* Layer 1 - Liner */}
            <div className="flex items-start gap-8 bg-teal-500/10 p-8 rounded-2xl border border-teal-500/30">
              <div className="w-20 h-20 rounded-xl bg-teal-500 flex items-center justify-center text-4xl shrink-0">
                🛏️
              </div>
              <div>
                <h3 className="text-3xl font-bold text-teal-400 mb-2">Layer 1: Liner</h3>
                <p className="text-gray-300 text-lg mb-4">
                  The foundation layer provides breathability and comfort. It sits directly on your mattress,
                  creating the perfect base for the layers above.
                </p>
                <div className="flex gap-4">
                  <span className="px-3 py-1 bg-teal-500/20 rounded-full text-sm text-teal-300">Breathable</span>
                  <span className="px-3 py-1 bg-teal-500/20 rounded-full text-sm text-teal-300">Moisture-wicking</span>
                  <span className="px-3 py-1 bg-teal-500/20 rounded-full text-sm text-teal-300">Base Layer</span>
                </div>
              </div>
            </div>

            {/* Layer 2 - Comforter */}
            <div className="flex items-start gap-8 bg-orange-500/10 p-8 rounded-2xl border border-orange-500/30">
              <div className="w-20 h-20 rounded-xl bg-orange-500 flex items-center justify-center text-4xl shrink-0">
                🧶
              </div>
              <div>
                <h3 className="text-3xl font-bold text-orange-400 mb-2">Layer 2: Comforter</h3>
                <p className="text-gray-300 text-lg mb-4">
                  The insulation layer descends to cover the liner completely. This middle layer provides
                  warmth and plush comfort, trapping heat while remaining lightweight.
                </p>
                <div className="flex gap-4">
                  <span className="px-3 py-1 bg-orange-500/20 rounded-full text-sm text-orange-300">Insulating</span>
                  <span className="px-3 py-1 bg-orange-500/20 rounded-full text-sm text-orange-300">Plush</span>
                  <span className="px-3 py-1 bg-orange-500/20 rounded-full text-sm text-orange-300">Lightweight</span>
                </div>
              </div>
            </div>

            {/* Layer 3 - Cover */}
            <div className="flex items-start gap-8 bg-purple-500/10 p-8 rounded-2xl border border-purple-500/30">
              <div className="w-20 h-20 rounded-xl bg-purple-500 flex items-center justify-center text-4xl shrink-0">
                ✨
              </div>
              <div>
                <h3 className="text-3xl font-bold text-purple-400 mb-2">Layer 3: Cover</h3>
                <p className="text-gray-300 text-lg mb-4">
                  The finishing layer descends to complete the stack. The cover provides the final aesthetic
                  touch while protecting the layers beneath and adding an extra layer of softness.
                </p>
                <div className="flex gap-4">
                  <span className="px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300">Protective</span>
                  <span className="px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300">Stylish</span>
                  <span className="px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300">Soft Touch</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <button className="px-12 py-4 bg-gradient-to-r from-teal-500 via-orange-500 to-purple-500 text-white rounded-lg font-semibold text-xl hover:shadow-2xl transition">
              Experience the Complete Stack
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

