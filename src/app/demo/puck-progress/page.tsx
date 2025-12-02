'use client'

import dynamic from 'next/dynamic'

const ScrollProgressPuckScene = dynamic(() => import('@/components/ui/sections/ScrollProgressPuckScene'), {
  ssr: false,
})

export default function PuckProgressDemo() {
  return (
    <div className="bg-gradient-to-b from-cyan-900 via-purple-900 to-violet-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Puck Assembly Progress</h1>
          <p className="text-2xl text-gray-300 mb-4">
            Stage-by-stage assembly with live progress tracking
          </p>
          <p className="text-lg text-gray-400 mb-8">
            Scroll to watch 4 assembly stages • Side panel tracks progress • Subtle vibration when sealed
          </p>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        <div className="flex-1" />
      </section>

      {/* Progress Assembly Section */}
      <section id="puck-progress-section" className="h-[300vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollProgressPuckScene />
        </div>
      </section>

      {/* Assembly Stages Detail */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-violet-900 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-center">Assembly Stages</h2>
          <div className="space-y-8">
            <div className="relative pl-8 border-l-4 border-cyan-500">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-cyan-500"></div>
              <h3 className="text-3xl font-bold mb-2">0-25%: Reveal Speaker</h3>
              <p className="text-gray-300 text-lg">Components separated, speaker fully visible and ready</p>
            </div>
            <div className="relative pl-8 border-l-4 border-indigo-500">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-indigo-500"></div>
              <h3 className="text-3xl font-bold mb-2">25-50%: Lower Base</h3>
              <p className="text-gray-300 text-lg">Base descends and locks into position around speaker</p>
            </div>
            <div className="relative pl-8 border-l-4 border-purple-500">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-purple-500"></div>
              <h3 className="text-3xl font-bold mb-2">50-75%: Add Cap</h3>
              <p className="text-gray-300 text-lg">Cap moves down to begin sealing the assembly</p>
            </div>
            <div className="relative pl-8 border-l-4 border-pink-500">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-pink-500"></div>
              <h3 className="text-3xl font-bold mb-2">75-100%: Sealed & Pumping</h3>
              <p className="text-gray-300 text-lg">
                Fully assembled! Speaker thumps and vibrates, misty particles show the power
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <button className="px-12 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white rounded-lg font-semibold text-xl hover:shadow-2xl transition">
              Experience the Puck
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

