'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import ComparisonShowcase from '@/components/3d/showcase/ComparisonShowcase'

export default function ComparisonScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={50} />
      <OrbitControls enableZoom enablePan={false} maxPolarAngle={Math.PI / 2} />
      
      <ComparisonShowcase
        products={[
          { name: 'Standard', color: '#0066ff', position: [-2.5, 0, 0] },
          { name: 'Premium', color: '#ff6600', position: [2.5, 0, 0] },
        ]}
        onProductSelect={(name) => console.log('Selected:', name)}
      />
    </Canvas>
  )
}

