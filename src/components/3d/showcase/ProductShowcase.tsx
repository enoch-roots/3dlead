'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Environment, ContactShadows } from '@react-three/drei'
import { Group } from 'three'

interface ProductShowcaseProps {
  children?: React.ReactNode
  autoRotate?: boolean
  floatIntensity?: number
}

/**
 * ProductShowcase - Professional product display component
 * Features auto-rotation, floating animation, and studio lighting
 * 
 * Usage:
 * <ProductShowcase autoRotate>
 *   <mesh>
 *     <boxGeometry />
 *     <meshStandardMaterial />
 *   </mesh>
 * </ProductShowcase>
 */
export default function ProductShowcase({
  children,
  autoRotate = true,
  floatIntensity = 0.5,
}: ProductShowcaseProps) {
  const groupRef = useRef<Group>(null)
  const [isDragging, setIsDragging] = useState(false)

  useFrame((state, delta) => {
    if (groupRef.current && autoRotate && !isDragging) {
      groupRef.current.rotation.y += delta * 0.3
    }
  })

  return (
    <>
      {/* Studio Environment */}
      <Environment preset="studio" />

      {/* Main Product */}
      <Float speed={2} rotationIntensity={0} floatIntensity={floatIntensity}>
        <group
          ref={groupRef}
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
        >
          {children}
        </group>
      </Float>

      {/* Contact Shadow */}
      <ContactShadows
        position={[0, -1.4, 0]}
        opacity={0.4}
        scale={10}
        blur={2.5}
        far={4}
      />

      {/* Key Light */}
      <spotLight
        position={[5, 5, 5]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Fill Light */}
      <spotLight position={[-5, 5, -5]} angle={0.3} penumbra={1} intensity={1} />

      {/* Rim Light */}
      <spotLight position={[0, 5, -10]} angle={0.3} penumbra={1} intensity={0.5} />
    </>
  )
}

