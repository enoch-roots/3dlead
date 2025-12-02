'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleSystemProps {
  count?: number
  size?: number
  color?: string
  speed?: number
  spread?: number
}

/**
 * ParticleSystem - Animated particle effects
 * Creates floating particles with custom behavior
 * 
 * Usage:
 * <ParticleSystem count={1000} color="#ffffff" speed={0.5} />
 */
export default function ParticleSystem({
  count = 1000,
  size = 0.05,
  color = '#ffffff',
  speed = 0.5,
  spread = 10,
}: ParticleSystemProps) {
  const particlesRef = useRef<THREE.Points>(null)

  // Generate particle positions
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread
    }
    return pos
  }, [count, spread])

  // Animate particles
  useFrame((state) => {
    if (particlesRef.current) {
      const time = state.clock.elapsedTime * speed

      // Rotate the entire particle system
      particlesRef.current.rotation.y = time * 0.05

      // Animate individual particles
      const positions = particlesRef.current.geometry.attributes.position
        .array as Float32Array

      for (let i = 0; i < count; i++) {
        const i3 = i * 3

        // Wave motion
        positions[i3 + 1] += Math.sin(time + positions[i3]) * 0.001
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
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
      />
    </points>
  )
}

