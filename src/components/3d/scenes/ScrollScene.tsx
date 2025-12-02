'use client'

import { Canvas } from '@react-three/fiber'
import { ScrollControls, PerspectiveCamera } from '@react-three/drei'
import { Suspense } from 'react'
import { Perf } from 'r3f-perf'

interface ScrollSceneProps {
  children?: React.ReactNode
  showPerf?: boolean
  pages?: number
  damping?: number
}

/**
 * ScrollScene - Scene optimized for scroll-based animations
 * Uses @react-three/drei ScrollControls for smooth scroll interactions
 */
export default function ScrollScene({
  children,
  showPerf = false,
  pages = 3,
  damping = 0.2,
}: ScrollSceneProps) {
  return (
    <Canvas
      shadows
      gl={{
        antialias: true,
        alpha: true,
      }}
      dpr={[1, 2]}
    >
      {/* Performance Monitor (dev only) */}
      {showPerf && <Perf position="top-left" />}

      {/* Camera Setup */}
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />

      {/* Scroll Controls */}
      <ScrollControls pages={pages} damping={damping}>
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
      </ScrollControls>
    </Canvas>
  )
}

