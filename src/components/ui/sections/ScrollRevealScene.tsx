'use client'

import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import ScrollRevealProduct from '@/components/3d/showcase/ScrollRevealProduct'

export default function ScrollRevealScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      
      <ScrollRevealProduct
        triggerId="#product-reveal"
        productColor="#8B5CF6"
        exploded
      />
    </Canvas>
  )
}

