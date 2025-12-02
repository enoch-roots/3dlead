'use client'

import { Canvas } from '@react-three/fiber'
import ScrollRevealBlanket from '@/components/3d/showcase/ScrollRevealBlanket'

export default function ScrollRevealBlanketScene() {
  return (
    <Canvas>
      <ScrollRevealBlanket triggerId="#blanket-reveal-section" />
    </Canvas>
  )
}

