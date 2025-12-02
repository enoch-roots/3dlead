'use client'

import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import ScrollParallaxPuckAssembly from '@/components/3d/showcase/ScrollParallaxPuckAssembly'

export default function ScrollParallaxPuckScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={50} />
      <ScrollParallaxPuckAssembly triggerId="#puck-parallax-section" />
    </Canvas>
  )
}

