'use client'

import { Canvas } from '@react-three/fiber'
import ScrollRevealComforter from '@/components/3d/showcase/ScrollRevealComforter'

export default function ScrollRevealComforterScene() {
  return (
    <Canvas>
      <ScrollRevealComforter triggerId="#comforter-reveal-section" />
    </Canvas>
  )
}

