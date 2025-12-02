'use client'

import dynamic from 'next/dynamic'

const ScrollProgressScene = dynamic(() => import('@/components/ui/sections/ScrollProgressScene'), {
  ssr: false,
})

export default function ScrollProgressDemo() {
  return (
    <div className="bg-gradient-to-b from-indigo-900 via-purple-900 to-violet-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Build Your Product</h1>
          <p className="text-2xl text-gray-300 mb-8">
            Watch it assemble stage by stage
          </p>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        <div className="flex-1" />
      </section>

      {/* Progress Section */}
      <section id="progress-section" className="h-[200vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollProgressScene />
        </div>
      </section>

      {/* Stages Detail */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-violet-900 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-center">Development Stages</h2>
          <div className="space-y-8">
            <div className="relative pl-8 border-l-4 border-indigo-500">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-indigo-500"></div>
              <h3 className="text-3xl font-bold mb-2">Stage 1: Foundation</h3>
              <p className="text-gray-300 text-lg">Core architecture and basic structure</p>
            </div>
            <div className="relative pl-8 border-l-4 border-purple-500">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-purple-500"></div>
              <h3 className="text-3xl font-bold mb-2">Stage 2: Core Features</h3>
              <p className="text-gray-300 text-lg">Essential functionality and integrations</p>
            </div>
            <div className="relative pl-8 border-l-4 border-violet-500">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-violet-500"></div>
              <h3 className="text-3xl font-bold mb-2">Stage 3: Premium Add-ons</h3>
              <p className="text-gray-300 text-lg">Advanced features and customizations</p>
            </div>
            <div className="relative pl-8 border-l-4 border-pink-500">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-pink-500"></div>
              <h3 className="text-3xl font-bold mb-2">Stage 4: Complete</h3>
              <p className="text-gray-300 text-lg">Full-featured product ready to launch</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

