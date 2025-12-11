'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { Group, PointLight, Color } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollProgressBlanketStackProps {
  triggerId: string
  onProgressChange?: (progress: number, stage: number) => void
  onLayerConnect?: (layer: number) => void
  onComplete?: () => void
  stages?: string[]
}

/**
 * ScrollProgressBlanketStack - Layered blanket assembly
 * Liner → Comforter covers liner → Cover covers all
 */
export default function ScrollProgressBlanketStack({
  triggerId,
  onProgressChange,
  onLayerConnect,
  onComplete,
  stages = ['Liner Layer', 'Add Comforter', 'Add Cover', 'Complete Stack'],
}: ScrollProgressBlanketStackProps) {
  const linerRef = useRef<Group>(null)
  const comforterRef = useRef<Group>(null)
  const coverRef = useRef<Group>(null)
  const groupRef = useRef<Group>(null)
  const progressRef = useRef(0)
  const lastStageRef = useRef(-1)
  const completedRef = useRef(false)
  const light1Ref = useRef<PointLight>(null)
  const light2Ref = useRef<PointLight>(null)
  const light3Ref = useRef<PointLight>(null)
  
  const { camera } = useThree()
  const linerModel = useGLTF('/models/liner-stack.glb')
  const comforterModel = useGLTF('/models/comforter-stack.glb')
  const coverModel = useGLTF('/models/cover-stack.glb')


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
        
        // Detect stage changes
        if (stageIndex !== lastStageRef.current && stageIndex > 0) {
          if (onLayerConnect) {
            onLayerConnect(stageIndex)
          }
        }
        lastStageRef.current = stageIndex

        // Check for completion
        if (progress >= 0.98 && !completedRef.current) {
          completedRef.current = true
          if (onComplete) {
            onComplete()
          }
        } else if (progress < 0.98) {
          completedRef.current = false
        }
        
        // Notify parent component of progress changes
        if (onProgressChange) {
          onProgressChange(Math.round(progress * 100), stageIndex)
        }

        // Camera - centered view, professional product shot
        camera.position.z = 10
        camera.position.y = 2
        camera.position.x = 0

        // Stage transitions
        const stage0 = Math.min(progress * 4, 1) // 0-25%
        const stage1 = Math.min(Math.max((progress - 0.25) * 4, 0), 1) // 25-50%
        const stage2 = Math.min(Math.max((progress - 0.5) * 4, 0), 1) // 50-75%

        // Liner - appears and stays at base
        if (linerRef.current) {
          linerRef.current.traverse((child: THREE.Object3D & { isMesh?: boolean; material?: THREE.MeshStandardMaterial }) => {
            if (child.isMesh && child.material) {
              child.material.transparent = true
              child.material.opacity = stage0
            }
          })
          linerRef.current.position.y = -2 + stage0 * 2
        }

        // Comforter - descends from above during stage 1
        if (comforterRef.current) {
          comforterRef.current.traverse((child: THREE.Object3D & { isMesh?: boolean; material?: THREE.MeshStandardMaterial }) => {
            if (child.isMesh && child.material) {
              child.material.transparent = true
              child.material.opacity = stage1
            }
          })
          comforterRef.current.position.y = 6 - stage1 * 6
        }

        // Cover - descends from above during stage 2
        if (coverRef.current) {
          coverRef.current.traverse((child: THREE.Object3D & { isMesh?: boolean; material?: THREE.MeshStandardMaterial }) => {
            if (child.isMesh && child.material) {
              child.material.transparent = true
              child.material.opacity = stage2
            }
          })
          coverRef.current.position.y = 8 - stage2 * 8
        }
      },
    })

    return () => {
      scrollTrigger.kill()
      camera.position.z = 10
      camera.position.y = 2
    }
  }, [triggerId, stages.length, camera, onProgressChange, onLayerConnect, onComplete])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const progress = progressRef.current

    // Stage 3 = complete (75-100%)
    const completeAmount = Math.min(Math.max((progress - 0.75) * 4, 0), 1)

    // Rotate entire assembly slowly
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.2
      
      // Gentle floating when complete
      if (completeAmount > 0.5) {
        const float = Math.sin(time * 1.5) * completeAmount * 0.1
        groupRef.current.position.y = float
      } else {
        groupRef.current.position.y = 0
      }
    }

    // Dynamic lighting colors based on progress
    const stageColors = [
      new Color('#14b8a6'), // Teal
      new Color('#f97316'), // Orange
      new Color('#8B5CF6'), // Purple
      new Color('#ec4899'), // Pink
    ]
    const currentStage = Math.min(Math.floor(progress * 4), 3)
    const currentColor = stageColors[currentStage]

    // Animate main lights
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.6) * 5
      light1Ref.current.position.z = Math.sin(time * 0.6) * 5
      light1Ref.current.position.y = 3 + Math.sin(time * 0.8) * 1
      light1Ref.current.color = currentColor
      light1Ref.current.intensity = 3
    }
    
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.7 + Math.PI) * 4
      light2Ref.current.position.z = Math.sin(time * 0.7 + Math.PI) * 4
      light2Ref.current.position.y = 2 + Math.sin(time * 0.9) * 1
      light2Ref.current.intensity = 2
    }

    if (light3Ref.current) {
      light3Ref.current.position.x = Math.sin(time * 0.5) * 3
      light3Ref.current.position.z = Math.cos(time * 0.5) * 3
      light3Ref.current.intensity = 2
    }
  })

  return (
    <>
      <Environment preset="studio" />

      {/* Main blanket stack group - product presentation scale */}
      <group ref={groupRef} scale={1.3}>
        {/* Liner - Base layer */}
        <group ref={linerRef} position={[0, -2, 0]}>
          <primitive object={linerModel.scene.clone()} scale={2} castShadow receiveShadow />
        </group>

        {/* Comforter - Middle layer */}
        <group ref={comforterRef} position={[0, 6, 0]}>
          <primitive object={comforterModel.scene.clone()} scale={2} castShadow receiveShadow />
        </group>

        {/* Cover - Top layer */}
        <group ref={coverRef} position={[0, 8, 0]}>
          <primitive object={coverModel.scene.clone()} scale={2} castShadow receiveShadow />
        </group>
      </group>


      {/* Enhanced Lighting System */}
      <ambientLight intensity={0.6} />
      
      {/* Main directional light */}
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={2.5} 
        castShadow 
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      
      {/* Rim lights */}
      <directionalLight position={[-5, 5, -5]} intensity={1} color="#8B5CF6" />
      <directionalLight position={[5, 5, -5]} intensity={1} color="#14b8a6" />
      
      {/* Orbiting colored point lights */}
      <pointLight ref={light1Ref} position={[5, 3, 0]} intensity={3} color="#14b8a6" />
      <pointLight ref={light2Ref} position={[-4, 2, 0]} intensity={2} color="#f97316" />
      <pointLight ref={light3Ref} position={[0, 4, 3]} intensity={2} color="#8B5CF6" />
      
      {/* Top spotlight */}
      <spotLight
        position={[0, 12, 0]}
        angle={0.6}
        penumbra={1}
        intensity={4}
        color="#ffffff"
        castShadow
      />

      {/* Front fill light */}
      <pointLight position={[0, 2, 6]} intensity={1.5} color="#ffffff" />

    </>
  )
}
