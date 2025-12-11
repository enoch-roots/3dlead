'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import gsap from 'gsap'
import { PerspectiveCamera as ThreePerspectiveCamera, Vector3 } from 'three'

interface CameraKeyframe {
  position: [number, number, number]
  lookAt: [number, number, number]
  duration: number
  ease?: string
}

interface CinematicCameraProps {
  keyframes?: CameraKeyframe[]
  autoPlay?: boolean
  loop?: boolean
}

/**
 * CinematicCamera - Timeline-based camera animations
 * Create cinematic camera movements with keyframes
 * 
 * Usage:
 * <CinematicCamera
 *   keyframes={[
 *     { position: [0, 0, 5], lookAt: [0, 0, 0], duration: 2 },
 *     { position: [5, 2, 5], lookAt: [0, 0, 0], duration: 3 },
 *   ]}
 *   autoPlay
 *   loop
 * />
 */
export default function CinematicCamera({
  keyframes = [],
  autoPlay = true,
  loop = false,
}: CinematicCameraProps) {
  const cameraRef = useRef<ThreePerspectiveCamera>(null)
  const lookAtTarget = useRef(new Vector3(0, 0, 0))
  useThree() // Hook required for R3F context

  useEffect(() => {
    if (!cameraRef.current || keyframes.length === 0 || !autoPlay) return

    const timeline = gsap.timeline({ repeat: loop ? -1 : 0 })
    const cam = cameraRef.current

    keyframes.forEach((keyframe) => {
      // Animate camera position
      timeline.to(
        cam.position,
        {
          x: keyframe.position[0],
          y: keyframe.position[1],
          z: keyframe.position[2],
          duration: keyframe.duration,
          ease: keyframe.ease || 'power2.inOut',
        },
        '>'
      )

      // Animate look-at target
      timeline.to(
        lookAtTarget.current,
        {
          x: keyframe.lookAt[0],
          y: keyframe.lookAt[1],
          z: keyframe.lookAt[2],
          duration: keyframe.duration,
          ease: keyframe.ease || 'power2.inOut',
        },
        '<'
      )
    })

    return () => {
      timeline.kill()
    }
  }, [keyframes, autoPlay, loop])

  useFrame(() => {
    if (cameraRef.current) {
      cameraRef.current.lookAt(lookAtTarget.current)
    }
  })

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 5]} fov={75} />
}

