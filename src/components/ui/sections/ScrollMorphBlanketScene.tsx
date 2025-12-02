'use client'

import { Canvas } from '@react-three/fiber'
import ScrollMorphBlanket from '@/components/3d/showcase/ScrollMorphBlanket'

export default function ScrollMorphBlanketScene() {
  return (
    <Canvas>
      <ScrollMorphBlanket triggerId="#blanket-morph-section" />
    </Canvas>
  )
}

