'use client'

import { Canvas } from '@react-three/fiber'
import ScrollMorphComforter from '@/components/3d/showcase/ScrollMorphComforter'

export default function ScrollMorphComforterScene() {
  return (
    <Canvas>
      <ScrollMorphComforter triggerId="#comforter-morph-section" />
    </Canvas>
  )
}

