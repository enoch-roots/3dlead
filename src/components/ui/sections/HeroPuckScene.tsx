'use client'

import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import HeroPuckMorph from '@/components/3d/showcase/HeroPuckMorph'

interface HeroPuckSceneProps {
  triggerId: string
  fadeOutTriggerId?: string
}

export default function HeroPuckScene({ triggerId, fadeOutTriggerId }: HeroPuckSceneProps) {
  return (
    <div 
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    >
      <Canvas
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        
        <HeroPuckMorph triggerId={triggerId} fadeOutTriggerId={fadeOutTriggerId} />
      </Canvas>
    </div>
  )
}

