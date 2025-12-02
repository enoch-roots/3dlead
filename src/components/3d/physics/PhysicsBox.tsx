'use client'

import { useRef, useState } from 'react'
import { RigidBody, RigidBodyApi } from '@react-three/rapier'
import { Mesh } from 'three'

interface PhysicsBoxProps {
  position?: [number, number, number]
  size?: [number, number, number]
  color?: string
  mass?: number
}

/**
 * PhysicsBox - A box with physics enabled
 * Can be clicked to apply force
 * 
 * Usage:
 * <PhysicsBox position={[0, 5, 0]} color="orange" mass={1} />
 */
export default function PhysicsBox({
  position = [0, 5, 0],
  size = [1, 1, 1],
  color = '#0066ff',
  mass = 1,
}: PhysicsBoxProps) {
  const rigidBodyRef = useRef<RigidBodyApi>(null)
  const [hovered, setHovered] = useState(false)

  const handleClick = () => {
    if (rigidBodyRef.current) {
      // Apply upward force on click
      rigidBodyRef.current.applyImpulse({ x: 0, y: 5, z: 0 }, true)
    }
  }

  return (
    <RigidBody
      ref={rigidBodyRef}
      position={position}
      mass={mass}
      colliders="cuboid"
      restitution={0.5} // Bounciness
      friction={0.7}
    >
      <mesh
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.1 : 1}
      >
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={hovered ? '#ff6600' : color}
          roughness={0.5}
          metalness={0.5}
        />
      </mesh>
    </RigidBody>
  )
}

