'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, useGLTF, Text } from '@react-three/drei'
import * as THREE from 'three'
import { Group, PointLight } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollRevealBlanketProps {
  triggerId: string
}

/**
 * ScrollRevealBlanket - Dramatic reveal and assembly
 * Hidden → Fading in → Materializing → Full showcase
 */
export default function ScrollRevealBlanket({ triggerId }: ScrollRevealBlanketProps) {
  const groupRef = useRef<Group>(null)
  const blanketRef = useRef<Group>(null)
  const progressRef = useRef(0)
  const light1Ref = useRef<PointLight>(null)
  const light2Ref = useRef<PointLight>(null)
  
  const { camera } = useThree()
  const blanketModel = useGLTF('/models/blanket-web.glb')

  useEffect(() => {
    if (typeof window === 'undefined') return

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress
        progressRef.current = progress
        
        // Camera pull back
        camera.position.z = 6 + progress * 6
        camera.position.y = -1 + progress * 4

        // Lighting
        if (light1Ref.current) {
          light1Ref.current.intensity = progress * 6
        }
        if (light2Ref.current) {
          light2Ref.current.intensity = progress * 5
        }

        // Material reveal
        if (blanketRef.current) {
          blanketRef.current.traverse((child: THREE.Object3D & { isMesh?: boolean; material?: THREE.MeshStandardMaterial }) => {
            if (child.isMesh && child.material) {
              // Fade in opacity
              child.material.transparent = true
              child.material.opacity = progress
              
              // Emissive glow increases
              child.material.emissiveIntensity = progress * 0.5
              
              // Material becomes more reflective
              if (child.material.metalness !== undefined) {
                child.material.metalness = progress * 0.4
              }
            }
          })
        }
      },
    })

    return () => {
      scrollTrigger.kill()
      camera.position.z = 6
      camera.position.y = -1
    }
  }, [triggerId, camera])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const progress = progressRef.current

    // Main rotation
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.4
    }

    if (blanketRef.current) {
      // Reveal stages
      const appear = Math.min(progress * 2, 1) // 0-50%: appear
      const settle = Math.max((progress - 0.5) * 2, 0) // 50-100%: settle

      // Start high and lower down
      blanketRef.current.position.y = (1 - appear) * 5 + Math.sin(time * 2) * settle * 0.3
      
      // Start far and come closer (z-axis)
      blanketRef.current.position.z = (1 - appear) * 3

      // Rotation during reveal
      blanketRef.current.rotation.x = (1 - appear) * Math.PI + Math.sin(time * 1.5) * settle * 0.15
      blanketRef.current.rotation.z = Math.cos(time * 1.2) * settle * 0.08

      // Scale grows
      const scale = 0.5 + appear * 1.5 + Math.sin(time * 2) * settle * 0.05
      blanketRef.current.scale.set(scale, scale, scale)

      // Gentle float when settled
      if (settle > 0) {
        blanketRef.current.position.x = Math.sin(time * 0.7) * 0.2
      }
    }

    // Animate lights
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.5) * 7
      light1Ref.current.position.z = Math.sin(time * 0.5) * 7
    }
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.7 + Math.PI) * 6
      light2Ref.current.position.z = Math.sin(time * 0.7 + Math.PI) * 6
    }
  })

  const revealPercent = Math.round(progressRef.current * 100)
  const isFullyRevealed = revealPercent > 95

  return (
    <>
      <Environment preset="city" />

      <group ref={groupRef}>
        <Float speed={2} floatIntensity={0.4} enabled={progressRef.current > 0.5}>
          <group ref={blanketRef}>
            <primitive object={blanketModel.scene.clone()} scale={2} castShadow receiveShadow />
          </group>
        </Float>

        {/* Reveal status text */}
        {!isFullyRevealed && (
          <Text
            position={[0, -3, 0]}
            fontSize={0.5}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            Revealing: {revealPercent}%
          </Text>
        )}
        
        {isFullyRevealed && (
          <Text
            position={[0, -3, 0]}
            fontSize={0.6}
            color="#00ff88"
            anchorX="center"
            anchorY="middle"
          >
            Fully Revealed ✓
          </Text>
        )}
      </group>

      {/* Particle effect on reveal */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2
        const radius = 3
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const opacity = progressRef.current * 0.6
        
        return (
          <mesh key={i} position={[x, 0, z]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial
              color="#8B5CF6"
              emissive="#8B5CF6"
              emissiveIntensity={2}
              transparent
              opacity={opacity}
            />
          </mesh>
        )
      })}

      {/* Enhanced Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={2} castShadow />
      
      <pointLight ref={light1Ref} position={[7, 5, 0]} intensity={0} color="#ff00ff" />
      <pointLight ref={light2Ref} position={[-6, 5, 0]} intensity={0} color="#00ffff" />
      
      <spotLight
        position={[0, 12, 0]}
        angle={0.6}
        penumbra={1}
        intensity={2 + progressRef.current * 4}
        castShadow
      />

      {/* Ground */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -4, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.3} />
      </mesh>
    </>
  )
}

