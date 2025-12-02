import dynamic from 'next/dynamic'

const BaseScene = dynamic(() => import('@/components/3d/scenes/BaseScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">Loading Particles...</div>,
})

const ParticleSystem = dynamic(() => import('@/components/3d/particles/ParticleSystem'), {
  ssr: false,
})

const Confetti = dynamic(() => import('@/components/3d/particles/Confetti'), {
  ssr: false,
})

export default function ParticlesDemo() {
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header Section */}
      <div className="relative z-20 pt-12 pb-6 text-center bg-gradient-to-b from-black/50 to-transparent">
        <h1 className="text-5xl font-bold mb-4 text-white">Particle Systems & VFX</h1>
        <p className="text-xl text-white/90">
          Thousands of animated particles creating stunning effects
        </p>
      </div>

      {/* 3D Scene */}
      <div className="h-[calc(100vh-300px)]">
        <BaseScene showPerf={false} cameraPosition={[0, 0, 10]}>
          {/* Ambient Particles */}
          <ParticleSystem count={2000} size={0.03} color="#ffffff" speed={0.3} spread={15} />
          
          {/* Colored Particle Cloud */}
          <ParticleSystem count={500} size={0.08} color="#00ffff" speed={0.5} spread={5} />
          
          {/* Confetti */}
          <Confetti count={300} spread={8} />

          {/* Center Sphere for Reference */}
          <mesh>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshStandardMaterial
              color="#ff6600"
              emissive="#ff6600"
              emissiveIntensity={0.5}
              metalness={1}
              roughness={0}
            />
          </mesh>
        </BaseScene>
      </div>

      {/* Info Section */}
      <div className="relative z-20 bg-black/70 text-white p-6 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">✨</div>
              <strong className="block mb-1">Ambient Particles</strong>
              <p className="text-gray-300 text-sm">2000+ floating particles</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🎊</div>
              <strong className="block mb-1">Confetti System</strong>
              <p className="text-gray-300 text-sm">Physics-based falling confetti</p>
            </div>
            <div>
              <div className="text-3xl mb-2">⚡</div>
              <strong className="block mb-1">Performance Optimized</strong>
              <p className="text-gray-300 text-sm">60 FPS with thousands of particles</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

