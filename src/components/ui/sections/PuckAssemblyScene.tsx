'use client'

import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import ScrollMorphPuckAssembly from '@/components/3d/showcase/ScrollMorphPuckAssembly'

interface PuckAssemblySceneProps {
  triggerId: string
}

export default function PuckAssemblyScene({ triggerId }: PuckAssemblySceneProps) {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        shadows
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        
        <ScrollMorphPuckAssembly triggerId={triggerId} />
      </Canvas>
    </div>
  )
}

