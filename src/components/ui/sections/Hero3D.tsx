'use client'

import dynamic from 'next/dynamic'

// Client-side only import - prevents SSR issues with WebGL
const BaseScene = dynamic(() => import('@/components/3d/scenes/BaseScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="text-gray-600">Loading 3D Scene...</div>
    </div>
  ),
})

const ExampleBox = dynamic(() => import('@/components/3d/models/ExampleBox'), {
  ssr: false,
})

interface Hero3DProps {
  showPerf?: boolean
}

/**
 * Hero3D - Hero section with 3D background
 * This component properly handles SSR by using dynamic imports with ssr: false
 */
export default function Hero3D({ showPerf = false }: Hero3DProps) {
  return (
    <div className="relative w-full h-screen">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <BaseScene showPerf={showPerf}>
          <ExampleBox position={[0, 0, 0]} color="#4F46E5" />
          <ExampleBox position={[-2, 0, 0]} color="#06B6D4" />
          <ExampleBox position={[2, 0, 0]} color="#8B5CF6" />
        </BaseScene>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
        <h1 className="text-6xl font-bold mb-4 drop-shadow-lg">
          3D Lead Capture
        </h1>
        <p className="text-xl mb-8 drop-shadow-lg">
          Interactive 3D experiences powered by React Three Fiber
        </p>
        <button className="px-8 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition">
          Get Started
        </button>
      </div>
    </div>
  )
}

