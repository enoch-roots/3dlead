'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, ContactShadows, MeshReflectorMaterial, Text, useGLTF } from '@react-three/drei'
import { Group } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollRevealProductProps {
  triggerId: string
  productColor?: string
  exploded?: boolean
}

/**
 * ScrollRevealProduct - Product that reveals and assembles on scroll
 * Creates an "exploded view" effect that comes together
 * 
 * Usage in page:
 * <div id="product-section" className="h-screen" />
 * 
 * In Canvas:
 * <ScrollRevealProduct triggerId="#product-section" productColor="#8B5CF6" exploded />
 */
export default function ScrollRevealProduct({
  triggerId,
  productColor = '#8B5CF6',
  exploded = false,
}: ScrollRevealProductProps) {
  const groupRef = useRef<Group>(null)
  const partsRef = useRef<Group>(null)
  const progressRef = useRef(0)
  const { scene } = useGLTF('/models/puck-web2.glb')

  useEffect(() => {
    if (typeof window === 'undefined' || !partsRef.current) return

    const parts = partsRef.current.children

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: 'top center',
      end: 'bottom center',
      scrub: 1,
      onUpdate: (self) => {
        progressRef.current = self.progress
        
        // Animate parts coming together
        parts.forEach((part, i) => {
          const explodeDistance = exploded ? 2 : 0
          const targetPosition = explodeDistance * (1 - self.progress)
          
          if (part.position) {
            // Move parts from exploded to assembled
            const angle = (i / parts.length) * Math.PI * 2
            part.position.x = Math.cos(angle) * targetPosition
            part.position.y = Math.sin(angle) * targetPosition * 0.5
            part.position.z = Math.sin(angle) * targetPosition
          }
        })
      },
    })

    return () => {
      scrollTrigger.kill()
    }
  }, [triggerId, exploded])

  useFrame((state) => {
    if (groupRef.current) {
      // Rotate the entire assembly
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <>
      <Environment preset="city" />

      <group ref={groupRef}>
        <group ref={partsRef}>
          {/* Main Product Model */}
          <primitive 
            object={scene.clone()} 
            scale={2}
            castShadow
          />
        </group>
      </group>

      {/* Reflective Floor */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={2048}
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#202020"
          metalness={0.5}
        />
      </mesh>

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[0, 5, 0]} intensity={2} color="#ffffff" />
    </>
  )
}

