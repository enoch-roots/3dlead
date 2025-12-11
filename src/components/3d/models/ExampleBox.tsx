'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mesh } from 'three'

interface ExampleBoxProps {
  position?: [number, number, number]
  color?: string
}

/**
 * ExampleBox - Animated 3D box component
 * Demonstrates basic R3F patterns: refs, state, and useFrame
 */
export default function ExampleBox({
  position = [0, 0, 0],
  color = '#0066ff',
}: ExampleBoxProps) {
  const meshRef = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  // Animation loop - runs every frame
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Rotate the box
      meshRef.current.rotation.x += delta * 0.5
      meshRef.current.rotation.y += delta * 0.3

      // Hover scale effect
      const targetScale = hovered ? 1.2 : clicked ? 0.9 : 1
      meshRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale } as THREE.Vector3, 0.1)
    }
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={() => setClicked(!clicked)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={clicked ? '#ff6600' : color}
        roughness={0.5}
        metalness={0.5}
      />
    </mesh>
  )
}

