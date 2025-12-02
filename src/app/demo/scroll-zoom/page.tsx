'use client'

import dynamic from 'next/dynamic'

const ScrollZoomScene = dynamic(() => import('@/components/ui/sections/ScrollZoomScene'), {
  ssr: false,
})

export default function ScrollZoomDemo() {
  return (
    <div className="bg-gradient-to-b from-purple-900 via-indigo-900 to-blue-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Scroll to Explore</h1>
          <p className="text-2xl text-gray-300 mb-8">
            Zoom in and discover product features
          </p>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        <div className="flex-1" />
      </section>

      {/* Zoom Section */}
      <section id="zoom-section" className="h-[200vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollZoomScene />
        </div>
      </section>

      {/* Features List */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-900 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-8 text-center">Feature Highlights</h2>
          <div className="space-y-6">
            <div className="bg-green-500/20 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-2xl font-bold mb-2">Premium Quality</h3>
              <p className="text-gray-300">Top-tier materials and craftsmanship</p>
            </div>
            <div className="bg-blue-500/20 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-bold mb-2">Ergonomic Design</h3>
              <p className="text-gray-300">Comfortable and intuitive to use</p>
            </div>
            <div className="bg-orange-500/20 p-6 rounded-lg border-l-4 border-orange-500">
              <h3 className="text-2xl font-bold mb-2">Smart Features</h3>
              <p className="text-gray-300">AI-powered functionality</p>
            </div>
            <div className="bg-purple-500/20 p-6 rounded-lg border-l-4 border-purple-500">
              <h3 className="text-2xl font-bold mb-2">Long Battery</h3>
              <p className="text-gray-300">Up to 48 hours of continuous use</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

