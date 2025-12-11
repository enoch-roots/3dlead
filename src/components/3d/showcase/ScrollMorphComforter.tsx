'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { Group, PointLight } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollMorphComforterProps {
  triggerId: string
}

/**
 * ScrollMorphComforter - Morphing transformations for the comforter
 * Flat → Raised → Floating → Spinning showcase
 */
export default function ScrollMorphComforter({ triggerId }: ScrollMorphComforterProps) {
  const groupRef = useRef<Group>(null)
  const comforterRef = useRef<Group>(null)
  const progressRef = useRef(0)
  const light1Ref = useRef<PointLight>(null)
  const light2Ref = useRef<PointLight>(null)
  
  const { camera } = useThree()
  const comforterModel = useGLTF('/models/Comforter.glb')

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
        
        // Camera animation - zoom in then pull back
        const zoomIn = Math.min(progress * 2, 1) // 0-50%: zoom in
        const pullBack = Math.max((progress - 0.5) * 2, 0) // 50-100%: pull back
        camera.position.z = 8 - zoomIn * 3 + pullBack * 2
        camera.position.y = progress * 3

        // Lighting intensity
        if (light1Ref.current) {
          light1Ref.current.intensity = 1 + progress * 5
        }
        if (light2Ref.current) {
          light2Ref.current.intensity = 0.5 + progress * 4
        }

        // Material updates
        if (comforterRef.current) {
          comforterRef.current.traverse((child: THREE.Object3D & { isMesh?: boolean; material?: THREE.MeshStandardMaterial }) => {
            if (child.isMesh && child.material) {
              // Increase emissive glow
              child.material.emissiveIntensity = progress * 0.4
              // Increase metalness for dramatic effect
              if (child.material.metalness !== undefined) {
                child.material.metalness = 0.2 + progress * 0.5
              }
              // Increase roughness variation
              if (child.material.roughness !== undefined) {
                child.material.roughness = 0.8 - progress * 0.3
              }
            }
          })
        }
      },
    })

    return () => {
      scrollTrigger.kill()
      camera.position.z = 8
      camera.position.y = 0
    }
  }, [triggerId, camera])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const progress = progressRef.current

    if (groupRef.current) {
      // Smooth rotation - increases with scroll
      groupRef.current.rotation.y = time * (0.2 + progress * 0.8)
    }

    if (comforterRef.current) {
      // Stage 1 (0-33%): Gentle wave
      // Stage 2 (33-66%): Rising up
      // Stage 3 (66-100%): Dynamic floating
      
      const stage1 = Math.min(progress * 3, 1)
      const stage2 = Math.min(Math.max((progress - 0.33) * 3, 0), 1)
      const stage3 = Math.min(Math.max((progress - 0.66) * 3, 0), 1)

      // Vertical position
      comforterRef.current.position.y = stage2 * 2 + Math.sin(time * 2) * stage3 * 0.5

      // Rotation variations
      comforterRef.current.rotation.x = Math.sin(time * 1.5) * stage1 * 0.15 + stage3 * 0.3
      comforterRef.current.rotation.z = Math.cos(time * 1.2) * stage2 * 0.1

      // Scale pulse
      const pulse = 1 + Math.sin(time * 2) * stage3 * 0.08
      comforterRef.current.scale.set(pulse, pulse, pulse)

      // Advanced floating in final stage
      if (stage3 > 0.5) {
        comforterRef.current.position.x = Math.sin(time * 0.8) * 0.3
        comforterRef.current.position.z = Math.cos(time * 0.6) * 0.3
      }
    }

    // Orbiting lights
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.6) * 6
      light1Ref.current.position.z = Math.sin(time * 0.6) * 6
    }
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.8 + Math.PI) * 5
      light2Ref.current.position.z = Math.sin(time * 0.8 + Math.PI) * 5
    }
  })

  return (
    <>
      <Environment preset="sunset" />

      <group ref={groupRef}>
        <Float speed={1.5} floatIntensity={0.5}>
          <group ref={comforterRef}>
            <primitive object={comforterModel.scene.clone()} scale={2} castShadow receiveShadow />
          </group>
        </Float>
      </group>

      {/* Enhanced Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      
      <pointLight ref={light1Ref} position={[6, 5, 0]} intensity={1} color="#f97316" />
      <pointLight ref={light2Ref} position={[-5, 5, 0]} intensity={0.5} color="#fb923c" />
      
      <spotLight
        position={[0, 10, 5]}
        angle={0.5}
        penumbra={1}
        intensity={3}
        castShadow
      />

      {/* Ground plane */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -3, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.4} />
      </mesh>
    </>
  )
}

