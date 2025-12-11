'use client'

import { useRef, useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { Group, PointLight } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollMorphProductProps {
  triggerId: string
}

/**
 * ScrollMorphProduct - Product with enhanced visual effects as you scroll
 * Dramatic lighting, scale, and rotation changes
 * 
 * Perfect for showing product evolution or feature progression
 */
export default function ScrollMorphProduct({
  triggerId,
}: ScrollMorphProductProps) {
  const groupRef = useRef<Group>(null)
  const modelRef = useRef<Group>(null)
  const progressRef = useRef(0)
  const light1Ref = useRef<PointLight>(null)
  const light2Ref = useRef<PointLight>(null)
  const light3Ref = useRef<PointLight>(null)
  const { scene } = useGLTF('/models/puck-web2.glb')
  const { camera } = useThree()

  // Create particles
  const particles = useMemo(() => {
    const positions = []
    for (let i = 0; i < 50; i++) {
      positions.push({
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 8,
        z: (Math.random() - 0.5) * 8,
      })
    }
    return positions
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || !groupRef.current) return

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        progressRef.current = self.progress
        
        // Enhanced lighting based on scroll
        if (light1Ref.current) {
          light1Ref.current.intensity = 1 + self.progress * 3
        }
        if (light2Ref.current) {
          light2Ref.current.intensity = 0.5 + self.progress * 2
        }
        if (light3Ref.current) {
          light3Ref.current.intensity = 0.5 + self.progress * 2
        }

        // Camera zoom effect
        camera.position.z = 5 - self.progress * 1.5
        
        if (modelRef.current) {
          // Enhanced emissive intensity
          modelRef.current.traverse((child: THREE.Object3D & { isMesh?: boolean; material?: THREE.MeshStandardMaterial }) => {
            if (child.isMesh && child.material) {
              child.material.emissiveIntensity = 0.1 + self.progress * 0.8
              child.material.metalness = 0.3 + self.progress * 0.6
              child.material.roughness = 0.7 - self.progress * 0.5
            }
          })
        }
      },
    })

    return () => {
      scrollTrigger.kill()
      camera.position.z = 5
    }
  }, [triggerId, camera])

  useFrame((state) => {
    const time = state.clock.elapsedTime

    if (groupRef.current) {
      // Enhanced rotation - speeds up with scroll
      const rotationSpeed = 0.3 + progressRef.current * 0.7
      groupRef.current.rotation.y = time * rotationSpeed
      groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.1
      
      // Dynamic scale - more dramatic
      const baseScale = 1 + progressRef.current * 0.5
      const pulse = Math.sin(time * 2) * 0.1 * progressRef.current
      const scale = baseScale + pulse
      groupRef.current.scale.set(scale, scale, scale)
      
      // Floating effect
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.3
    }

    // Animate lights
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.5) * 5
      light1Ref.current.position.z = Math.sin(time * 0.5) * 5
    }
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.7 + Math.PI) * 4
      light2Ref.current.position.z = Math.sin(time * 0.7 + Math.PI) * 4
    }
  })

  return (
    <>
      <Environment preset="city" />

      {/* Main Product */}
      <group ref={groupRef}>
        <group ref={modelRef}>
          <primitive 
            object={scene.clone()} 
            scale={2}
            castShadow
            receiveShadow
          />
        </group>
      </group>

      {/* Animated Particles */}
      {particles.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.5 + progressRef.current * 1.5}
            transparent
            opacity={0.3 + progressRef.current * 0.7}
          />
        </mesh>
      ))}

      {/* Enhanced Shadows */}
      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.5 + progressRef.current * 0.3}
        scale={12}
        blur={2.5}
        far={4}
      />

      {/* Dynamic Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      
      {/* Orbiting Colored Lights */}
      <pointLight ref={light1Ref} position={[5, 3, 0]} intensity={1} color="#4F46E5" />
      <pointLight ref={light2Ref} position={[-5, 3, 0]} intensity={0.5} color="#8B5CF6" />
      <pointLight ref={light3Ref} position={[0, 5, 5]} intensity={0.5} color="#A78BFA" />
      
      {/* Spotlight for drama */}
      <spotLight
        position={[0, 8, 0]}
        angle={0.5}
        penumbra={1}
        intensity={1 + progressRef.current * 2}
        castShadow
      />
    </>
  )
}

