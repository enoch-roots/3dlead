'use client'

import { Canvas } from '@react-three/fiber'
import ScrollRevealLiner from '@/components/3d/showcase/ScrollRevealLiner'

export default function ScrollRevealLinerScene() {
  return (
    <Canvas>
      <ScrollRevealLiner triggerId="#liner-reveal-section" />
    </Canvas>
  )
}

