'use client'

import dynamic from 'next/dynamic'

const ScrollRevealScene = dynamic(() => import('@/components/ui/sections/ScrollRevealScene'), {
  ssr: false,
})

export default function ScrollRevealDemo() {
  return (
    <div className="bg-black text-white">
      {/* Intro Section */}
      <section className="min-h-screen flex flex-col bg-gradient-to-b from-purple-900 to-black">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Scroll to Reveal</h1>
          <p className="text-2xl text-gray-300 mb-8">
            Watch the product assemble as you scroll
          </p>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        
        {/* Spacer for better scroll experience */}
        <div className="flex-1" />
      </section>

      {/* Product Reveal Section */}
      <section id="product-reveal" className="h-screen relative">
        <div className="sticky top-0 h-screen">
          <ScrollRevealScene />
        </div>
      </section>

      {/* Details Section */}
      <section className="h-screen flex items-center justify-center bg-gradient-to-b from-black to-purple-900">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-8 text-center">Product Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">📦 Exploded View</h3>
              <p className="text-gray-300 text-lg">
                Parts float apart and come together as you scroll, revealing internal structure
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">✨ Reflective Surface</h3>
              <p className="text-gray-300 text-lg">
                Premium reflective floor adds depth and sophistication to the presentation
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🎯 Scroll-Triggered</h3>
              <p className="text-gray-300 text-lg">
                Perfectly synced with scroll position for interactive storytelling
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🎨 Premium Materials</h3>
              <p className="text-gray-300 text-lg">
                Metallic finishes and glowing elements create luxury appeal
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

