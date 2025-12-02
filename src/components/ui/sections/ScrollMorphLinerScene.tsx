'use client'

import { Canvas } from '@react-three/fiber'
import ScrollMorphLiner from '@/components/3d/showcase/ScrollMorphLiner'

export default function ScrollMorphLinerScene() {
  return (
    <Canvas>
      <ScrollMorphLiner triggerId="#liner-morph-section" />
    </Canvas>
  )
}

