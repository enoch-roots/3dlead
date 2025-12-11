'use client'

import { useRef, useState } from 'react'
import { RigidBody, type RapierRigidBody } from '@react-three/rapier'

interface PhysicsSphereProps {
  position?: [number, number, number]
  radius?: number
  color?: string
  mass?: number
}

/**
 * PhysicsSphere - A sphere with physics enabled
 * Bounces and rolls realistically
 */
export default function PhysicsSphere({
  position = [0, 5, 0],
  radius = 0.5,
  color = '#ff00ff',
  mass = 1,
}: PhysicsSphereProps) {
  const rigidBodyRef = useRef<RapierRigidBody>(null)
  const [hovered, setHovered] = useState(false)

  const handleClick = () => {
    if (rigidBodyRef.current) {
      // Apply random force on click
      const force = {
        x: (Math.random() - 0.5) * 10,
        y: 8,
        z: (Math.random() - 0.5) * 10,
      }
      rigidBodyRef.current.applyImpulse(force, true)
    }
  }

  return (
    <RigidBody
      ref={rigidBodyRef}
      position={position}
      mass={mass}
      colliders="ball"
      restitution={0.8} // Very bouncy
      friction={0.5}
    >
      <mesh
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.2 : 1}
      >
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial
          color={hovered ? '#00ffff' : color}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>
    </RigidBody>
  )
}

