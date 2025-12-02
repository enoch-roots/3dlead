'use client'

import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import ScrollMorphProduct from '@/components/3d/showcase/ScrollMorphProduct'

export default function ScrollMorphScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
      
      <ScrollMorphProduct
        triggerId="#morph-section"
        startColor="#0066ff"
        endColor="#ff6600"
      />
    </Canvas>
  )
}

