'use client'

import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import ProductShowcase from '@/components/3d/showcase/ProductShowcase'
import InteractiveProduct from '@/components/3d/showcase/InteractiveProduct'

export default function ShowcaseScene() {
  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      <OrbitControls enableZoom enablePan enableRotate />
      
      <ProductShowcase autoRotate floatIntensity={0.3}>
        {/* Main Featured Product */}
        <mesh castShadow position={[0, 0.5, 0]}>
          <torusKnotGeometry args={[1, 0.3, 128, 16]} />
          <meshStandardMaterial
            color="#8B5CF6"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </ProductShowcase>

      {/* Interactive Product Grid */}
      <group position={[0, -2.5, 0]}>
        <InteractiveProduct
          position={[-2.5, 0, 0]}
          color="#0066ff"
          label="Product A"
        />
        <InteractiveProduct
          position={[0, 0, 0]}
          color="#00ff66"
          label="Product B"
        />
        <InteractiveProduct
          position={[2.5, 0, 0]}
          color="#ff6600"
          label="Product C"
        />
      </group>
    </Canvas>
  )
}

