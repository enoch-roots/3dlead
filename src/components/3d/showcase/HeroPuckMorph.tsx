'use client'

import { useRef, useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, useGLTF } from '@react-three/drei'
import { Group, PointLight, Mesh, MeshStandardMaterial } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface HeroPuckMorphProps {
  triggerId: string
  fadeOutTriggerId?: string
}

/**
 * HeroPuckMorph - Large puck model that morphs as user scrolls
 * Designed to sit behind hero and pain points sections
 * Shrinks and fades out as user approaches the fade out trigger
 */
export default function HeroPuckMorph({ triggerId, fadeOutTriggerId }: HeroPuckMorphProps) {
  const groupRef = useRef<Group>(null)
  const modelRef = useRef<Group>(null)
  const progressRef = useRef(0)
  const fadeProgressRef = useRef(0)
  const light1Ref = useRef<PointLight>(null)
  const light2Ref = useRef<PointLight>(null)
  const { scene } = useGLTF('/models/puck-web2.glb')

  // Create ambient particles
  const particles = useMemo(() => {
    const positions = []
    for (let i = 0; i < 30; i++) {
      positions.push({
        x: (Math.random() - 0.5) * 12,
        y: (Math.random() - 0.5) * 12,
        z: (Math.random() - 0.5) * 6 - 3,
        speed: 0.5 + Math.random() * 0.5,
      })
    }
    return positions
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || !groupRef.current) return

    const triggers: ScrollTrigger[] = []

    // Main scroll trigger for growth/prominence
    const mainTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: 'top top',
      end: 'bottom center',
      scrub: 1.5,
      onUpdate: (self) => {
        progressRef.current = self.progress
        
        // Enhanced lighting based on scroll (will be modified by fade)
        const fadeMultiplier = 1 - fadeProgressRef.current
        if (light1Ref.current) {
          light1Ref.current.intensity = (0.5 + self.progress * 2) * fadeMultiplier
        }
        if (light2Ref.current) {
          light2Ref.current.intensity = (0.3 + self.progress * 1.5) * fadeMultiplier
        }
        
        if (modelRef.current) {
          // Material enhancements
          modelRef.current.traverse((child) => {
            if ((child as Mesh).isMesh) {
              const mesh = child as Mesh
              if (mesh.material && (mesh.material as MeshStandardMaterial).emissiveIntensity !== undefined) {
                const mat = mesh.material as MeshStandardMaterial
                mat.emissiveIntensity = (0.05 + self.progress * 0.4) * fadeMultiplier
                mat.metalness = 0.4 + self.progress * 0.4
                mat.roughness = 0.6 - self.progress * 0.3
                mat.opacity = fadeMultiplier
                mat.transparent = true
              }
            }
          })
        }
      },
    })
    triggers.push(mainTrigger)

    // Fade out trigger
    if (fadeOutTriggerId) {
      const fadeTrigger = ScrollTrigger.create({
        trigger: fadeOutTriggerId,
        start: 'top 80%',
        end: 'top 20%',
        scrub: 1,
        onUpdate: (self) => {
          fadeProgressRef.current = self.progress
        },
      })
      triggers.push(fadeTrigger)
    }

    return () => {
      triggers.forEach(t => t.kill())
    }
  }, [triggerId, fadeOutTriggerId])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const fadeOut = fadeProgressRef.current

    // Completely hide when fully faded
    if (fadeOut >= 0.99) {
      if (groupRef.current) {
        groupRef.current.scale.set(0, 0, 0)
        groupRef.current.visible = false
      }
      return
    }

    if (groupRef.current) {
      groupRef.current.visible = true
      
      // Slow majestic rotation
      const rotationSpeed = 0.15 + progressRef.current * 0.2
      groupRef.current.rotation.y = time * rotationSpeed
      groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.05 + 0.1
      
      // Scale grows with scroll, then shrinks completely to 0 with fade
      const baseScale = 3 + progressRef.current * 1.5
      const fadeScale = 1 - fadeOut // Shrink completely to 0
      const pulse = Math.sin(time * 1.5) * 0.05 * (0.5 + progressRef.current) * (1 - fadeOut)
      const scale = (baseScale + pulse) * fadeScale
      groupRef.current.scale.set(scale, scale, scale)
      
      // Subtle floating (reduced as fading)
      groupRef.current.position.y = Math.sin(time * 0.3) * 0.2 * (1 - fadeOut) - 0.5
      
      // Move back as fading out
      groupRef.current.position.z = -2 + progressRef.current * 1 - fadeOut * 5
    }

    // Animate orbiting lights (dimmed by fade)
    const lightFade = 1 - fadeOut
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.3) * 6
      light1Ref.current.position.z = Math.sin(time * 0.3) * 6
      light1Ref.current.position.y = 3 + Math.sin(time * 0.5) * 2
      light1Ref.current.intensity = (0.5 + progressRef.current * 2) * lightFade
    }
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.4 + Math.PI) * 5
      light2Ref.current.position.z = Math.sin(time * 0.4 + Math.PI) * 5
      light2Ref.current.position.y = -2 + Math.sin(time * 0.6) * 1
      light2Ref.current.intensity = (0.3 + progressRef.current * 1.5) * lightFade
    }
  })

  return (
    <>
      <Environment preset="night" />

      {/* Main Product - Large scale */}
      <group ref={groupRef} position={[0, -0.5, -2]}>
        <group ref={modelRef}>
          <primitive 
            object={scene.clone()} 
            scale={1}
            castShadow
            receiveShadow
          />
        </group>
      </group>

      {/* Ambient Particles - fade with scroll */}
      {particles.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={(0.3 + progressRef.current * 0.5) * (1 - fadeProgressRef.current)}
            transparent
            opacity={(0.2 + progressRef.current * 0.3) * (1 - fadeProgressRef.current)}
          />
        </mesh>
      ))}

      {/* Lighting */}
      <ambientLight intensity={0.15 * (1 - fadeProgressRef.current)} />
      <directionalLight position={[5, 10, 5]} intensity={0.3 * (1 - fadeProgressRef.current)} />
      
      {/* Orbiting Colored Lights - Brand colors */}
      <pointLight ref={light1Ref} position={[6, 3, 0]} intensity={0.5} color="#6366F1" distance={20} />
      <pointLight ref={light2Ref} position={[-5, -2, 0]} intensity={0.3} color="#8B5CF6" distance={15} />
      
      {/* Top rim light */}
      <spotLight
        position={[0, 8, 2]}
        angle={0.6}
        penumbra={1}
        intensity={(0.3 + progressRef.current * 0.5) * (1 - fadeProgressRef.current)}
        color="#A78BFA"
      />
    </>
  )
}

