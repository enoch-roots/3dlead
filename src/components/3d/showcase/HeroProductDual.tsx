'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Environment, ContactShadows, MeshTransmissionMaterial, Text3D } from '@react-three/drei'
import { Group } from 'three'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

interface HeroProductDualProps {
  leftColor?: string
  rightColor?: string
  separation?: number
}

/**
 * HeroProductDual - Two products showcased together in a hero section
 * Products orbit around each other with interactive scroll animations
 * 
 * Usage:
 * <HeroProductDual leftColor="#0066ff" rightColor="#ff6600" separation={3} />
 */
export default function HeroProductDual({
  leftColor = '#0066ff',
  rightColor = '#ff6600',
  separation = 3,
}: HeroProductDualProps) {
  const groupRef = useRef<Group>(null)
  const leftProductRef = useRef<Group>(null)
  const rightProductRef = useRef<Group>(null)

  // Faster, more dynamic rotation
  useFrame((state) => {
    const time = state.clock.elapsedTime

    if (groupRef.current) {
      // Main group oscillation - faster
      groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.3
    }

    // Individual product rotations - much faster
    if (leftProductRef.current) {
      leftProductRef.current.rotation.x = time * 0.4
      leftProductRef.current.rotation.y = time * 0.6
    }

    if (rightProductRef.current) {
      rightProductRef.current.rotation.x = -time * 0.5
      rightProductRef.current.rotation.y = time * 0.7
    }
  })

  return (
    <>
      <Environment preset="sunset" />
      
      <group ref={groupRef}>
        {/* Left Product */}
        <Float speed={3} rotationIntensity={0} floatIntensity={0.8}>
          <group ref={leftProductRef} position={[-separation / 2, 0, 0]}>
            <mesh castShadow>
              <icosahedronGeometry args={[1.2, 1]} />
              <meshStandardMaterial
                color={leftColor}
                metalness={0.9}
                roughness={0.1}
                emissive={leftColor}
                emissiveIntensity={0.3}
              />
            </mesh>
          </group>
        </Float>

        {/* Right Product */}
        <Float speed={3.5} rotationIntensity={0} floatIntensity={0.8}>
          <group ref={rightProductRef} position={[separation / 2, 0, 0]}>
            <mesh castShadow>
              <octahedronGeometry args={[1.2, 0]} />
              <meshStandardMaterial
                color={rightColor}
                metalness={0.9}
                roughness={0.1}
                emissive={rightColor}
                emissiveIntensity={0.3}
              />
            </mesh>
          </group>
        </Float>

        {/* Connecting Energy Line */}
        <mesh>
          <cylinderGeometry args={[0.02, 0.02, separation, 8]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.5}
            transparent
            opacity={0.6}
          />
          <group rotation-z={Math.PI / 2} />
        </mesh>

        {/* Orbiting Particles - More and Faster */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const angle = (i / 8) * Math.PI * 2
          const radius = separation * 0.65
          return (
            <Float key={i} speed={4 + i * 0.3} floatIntensity={1.2}>
              <mesh
                position={[
                  Math.cos(angle) * radius,
                  Math.sin(angle) * radius * 0.5,
                  Math.sin(angle) * radius,
                ]}
              >
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#ffffff"
                  emissiveIntensity={1.5}
                />
              </mesh>
            </Float>
          )
        })}
      </group>

      {/* Contact Shadows */}
      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.4}
        scale={15}
        blur={2}
        far={4}
      />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[-5, 5, 5]} intensity={1} color={leftColor} />
      <pointLight position={[5, 5, 5]} intensity={1} color={rightColor} />
    </>
  )
}

