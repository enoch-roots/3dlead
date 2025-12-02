'use client'

import dynamic from 'next/dynamic'

const ScrollParallaxScene = dynamic(() => import('@/components/ui/sections/ScrollParallaxScene'), {
  ssr: false,
})

export default function ScrollParallaxDemo() {
  return (
    <div className="bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900 text-white">
      {/* Intro */}
      <section className="min-h-screen flex flex-col">
        <div className="text-center pt-20 pb-12">
          <h1 className="text-7xl font-bold mb-6">Parallax Layers</h1>
          <p className="text-2xl text-gray-300 mb-8">
            Three tiers moving at different speeds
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
      <section id="parallax-section" className="h-[200vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollParallaxScene />
        </div>
      </section>

      {/* Pricing */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-900 to-black">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-12 text-center">Choose Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-indigo-500/20 p-8 rounded-lg border-2 border-indigo-500/50">
              <h3 className="text-3xl font-bold mb-4">Starter</h3>
              <div className="text-5xl font-bold mb-6">$29<span className="text-xl text-gray-400">/mo</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="mr-2">✓</span> Basic features</li>
                <li className="flex items-center"><span className="mr-2">✓</span> 5 projects</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Email support</li>
              </ul>
              <button className="w-full py-3 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition">
                Get Started
              </button>
            </div>
            
            <div className="bg-purple-500/20 p-8 rounded-lg border-2 border-purple-500 transform scale-105">
              <div className="text-center mb-4"><span className="bg-purple-500 px-4 py-1 rounded-full text-sm">POPULAR</span></div>
              <h3 className="text-3xl font-bold mb-4">Professional</h3>
              <div className="text-5xl font-bold mb-6">$79<span className="text-xl text-gray-400">/mo</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="mr-2">✓</span> All basic features</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Unlimited projects</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Priority support</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Advanced analytics</li>
              </ul>
              <button className="w-full py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition">
                Get Started
              </button>
            </div>
            
            <div className="bg-pink-500/20 p-8 rounded-lg border-2 border-pink-500/50">
              <h3 className="text-3xl font-bold mb-4">Enterprise</h3>
              <div className="text-5xl font-bold mb-6">$199<span className="text-xl text-gray-400">/mo</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><span className="mr-2">✓</span> Everything in Pro</li>
                <li className="flex items-center"><span className="mr-2">✓</span> White-label</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Dedicated support</li>
                <li className="flex items-center"><span className="mr-2">✓</span> Custom integrations</li>
              </ul>
              <button className="w-full py-3 bg-pink-600 rounded-lg hover:bg-pink-700 transition">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

