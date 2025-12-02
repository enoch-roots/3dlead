'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, useGLTF } from '@react-three/drei'
import { Group, PointLight } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollProgressPuckAssemblyProps {
  triggerId: string
  onProgressChange?: (progress: number, stage: number) => void
  stages?: string[]
}

export default function ScrollProgressPuckAssembly({
  triggerId,
  onProgressChange,
  stages = ['Reveal Speaker', 'Lower Base', 'Add Cap', 'Sealed & Pumping'],
}: ScrollProgressPuckAssemblyProps) {
  const baseRef = useRef<Group>(null)
  const capRef = useRef<Group>(null)
  const speakerRef = useRef<Group>(null)
  const groupRef = useRef<Group>(null)
  const progressRef = useRef(0)
  const light1Ref = useRef<PointLight>(null)
  const light2Ref = useRef<PointLight>(null)
  
  const { camera } = useThree()
  const baseModel = useGLTF('/models/puck-base.glb')
  const capModel = useGLTF('/models/puck-cap.glb')
  const speakerModel = useGLTF('/models/speaker.glb')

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
        
        const stageIndex = Math.min(
          Math.floor(progress * stages.length),
          stages.length - 1
        )
        
        // Notify parent component of progress changes
        if (onProgressChange) {
          onProgressChange(Math.round(progress * 100), stageIndex)
        }

        // Camera zoom
        camera.position.z = 10 - progress * 4

        // Stage 0 (0-25%): Speaker alone, far apart
        // Stage 1 (25-50%): Base moves in
        // Stage 2 (50-75%): Cap moves in
        // Stage 3 (75-100%): Fully assembled

        const stage1to2 = Math.min(Math.max((progress - 0.25) / 0.25, 0), 1)
        const stage2to3 = Math.min(Math.max((progress - 0.5) / 0.25, 0), 1)

        // Base position - moves UP from below
        if (baseRef.current) {
          baseRef.current.position.y = -5 + stage1to2 * 5 - stage2to3 * 0.5
        }

        // Cap position - moves DOWN from above
        if (capRef.current) {
          capRef.current.position.y = 5 - stage2to3 * 4.5
        }

        // Lighting
        if (light1Ref.current) {
          light1Ref.current.intensity = 1 + progress * 5
        }
        if (light2Ref.current) {
          light2Ref.current.intensity = 0.5 + progress * 4
        }
      },
    })

    return () => {
      scrollTrigger.kill()
      camera.position.z = 10
    }
  }, [triggerId, stages.length, camera, onProgressChange])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const progress = progressRef.current
    
    // Stage 3 = fully closed (75-100%)
    const closedAmount = Math.min(Math.max((progress - 0.75) / 0.25, 0), 1)

    // Rotate assembly
    if (groupRef.current) {
      groupRef.current.rotation.y = time * (0.2 + progress * 0.5)
      
      // Very subtle vibration when fully sealed
      if (closedAmount > 0.9) {
        const intensity = (closedAmount - 0.9) * 10
        const thump = Math.sin(time * 10) * intensity * 0.015
        groupRef.current.position.y = thump
        
        const shake = Math.sin(time * 30) * intensity * 0.008
        groupRef.current.position.x = shake
        groupRef.current.rotation.z = Math.sin(time * 20) * intensity * 0.005
      } else {
        groupRef.current.position.y = 0
        groupRef.current.position.x = 0
        groupRef.current.rotation.z = 0
      }
    }

    // Speaker - minimal movement when visible
    if (speakerRef.current) {
      if (closedAmount < 0.9) {
        const subtleVibe = Math.sin(time * 8) * 0.01
        speakerRef.current.position.y = subtleVibe
      } else {
        speakerRef.current.position.y = 0
      }
    }

    // Animate lights
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.7) * 7
      light1Ref.current.position.z = Math.sin(time * 0.7) * 7
    }
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.9 + Math.PI) * 6
      light2Ref.current.position.z = Math.sin(time * 0.9 + Math.PI) * 6
    }
  })

  return (
    <>
      <Environment preset="city" />

      <group ref={groupRef}>
        {/* Puck Base - FLIPPED 180 degrees */}
        <group ref={baseRef} rotation-x={Math.PI}>
          <primitive object={baseModel.scene.clone()} scale={2} castShadow receiveShadow />
        </group>

        {/* Speaker - stays centered */}
        <group ref={speakerRef}>
          <primitive object={speakerModel.scene.clone()} scale={2} castShadow receiveShadow />
        </group>

        {/* Puck Cap */}
        <group ref={capRef}>
          <primitive object={capModel.scene.clone()} scale={2} castShadow receiveShadow />
        </group>
      </group>

      {/* Enhanced Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      
      <pointLight ref={light1Ref} position={[7, 5, 0]} intensity={1} color="#8B5CF6" />
      <pointLight ref={light2Ref} position={[-6, 5, 0]} intensity={0.5} color="#6366F1" />
      
      <spotLight
        position={[0, 10, 0]}
        angle={0.5}
        penumbra={1}
        intensity={2 + progressRef.current * 3}
        castShadow
      />

      {/* Ground */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -6, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.3} />
      </mesh>
    </>
  )
}

