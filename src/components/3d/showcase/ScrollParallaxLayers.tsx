'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, Float, Text, useGLTF } from '@react-three/drei'
import { Group } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollParallaxLayersProps {
  triggerId: string
}

/**
 * ScrollParallaxLayers - Multiple products at different depths
 * Creates parallax effect as you scroll through layers
 * 
 * Perfect for showing product family or multiple offerings
 */
export default function ScrollParallaxLayers({
  triggerId,
}: ScrollParallaxLayersProps) {
  const layer1Ref = useRef<Group>(null)
  const layer2Ref = useRef<Group>(null)
  const layer3Ref = useRef<Group>(null)
  const { scene } = useGLTF('/models/puck-web2.glb')

  useEffect(() => {
    if (typeof window === 'undefined') return

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress
        
        // Parallax effect - each layer moves at different speeds
        if (layer1Ref.current) {
          layer1Ref.current.position.y = progress * 3
          layer1Ref.current.position.z = progress * 2
        }
        
        if (layer2Ref.current) {
          layer2Ref.current.position.y = progress * 5
          layer2Ref.current.position.z = progress * 4
        }
        
        if (layer3Ref.current) {
          layer3Ref.current.position.y = progress * 7
          layer3Ref.current.position.z = progress * 6
        }
      },
    })

    return () => {
      scrollTrigger.kill()
    }
  }, [triggerId])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    if (layer1Ref.current) layer1Ref.current.rotation.y = time * 0.2
    if (layer2Ref.current) layer2Ref.current.rotation.y = -time * 0.3
    if (layer3Ref.current) layer3Ref.current.rotation.y = time * 0.4
  })

  return (
    <>
      <Environment preset="warehouse" />

      {/* Background Layer - Enterprise */}
      <group ref={layer3Ref} position={[0, -3, -4]}>
        <Float speed={1.5} floatIntensity={0.3}>
          <group scale={1.2}>
            <primitive object={scene.clone()} castShadow />
          </group>
          <Text position={[0, -2, 0]} fontSize={0.3} color="#ffffff">
            Enterprise
          </Text>
        </Float>
      </group>

      {/* Middle Layer - Professional */}
      <group ref={layer2Ref} position={[0, -1.5, -2]}>
        <Float speed={2} floatIntensity={0.4}>
          <group scale={1.5}>
            <primitive object={scene.clone()} castShadow />
          </group>
          <Text position={[0, -2, 0]} fontSize={0.35} color="#ffffff">
            Professional
          </Text>
        </Float>
      </group>

      {/* Front Layer - Starter */}
      <group ref={layer1Ref} position={[0, 0, 0]}>
        <Float speed={2.5} floatIntensity={0.5}>
          <group scale={1.8}>
            <primitive object={scene.clone()} castShadow />
          </group>
          <Text position={[0, -2, 0]} fontSize={0.4} color="#ffffff">
            Starter
          </Text>
        </Float>
      </group>

      {/* Ambient particles */}
      {Array.from({ length: 20 }).map((_, i) => {
        const x = (Math.random() - 0.5) * 10
        const y = (Math.random() - 0.5) * 10
        const z = (Math.random() - 0.5) * 10
        
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.5}
            />
          </mesh>
        )
      })}

      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <spotLight position={[0, 10, 0]} angle={0.3} intensity={1} />
    </>
  )
}

