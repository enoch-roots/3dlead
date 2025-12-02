'use client'

import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import ScrollProgressProduct from '@/components/3d/showcase/ScrollProgressProduct'

export default function ScrollProgressScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      
      <ScrollProgressProduct
        triggerId="#progress-section"
        stages={['Foundation', 'Core Features', 'Premium Add-ons', 'Complete']}
      />
    </Canvas>
  )
}

