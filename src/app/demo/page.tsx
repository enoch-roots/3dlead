import Link from 'next/link'

/**
 * Demo hub page showcasing all 3D capabilities
 * Navigate to specialized demos for each feature
 */
export default function DemoPage() {
  const demos: Array<{
    title: string
    description: string
    href: string
    color: string
    phase: string | number
    category: string
    featured?: boolean
  }> = [
    {
      title: 'Puck Assembly Morph',
      description: 'Scroll to seal the Puck. Entire unit vibrates when fully closed.',
      href: '/demo/puck-morph',
      color: 'from-blue-500 to-pink-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Puck Progress Build',
      description: '4-stage assembly with side panel tracking and subtle vibration.',
      href: '/demo/puck-progress',
      color: 'from-cyan-500 to-violet-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Puck Parallax Layers',
      description: 'Three assembly states at different depths with parallax.',
      href: '/demo/puck-parallax',
      color: 'from-indigo-500 to-fuchsia-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Blanket Morph',
      description: 'Dynamic transformations: wave, rise, and float effects.',
      href: '/demo/blanket-morph',
      color: 'from-purple-500 to-blue-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Blanket Reveal',
      description: 'Dramatic materialization with fade-in and particle effects.',
      href: '/demo/blanket-reveal',
      color: 'from-cyan-500 to-pink-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Liner Morph',
      description: 'Dynamic transformations: wave, rise, and float effects.',
      href: '/demo/liner-morph',
      color: 'from-emerald-500 to-cyan-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Liner Reveal',
      description: 'Dramatic materialization with emerald particles and lighting.',
      href: '/demo/liner-reveal',
      color: 'from-teal-500 to-green-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Comforter Morph',
      description: 'Dynamic transformations: wave, rise, and float effects.',
      href: '/demo/comforter-morph',
      color: 'from-orange-500 to-yellow-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Comforter Reveal',
      description: 'Dramatic materialization with warm sunset lighting.',
      href: '/demo/comforter-reveal',
      color: 'from-amber-500 to-red-500',
      phase: '2+',
      category: 'Product Showcase',
      featured: true,
    },
    {
      title: 'Blanket Stack Progress',
      description: 'Layer-by-layer assembly: Liner → Comforter → Cover',
      href: '/demo/blanket-stack-progress',
      color: 'from-teal-500 via-orange-500 to-purple-500',
      phase: '2+',
      category: 'Blanket Stack',
      featured: true,
    },
    {
      title: 'Combo Stack Progress',
      description: '6-step build: Puck Assembly → Blanket Stack',
      href: '/demo/combo-stack-progress',
      color: 'from-pink-500 via-purple-500 to-teal-500',
      phase: '2+',
      category: 'Combo Stack',
      featured: true,
    },
    {
      title: 'Hero Dual Products',
      description: 'Two products showcased together with interactive connection.',
      href: '/demo/hero-dual',
      color: 'from-blue-500 to-orange-500',
      phase: '2+',
      category: 'Product Showcase',
    },
    {
      title: 'Scroll Reveal',
      description: 'Product assembles from exploded view as you scroll.',
      href: '/demo/scroll-reveal',
      color: 'from-purple-500 to-indigo-500',
      phase: '2+',
      category: 'Product Showcase',
    },
    {
      title: 'Scroll Morph',
      description: 'Product transforms color, shape, and material on scroll.',
      href: '/demo/scroll-morph',
      color: 'from-blue-500 to-orange-500',
      phase: '2+',
      category: 'Product Showcase',
    },
    {
      title: 'Scroll Zoom',
      description: 'Zoom into product to discover features.',
      href: '/demo/scroll-zoom',
      color: 'from-purple-500 to-blue-500',
      phase: '2+',
      category: 'Product Showcase',
    },
    {
      title: 'Scroll Parallax',
      description: 'Multiple product layers with depth effect.',
      href: '/demo/scroll-parallax',
      color: 'from-indigo-500 to-pink-500',
      phase: '2+',
      category: 'Product Showcase',
    },
    {
      title: 'Scroll Progress',
      description: 'Product builds up stage by stage with progress indicator.',
      href: '/demo/scroll-progress',
      color: 'from-indigo-500 to-violet-500',
      phase: '2+',
      category: 'Product Showcase',
    },
    {
      title: 'Comparison View',
      description: 'Side-by-side product comparison with selection.',
      href: '/demo/comparison',
      color: 'from-blue-500 to-indigo-500',
      phase: '2+',
      category: 'Product Showcase',
    },
    {
      title: 'Product Showcase',
      description: 'Interactive product displays with studio lighting.',
      href: '/demo/showcase',
      color: 'from-orange-500 to-red-500',
      phase: 2,
      category: 'Product Showcase',
    },
    {
      title: 'Physics Simulation',
      description: 'Realistic physics with Rapier. Click objects to apply forces.',
      href: '/demo/physics',
      color: 'from-blue-500 to-cyan-500',
      phase: 2,
      category: 'Interactive',
    },
    {
      title: 'Cinematic Animations',
      description: 'Timeline-based camera movements and storytelling.',
      href: '/demo/cinematic',
      color: 'from-indigo-500 to-purple-500',
      phase: 2,
      category: 'Animation',
    },
    {
      title: 'Shaders & Post-Processing',
      description: 'Custom GLSL shaders and cinematic effects.',
      href: '/demo/shaders',
      color: 'from-purple-500 to-pink-500',
      phase: 2,
      category: 'Visual Effects',
    },
    {
      title: 'Particle Systems',
      description: 'Thousands of particles with stunning visual effects.',
      href: '/demo/particles',
      color: 'from-green-500 to-emerald-500',
      phase: 2,
      category: 'Visual Effects',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header Section */}
      <div className="relative z-20 pt-20 pb-12 text-center">
        <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl">
          3D Lead Capture
        </h1>
        <p className="text-2xl text-white/90 mb-8 drop-shadow-lg">
          Interactive 3D experiences powered by React Three Fiber
        </p>
        <p className="text-lg text-white/70 max-w-3xl mx-auto px-4">
          Explore our collection of production-ready 3D showcases, animations, and interactive components designed specifically for lead capture and product presentation.
        </p>
      </div>

      {/* Demo Grid */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Phase 2 Features
            </h2>
            <p className="text-xl text-gray-300">
              Advanced 3D capabilities for immersive web experiences
            </p>
          </div>

          {/* Featured Demos */}
          <div className="mb-20">
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full text-sm font-bold mb-4">
                🌟 FEATURED PUCK ASSEMBLIES
              </span>
              <h3 className="text-4xl font-bold text-white">Multi-Part Product Showcases</h3>
              <p className="text-gray-400 mt-2">Featuring your actual Puck base, cap, and speaker</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {demos.filter(d => d.featured).map((demo) => (
                <Link
                  key={demo.href}
                  href={demo.href}
                  className="group relative overflow-hidden rounded-xl bg-gray-800 p-6 transition-all hover:scale-105 hover:shadow-2xl border-2 border-purple-500/50"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${demo.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-2xl font-bold text-white">
                        {demo.title}
                      </h4>
                      <span className="px-2 py-1 bg-purple-600 text-white text-xs font-semibold rounded-full shrink-0">
                        NEW
                      </span>
                    </div>
                    <p className="text-gray-300 mb-4">
                      {demo.description}
                    </p>
                    <div className="flex items-center text-purple-400 group-hover:text-purple-300">
                      <span className="text-sm font-semibold">Launch Demo</span>
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

      {/* Category Sections */}
          {['Combo Stack', 'Blanket Stack', 'Product Showcase', 'Animation', 'Interactive', 'Visual Effects'].map((category) => {
            const categoryDemos = demos.filter(d => d.category === category && !d.featured)
            if (categoryDemos.length === 0) return null
            
            return (
              <div key={category} className="mb-16">
                <h3 className="text-3xl font-bold text-indigo-400 mb-6">{category}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryDemos.map((demo) => (
                    <Link
                      key={demo.href}
                      href={demo.href}
                      className="group relative overflow-hidden rounded-xl bg-gray-800 p-6 transition-all hover:scale-105 hover:shadow-2xl"
                    >
                      {/* Gradient Background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${demo.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                      
                      {/* Content */}
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300">
                            {demo.title}
                          </h4>
                          <span className="px-2 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-full shrink-0">
                            Phase {demo.phase}
                          </span>
                        </div>
                        <p className="text-gray-300 mb-4">
                          {demo.description}
                        </p>
                        <div className="flex items-center text-indigo-400 group-hover:text-indigo-300">
                          <span className="text-sm font-semibold">Launch Demo</span>
                          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}

          {/* Features Grid */}
          <div className="mt-20 grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-3 text-white">Performance Optimized</h3>
              <p className="text-gray-300">
                60 FPS with thousands of objects. Optimized for all devices.
              </p>
            </div>
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-3 text-white">Production Ready</h3>
              <p className="text-gray-300">
                TypeScript strict mode, no any types, fully documented code.
              </p>
            </div>
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-3 text-white">Industry Standard</h3>
              <p className="text-gray-300">
                Built with pmndrs ecosystem: R3F, Drei, Rapier, GSAP.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

