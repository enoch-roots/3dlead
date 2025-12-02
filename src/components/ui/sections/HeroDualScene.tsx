'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import HeroProductDual from '@/components/3d/showcase/HeroProductDual'

export default function HeroDualScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={60} />
      <OrbitControls enableZoom enablePan={false} enableRotate autoRotate autoRotateSpeed={0.5} />
      
      <HeroProductDual leftColor="#0066ff" rightColor="#ff6600" separation={3.5} />
    </Canvas>
  )
}

