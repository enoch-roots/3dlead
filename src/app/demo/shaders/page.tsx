import dynamic from 'next/dynamic'

const BaseScene = dynamic(() => import('@/components/3d/scenes/BaseScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">Loading Shaders...</div>,
})

const PostProcessing = dynamic(() => import('@/components/3d/effects/PostProcessing'), {
  ssr: false,
})

export default function ShaderDemo() {
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header Section */}
      <div className="relative z-20 pt-12 pb-6 text-center bg-gradient-to-b from-black/50 to-transparent">
        <h1 className="text-5xl font-bold mb-4 text-white">Custom Shaders & Post-Processing</h1>
        <p className="text-xl text-white/90">
          Advanced visual effects using GLSL shaders
        </p>
      </div>

      {/* 3D Scene */}
      <div className="h-[calc(100vh-300px)]">
        <BaseScene showPerf={false}>
          {/* Holographic Sphere */}
          <mesh position={[-2.5, 0, 0]} castShadow>
            <sphereGeometry args={[1, 64, 64]} />
            <meshStandardMaterial
              color="#00ffff"
              emissive="#00ffff"
              emissiveIntensity={0.5}
              metalness={1}
              roughness={0}
            />
          </mesh>

          {/* Wave Plane */}
          <mesh rotation-x={-Math.PI * 0.5} position={[0, -1, 0]} castShadow receiveShadow>
            <planeGeometry args={[8, 8, 64, 64]} />
            <meshStandardMaterial
              color="#4F46E5"
              metalness={0.8}
              roughness={0.2}
              wireframe={false}
            />
          </mesh>

          {/* Glowing Box */}
          <mesh position={[2.5, 0, 0]} castShadow>
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial
              color="#ff00ff"
              emissive="#ff00ff"
              emissiveIntensity={0.3}
              metalness={0.5}
              roughness={0.5}
            />
          </mesh>

          {/* Post-Processing Effects */}
          <PostProcessing preset="cinematic" />
        </BaseScene>
      </div>

      {/* Info Section */}
      <div className="relative z-20 bg-black/70 text-white p-6 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">✨</div>
              <strong className="block mb-1">Bloom Effect</strong>
              <p className="text-gray-300 text-sm">Glow around bright objects</p>
            </div>
            <div>
              <div className="text-3xl mb-2">📷</div>
              <strong className="block mb-1">Depth of Field</strong>
              <p className="text-gray-300 text-sm">Cinematic bokeh blur</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🌈</div>
              <strong className="block mb-1">Chromatic Aberration</strong>
              <p className="text-gray-300 text-sm">Color fringing effect</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

