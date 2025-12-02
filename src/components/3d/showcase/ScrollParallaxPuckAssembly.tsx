'use client'

import { useRef, useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Text, useGLTF } from '@react-three/drei'
import { Group } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollParallaxPuckAssemblyProps {
  triggerId: string
}

/**
 * ScrollParallaxPuckAssembly - Three Puck assemblies at different depths
 * Each layer shows different stages of assembly with parallax effect
 */
export default function ScrollParallaxPuckAssembly({ triggerId }: ScrollParallaxPuckAssemblyProps) {
  const layer1Ref = useRef<Group>(null) // Front - Fully assembled
  const layer2Ref = useRef<Group>(null) // Middle - Partially assembled
  const layer3Ref = useRef<Group>(null) // Back - Disassembled
  
  const speaker1Ref = useRef<Group>(null)
  const speaker2Ref = useRef<Group>(null)
  const speaker3Ref = useRef<Group>(null)
  
  const { camera } = useThree()
  const baseModel = useGLTF('/models/puck-base.glb')
  const capModel = useGLTF('/models/puck-cap.glb')
  const speakerModel = useGLTF('/models/speaker.glb')

  // Mist for closed puck
  const mistParticles = useMemo(() => {
    const positions = []
    for (let i = 0; i < 40; i++) {
      positions.push({
        x: (Math.random() - 0.5) * 3,
        y: (Math.random() - 0.5) * 3,
        z: (Math.random() - 0.5) * 3,
      })
    }
    return positions
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress
        
        // Parallax - each layer moves at different speed and direction
        if (layer1Ref.current) {
          layer1Ref.current.position.y = progress * 4
          layer1Ref.current.position.z = progress * 3
        }
        
        if (layer2Ref.current) {
          layer2Ref.current.position.y = progress * 2
          layer2Ref.current.position.z = progress * 1.5
        }
        
        if (layer3Ref.current) {
          layer3Ref.current.position.y = progress * 1
          layer3Ref.current.position.z = progress * 0.5
        }
      },
    })

    return () => {
      scrollTrigger.kill()
    }
  }, [triggerId])

  useFrame((state) => {
    const time = state.clock.elapsedTime

    // Front layer - fully assembled, vibrating
    if (layer1Ref.current) {
      layer1Ref.current.rotation.y = time * 0.3
    }
    if (speaker1Ref.current) {
      const thump = Math.sin(time * 10) * 0.1
      speaker1Ref.current.position.y = thump
      const pulse = 1 + Math.sin(time * 10) * 0.04
      speaker1Ref.current.scale.set(pulse, pulse, pulse)
    }

    // Middle layer - slower rotation
    if (layer2Ref.current) {
      layer2Ref.current.rotation.y = -time * 0.25
    }
    if (speaker2Ref.current) {
      const thump = Math.sin(time * 8) * 0.08
      speaker2Ref.current.position.y = thump
    }

    // Back layer - slowest
    if (layer3Ref.current) {
      layer3Ref.current.rotation.y = time * 0.2
    }
  })

  return (
    <>
      <Environment preset="warehouse" />

      {/* Background Layer - Exploded */}
      <group ref={layer3Ref} position={[0, -3, -6]}>
        <Float speed={1.5} floatIntensity={0.2}>
          <group position={[0, -2, 0]}>
            <primitive object={baseModel.scene.clone()} scale={1.5} castShadow />
          </group>
          <group>
            <primitive object={speakerModel.scene.clone()} scale={1.5} castShadow />
          </group>
          <group position={[0, 2, 0]}>
            <primitive object={capModel.scene.clone()} scale={1.5} castShadow />
          </group>
          <Text position={[0, -3.5, 0]} fontSize={0.35} color="#ffffff">
            Exploded View
          </Text>
        </Float>
      </group>

      {/* Middle Layer - Partially Assembled */}
      <group ref={layer2Ref} position={[0, -1.5, -3]}>
        <Float speed={2} floatIntensity={0.3}>
          <group position={[0, -0.5, 0]}>
            <primitive object={baseModel.scene.clone()} scale={1.8} castShadow />
          </group>
          <group ref={speaker2Ref}>
            <primitive object={speakerModel.scene.clone()} scale={1.8} castShadow />
          </group>
          <group position={[0, 1.5, 0]}>
            <primitive object={capModel.scene.clone()} scale={1.8} castShadow />
          </group>
          <Text position={[0, -3, 0]} fontSize={0.4} color="#ffffff">
            Partial Assembly
          </Text>
        </Float>
      </group>

      {/* Front Layer - Fully Assembled & Vibrating */}
      <group ref={layer1Ref} position={[0, 0, 0]}>
        <Float speed={2.5} floatIntensity={0.4}>
          <group>
            <group position={[0, 0, 0]}>
              <primitive object={baseModel.scene.clone()} scale={2.2} castShadow />
            </group>
            <group ref={speaker1Ref}>
              <primitive object={speakerModel.scene.clone()} scale={2.2} castShadow />
            </group>
            <group position={[0, 0, 0]}>
              <primitive object={capModel.scene.clone()} scale={2.2} castShadow />
            </group>

            {/* Mist around closed puck */}
            {mistParticles.map((particle, i) => (
              <mesh key={i} position={[particle.x, particle.y, particle.z]}>
                <sphereGeometry args={[0.12, 8, 8]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#ffffff"
                  emissiveIntensity={2}
                  transparent
                  opacity={0.5}
                />
              </mesh>
            ))}
          </group>
          
          <Text position={[0, -3, 0]} fontSize={0.45} color="#ffffff">
            Sealed & Active
          </Text>
        </Float>
      </group>

      {/* Enhanced Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[0, 8, 0]} intensity={3} color="#8B5CF6" />
      
      <spotLight position={[5, 8, 5]} angle={0.4} intensity={2} castShadow />
      <spotLight position={[-5, 8, 5]} angle={0.4} intensity={2} castShadow />
    </>
  )
}

