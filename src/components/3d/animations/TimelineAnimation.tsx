'use client'

import { useRef, useEffect } from 'react'
import { Group } from 'three'
import gsap from 'gsap'

interface AnimationStep {
  target: 'position' | 'rotation' | 'scale'
  values: { x?: number; y?: number; z?: number }
  duration: number
  ease?: string
  delay?: number
}

interface TimelineAnimationProps {
  children?: React.ReactNode
  steps: AnimationStep[]
  autoPlay?: boolean
  loop?: boolean
  onComplete?: () => void
}

/**
 * TimelineAnimation - Orchestrate complex multi-step animations
 * Define a sequence of transformations for smooth cinematic effects
 * 
 * Usage:
 * <TimelineAnimation
 *   steps={[
 *     { target: 'position', values: { y: 2 }, duration: 1 },
 *     { target: 'rotation', values: { y: Math.PI }, duration: 1.5 },
 *     { target: 'scale', values: { x: 2, y: 2, z: 2 }, duration: 1 }
 *   ]}
 *   autoPlay
 *   loop
 * >
 *   <mesh>...</mesh>
 * </TimelineAnimation>
 */
export default function TimelineAnimation({
  children,
  steps,
  autoPlay = true,
  loop = false,
  onComplete,
}: TimelineAnimationProps) {
  const groupRef = useRef<Group>(null)

  useEffect(() => {
    if (!groupRef.current || !autoPlay) return

    const timeline = gsap.timeline({
      repeat: loop ? -1 : 0,
      onComplete,
    })

    steps.forEach((step) => {
      const target = groupRef.current![step.target]
      
      timeline.to(
        target,
        {
          ...step.values,
          duration: step.duration,
          ease: step.ease || 'power2.inOut',
          delay: step.delay || 0,
        },
        '>' // Start after previous animation
      )
    })

    return () => {
      timeline.kill()
    }
  }, [steps, autoPlay, loop, onComplete])

  return <group ref={groupRef}>{children}</group>
}

