'use client'

import { useRef, useState } from 'react'
import { useFrame, ThreeEvent } from '@react-three/fiber'
import { Text, RoundedBox } from '@react-three/drei'
import { Group, Vector3 } from 'three'
import gsap from 'gsap'

interface InteractiveProductProps {
  position?: [number, number, number]
  color?: string
  label?: string
  onProductClick?: () => void
}

/**
 * InteractiveProduct - Click to see product details
 * Features smooth animations and hover effects
 */
export default function InteractiveProduct({
  position = [0, 0, 0],
  color = '#4F46E5',
  label = 'Product',
  onProductClick,
}: InteractiveProductProps) {
  const groupRef = useRef<Group>(null)
  const [hovered, setHovered] = useState(false)
  const [selected, setSelected] = useState(false)

  useFrame(() => {
    if (groupRef.current) {
      // Smooth hover scale
      const targetScale = hovered ? 1.1 : 1
      groupRef.current.scale.lerp(
        new Vector3(targetScale, targetScale, targetScale),
        0.1
      )
    }
  })

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    setSelected(!selected)

    if (groupRef.current) {
      // Bounce animation
      gsap.to(groupRef.current.scale, {
        x: 1.3,
        y: 1.3,
        z: 1.3,
        duration: 0.2,
        ease: 'back.out(4)',
        yoyo: true,
        repeat: 1,
      })
    }

    onProductClick?.()
  }

  return (
    <group ref={groupRef} position={position}>
      {/* Product Box */}
      <RoundedBox
        args={[1, 1, 1]}
        radius={0.05}
        smoothness={4}
        castShadow
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={selected ? '#ff6600' : color}
          roughness={0.3}
          metalness={0.7}
          emissive={hovered ? color : '#000000'}
          emissiveIntensity={hovered ? 0.2 : 0}
        />
      </RoundedBox>

      {/* Label */}
      <Text
        position={[0, -0.8, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>

      {/* Selection Indicator */}
      {selected && (
        <mesh position={[0, 1.2, 0]} rotation-x={Math.PI}>
          <coneGeometry args={[0.1, 0.2, 3]} />
          <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
        </mesh>
      )}
    </group>
  )
}

