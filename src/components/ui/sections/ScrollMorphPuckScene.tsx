'use client'

import { Canvas } from '@react-three/fiber'
import ScrollMorphPuckAssembly from '@/components/3d/showcase/ScrollMorphPuckAssembly'

export default function ScrollMorphPuckScene() {
  return (
    <Canvas>
      <ScrollMorphPuckAssembly triggerId="#puck-morph-section" />
    </Canvas>
  )
}
