'use client'

import { useRef, useEffect, useMemo, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, useGLTF, Html } from '@react-three/drei'
import * as THREE from 'three'
import { Group, PointLight } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollProgressProductProps {
  triggerId: string
  stages?: string[]
}

/**
 * ScrollProgressProduct - Product builds up in stages as you scroll
 * Visual progress indicator showing completion percentage with stage overlays
 * 
 * Perfect for onboarding flows or feature reveals
 */
export default function ScrollProgressProduct({
  triggerId,
  stages = ['Foundation', 'Core Features', 'Premium Add-ons', 'Complete'],
}: ScrollProgressProductProps) {
  const groupRef = useRef<Group>(null)
  const modelRef = useRef<Group>(null)
  const progressRef = useRef(0)
  const [currentStage, setCurrentStage] = useState(0)
  const [progressPercent, setProgressPercent] = useState(0)
  const light1Ref = useRef<PointLight>(null)
  const light2Ref = useRef<PointLight>(null)
  const { scene } = useGLTF('/models/puck-web2.glb')
  const { camera } = useThree()

  // Create particles for each stage
  const particles = useMemo(() => {
    const positions = []
    for (let i = 0; i < 30; i++) {
      positions.push({
        x: (Math.random() - 0.5) * 6,
        y: (Math.random() - 0.5) * 6,
        z: (Math.random() - 0.5) * 6,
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
        progressRef.current = progress
        setProgressPercent(Math.round(progress * 100))
        
        const stageIndex = Math.min(
          Math.floor(progress * stages.length),
          stages.length - 1
        )
        setCurrentStage(stageIndex)

        // Camera zoom
        camera.position.z = 8 - progress * 3

        // Enhanced lighting
        if (light1Ref.current) {
          light1Ref.current.intensity = 1 + progress * 4
        }
        if (light2Ref.current) {
          light2Ref.current.intensity = 0.5 + progress * 3
        }

        // Material enhancement
        if (modelRef.current) {
          modelRef.current.traverse((child: THREE.Object3D & { isMesh?: boolean; material?: THREE.MeshStandardMaterial }) => {
            if (child.isMesh && child.material) {
              child.material.emissiveIntensity = 0.1 + progress * 0.7
              child.material.metalness = 0.3 + progress * 0.6
              child.material.roughness = 0.7 - progress * 0.5
            }
          })
        }
      },
    })

    return () => {
      scrollTrigger.kill()
      camera.position.z = 8
    }
  }, [triggerId, stages.length, camera])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const progress = progressRef.current

    if (groupRef.current) {
      // Rotation speeds up with progress
      const rotationSpeed = 0.2 + progress * 0.6
      groupRef.current.rotation.y = time * rotationSpeed
      groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.05
      
      // Scale grows with progress
      const baseScale = 1 + progress * 0.6
      const pulse = Math.sin(time * 2) * 0.05 * progress
      const scale = baseScale + pulse
      groupRef.current.scale.set(scale, scale, scale)
      
      // Floating
      groupRef.current.position.y = Math.sin(time * 0.4) * 0.2
    }

    // Animate lights
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.6) * 6
      light1Ref.current.position.z = Math.sin(time * 0.6) * 6
    }
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.8 + Math.PI) * 5
      light2Ref.current.position.z = Math.sin(time * 0.8 + Math.PI) * 5
    }
  })

  const stageColors = ['#4F46E5', '#8B5CF6', '#A78BFA', '#00ff00']
  const currentColor = stageColors[currentStage]

  return (
    <>
      <Environment preset="city" />

      {/* HTML Overlay for Stage Text */}
      <Html fullscreen>
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
          <div className="text-center">
            <div 
              className="text-9xl font-bold mb-4 transition-all duration-500"
              style={{ 
                color: currentColor,
                textShadow: `0 0 40px ${currentColor}, 0 0 80px ${currentColor}`,
                opacity: 0.9
              }}
            >
              {progressPercent}%
            </div>
            <div 
              className="text-4xl font-semibold transition-all duration-500"
              style={{ 
                color: '#ffffff',
                textShadow: '0 0 20px rgba(0,0,0,0.8)',
              }}
            >
              {stages[currentStage]}
            </div>
          </div>
        </div>
      </Html>

      {/* Main Product Group */}
      <group ref={groupRef}>
        <group ref={modelRef}>
          {/* Core Product */}
          <primitive 
            object={scene.clone()} 
            scale={2}
            castShadow
            receiveShadow
          />
        </group>

        {/* Progress Ring - Full circle that fills */}
        <mesh rotation-x={Math.PI / 2} position={[0, 0, 0]}>
          <ringGeometry args={[3.2, 3.5, 64, 1, 0, progressRef.current * Math.PI * 2]} />
          <meshBasicMaterial 
            color={currentColor}
            transparent
            opacity={0.8}
          />
        </mesh>

        {/* Background ring */}
        <mesh rotation-x={Math.PI / 2} position={[0, 0, 0]}>
          <ringGeometry args={[3.2, 3.5, 64]} />
          <meshBasicMaterial 
            color="#333333"
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Stage Indicators - Light up as stages complete */}
        {stages.map((_, i) => {
          const angle = (i / stages.length) * Math.PI * 2 - Math.PI / 2
          const radius = 4
          const isActive = i <= currentStage
          
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius,
              ]}
            >
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial
                color={isActive ? stageColors[i] : '#333333'}
                emissive={isActive ? stageColors[i] : '#000000'}
                emissiveIntensity={isActive ? 1.5 : 0}
              />
            </mesh>
          )
        })}

        {/* Energy Beams connecting to stage indicators */}
        {stages.map((_, i) => {
          if (i > currentStage) return null
          const angle = (i / stages.length) * Math.PI * 2 - Math.PI / 2
          const radius = 4
          
          return (
            <mesh
              key={`beam-${i}`}
              position={[
                Math.cos(angle) * (radius / 2),
                0,
                Math.sin(angle) * (radius / 2),
              ]}
              rotation-y={-angle}
            >
              <cylinderGeometry args={[0.02, 0.02, radius, 8]} />
              <meshStandardMaterial
                color={stageColors[i]}
                emissive={stageColors[i]}
                emissiveIntensity={1.5}
                transparent
                opacity={0.6}
              />
            </mesh>
          )
        })}
      </group>

      {/* Animated Particles */}
      {particles.map((pos, i) => {
        const isVisible = i < (progressRef.current * particles.length)
        return (
          <mesh key={i} position={[pos.x, pos.y, pos.z]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color={currentColor}
              emissive={currentColor}
              emissiveIntensity={isVisible ? 1.5 : 0}
              transparent
              opacity={isVisible ? 0.8 : 0}
            />
          </mesh>
        )
      })}

      {/* Enhanced Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      
      {/* Orbiting Colored Lights */}
      <pointLight ref={light1Ref} position={[6, 4, 0]} intensity={1} color={currentColor} />
      <pointLight ref={light2Ref} position={[-5, 4, 0]} intensity={0.5} color="#8B5CF6" />
      
      {/* Top spotlight */}
      <spotLight
        position={[0, 8, 0]}
        angle={0.5}
        penumbra={1}
        intensity={2 + progressRef.current * 3}
        color={currentColor}
        castShadow
      />
    </>
  )
}

