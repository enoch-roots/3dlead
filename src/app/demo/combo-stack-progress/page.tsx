'use client'

import dynamic from 'next/dynamic'

const ScrollProgressComboStackScene = dynamic(
  () => import('@/components/ui/sections/ScrollProgressComboStackScene'),
  { ssr: false }
)

export default function ComboStackProgressDemo() {
  return (
    <div className="bg-gradient-to-b from-slate-900 via-indigo-900 to-purple-900 text-white">
      {/* Hero Intro Section */}
      <section className="h-screen flex flex-col relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-40 left-1/3 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="flex-1 flex flex-col justify-center items-center px-6 pt-8 relative z-10">
          {/* Main Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-center mb-4 tracking-tight">
            <span className="block bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
              Sound Blanket
            </span>
            <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
              Construction
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-400 text-center max-w-2xl mb-6 leading-relaxed">
            Watch our innovative sound blanket come together piece by piece. 
            Experience every layer of engineering that creates the perfect acoustic solution.
          </p>

          {/* Phase Cards */}
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl w-full mb-6">
            {/* Phase 1: Puck */}
            <div className="group relative bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-6 hover:border-pink-500/40 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg shadow-pink-500/25">
                    🔊
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Phase 1: Puck Assembly</h3>
                    <p className="text-sm text-pink-300">Steps 1-3</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  The vibration motor is precision-assembled into its housing, creating the heart of the sound system.
                </p>
                <div className="flex gap-2">
                  {['Base', 'Speaker', 'Seal'].map((step, i) => (
                    <span key={i} className="px-2.5 py-1 bg-pink-500/20 text-pink-300 rounded-md text-xs font-medium">
                      {step}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Phase 2: Blanket */}
            <div className="group relative bg-gradient-to-br from-teal-500/10 to-cyan-500/10 backdrop-blur-sm border border-teal-500/20 rounded-2xl p-6 hover:border-teal-500/40 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-2xl shadow-lg shadow-teal-500/25">
                    🛏️
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Phase 2: Blanket Stack</h3>
                    <p className="text-sm text-teal-300">Steps 4-6</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  Premium layers are stacked to create the ultimate comfort and acoustic experience.
                </p>
                <div className="flex gap-2">
                  {['Liner', 'Comforter', 'Cover'].map((step, i) => (
                    <span key={i} className="px-2.5 py-1 bg-teal-500/20 text-teal-300 rounded-md text-xs font-medium">
                      {step}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 max-w-2xl w-full mb-6">
            <h4 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              How to Use This Visualizer
            </h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-400 font-bold text-xs">1</span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Scroll Down</p>
                  <p className="text-gray-500 text-xs">Use your mouse wheel or trackpad</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-400 font-bold text-xs">2</span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Watch the Build</p>
                  <p className="text-gray-500 text-xs">Each scroll step reveals a new layer</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-400 font-bold text-xs">3</span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Track Progress</p>
                  <p className="text-gray-500 text-xs">Side panel shows your current step</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 3D badge */}
          <div className="mb-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-400">
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-teal-500"></span>
              </span>
              Interactive 3D Experience
            </span>
          </div>
        </div>

        {/* Scroll Arrow - attractive with blinking effect */}
        <div className="pb-6 flex flex-col items-center">
          <p className="text-gray-500 text-sm mb-3 uppercase tracking-widest">Begin Experience</p>
          <div className="relative">
            {/* Pulsing rings */}
            <div className="absolute inset-0 -m-6 rounded-full border border-purple-500/20 animate-ping" style={{ animationDuration: '2s' }} />
            <div className="absolute inset-0 -m-3 rounded-full border border-purple-500/30 animate-pulse" />
            
            {/* Arrow with glow */}
            <div className="relative animate-bounce">
              <svg className="w-12 h-12 text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
          <p className="text-gray-600 text-xs mt-4">Scroll to start the 3D visualization</p>
        </div>
      </section>

      {/* Combo Assembly Section - ends at 100% with forest view */}
      <section id="combo-stack-section" className="h-[400vh] relative">
        <div className="sticky top-0 h-screen">
          <ScrollProgressComboStackScene />
        </div>
      </section>
    </div>
  )
}

