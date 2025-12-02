'use client'

import { Canvas } from '@react-three/fiber'
import ScrollZoomProduct from '@/components/3d/showcase/ScrollZoomProduct'

export default function ScrollZoomScene() {
  return (
    <Canvas>
      <ScrollZoomProduct triggerId="#zoom-section" />
    </Canvas>
  )
}

