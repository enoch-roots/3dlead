'use client'

import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import ScrollParallaxLayers from '@/components/3d/showcase/ScrollParallaxLayers'

export default function ScrollParallaxScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      
      <ScrollParallaxLayers triggerId="#parallax-section" />
    </Canvas>
  )
}

