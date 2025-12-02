'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ConfettiProps {
  count?: number
  spread?: number
}

/**
 * Confetti - Celebratory falling confetti effect
 * Perfect for success animations
 */
export default function Confetti({ count = 500, spread = 10 }: ConfettiProps) {
  const particlesRef = useRef<THREE.Points>(null)

  // Generate confetti pieces
  const { positions, colors, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)

    const colorPalette = [
      new THREE.Color('#ff0000'),
      new THREE.Color('#00ff00'),
      new THREE.Color('#0000ff'),
      new THREE.Color('#ffff00'),
      new THREE.Color('#ff00ff'),
      new THREE.Color('#00ffff'),
    ]

    for (let i = 0; i < count; i++) {
      // Position
      pos[i * 3] = (Math.random() - 0.5) * spread
      pos[i * 3 + 1] = Math.random() * spread + 5
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread

      // Color
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)]
      col[i * 3] = color.r
      col[i * 3 + 1] = color.g
      col[i * 3 + 2] = color.b

      // Velocity
      vel[i * 3] = (Math.random() - 0.5) * 0.02
      vel[i * 3 + 1] = -Math.random() * 0.05 - 0.02
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02
    }

    return { positions: pos, colors: col, velocities: vel }
  }, [count, spread])

  // Animate confetti falling
  useFrame(() => {
    if (particlesRef.current) {
      const pos = particlesRef.current.geometry.attributes.position
        .array as Float32Array

      for (let i = 0; i < count; i++) {
        const i3 = i * 3

        // Apply velocity
        pos[i3] += velocities[i3]
        pos[i3 + 1] += velocities[i3 + 1]
        pos[i3 + 2] += velocities[i3 + 2]

        // Reset if fallen below
        if (pos[i3 + 1] < -5) {
          pos[i3] = (Math.random() - 0.5) * spread
          pos[i3 + 1] = 10
          pos[i3 + 2] = (Math.random() - 0.5) * spread
        }

        // Add some wobble
        pos[i3] += Math.sin(pos[i3 + 1] * 10) * 0.01
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.9}
        depthWrite={false}
      />
    </points>
  )
}

