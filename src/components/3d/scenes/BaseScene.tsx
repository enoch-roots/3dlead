'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Suspense } from 'react'
import { Perf } from 'r3f-perf'

interface BaseSceneProps {
  children?: React.ReactNode
  showPerf?: boolean
  cameraPosition?: [number, number, number]
  cameraFov?: number
}

/**
 * BaseScene - Foundation for all 3D scenes
 * Provides camera, controls, and performance monitoring
 */
export default function BaseScene({
  children,
  showPerf = false,
  cameraPosition = [0, 0, 5],
  cameraFov = 75,
}: BaseSceneProps) {
  return (
    <Canvas
      shadows
      gl={{
        antialias: true,
        alpha: true,
      }}
      dpr={[1, 2]} // Device pixel ratio for retina displays
    >
      {/* Performance Monitor (dev only) */}
      {showPerf && <Perf position="top-left" />}

      {/* Camera Setup */}
      <PerspectiveCamera makeDefault position={cameraPosition} fov={cameraFov} />

      {/* Controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={0}
      />

      {/* Lighting Setup */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />

      {/* Scene Content */}
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  )
}

