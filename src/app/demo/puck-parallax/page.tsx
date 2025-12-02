'use client'

import dynamic from 'next/dynamic'

const ScrollParallaxPuckScene = dynamic(() => import('@/components/ui/sections/ScrollParallaxPuckScene'), {
  ssr: false,
})

export default function PuckParallaxDemo() {
  return (
    <div className="bg-gradient-to-b from-indigo-900 via-purple-900 to-fuchsia-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Puck Parallax Layers</h1>
          <p className="text-2xl text-gray-300 mb-4">
            Three assembly states at different depths
          </p>
          <p className="text-lg text-gray-400 mb-8">
            Exploded • Partial • Sealed — all moving at different speeds
          </p>
          <div className="animate-bounce">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
        <div className="flex-1" />
      </section>

      {/* Parallax Section */}
      <section id="puck-parallax-section" className="h-[200vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollParallaxPuckScene />
        </div>
      </section>

      {/* Product Tiers */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-fuchsia-900 to-black">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-center">Assembly States</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-blue-500/20 p-8 rounded-lg border-2 border-blue-500/50">
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">🔓</div>
                <h3 className="text-3xl font-bold mb-4">Exploded View</h3>
              </div>
              <p className="text-gray-300 text-lg mb-6">
                All components separated for inspection. Perfect for understanding the internal design.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><span className="mr-2">•</span> See speaker detail</li>
                <li className="flex items-center"><span className="mr-2">•</span> Inspect base structure</li>
                <li className="flex items-center"><span className="mr-2">•</span> View cap design</li>
              </ul>
            </div>
            
            <div className="bg-purple-500/20 p-8 rounded-lg border-2 border-purple-500/50">
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">🔨</div>
                <h3 className="text-3xl font-bold mb-4">Partial Assembly</h3>
              </div>
              <p className="text-gray-300 text-lg mb-6">
                Components coming together. Speaker begins to integrate with housing.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><span className="mr-2">•</span> Base in position</li>
                <li className="flex items-center"><span className="mr-2">•</span> Speaker secured</li>
                <li className="flex items-center"><span className="mr-2">•</span> Cap approaching</li>
              </ul>
            </div>
            
            <div className="bg-pink-500/20 p-8 rounded-lg border-2 border-pink-500 relative">
              <div className="absolute -top-4 right-4 bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                ACTIVE
              </div>
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">🔒</div>
                <h3 className="text-3xl font-bold mb-4">Sealed & Active</h3>
              </div>
              <p className="text-gray-300 text-lg mb-6">
                Fully assembled and operational. Sealed chamber amplifies bass response.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><span className="mr-2">•</span> Complete seal</li>
                <li className="flex items-center"><span className="mr-2">•</span> Speaker vibrating</li>
                <li className="flex items-center"><span className="mr-2">•</span> Pressure contained</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

