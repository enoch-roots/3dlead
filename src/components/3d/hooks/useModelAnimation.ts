import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import gsap from 'gsap'

interface AnimationConfig {
  duration?: number
  ease?: string
  repeat?: number
  yoyo?: boolean
}

/**
 * useModelAnimation - Hook for GSAP-based model animations
 * 
 * Usage:
 * const groupRef = useModelAnimation<Group>({
 *   duration: 2,
 *   ease: 'power2.inOut',
 *   repeat: -1,
 *   yoyo: true
 * })
 */
export function useModelAnimation<T extends Group>(config: AnimationConfig = {}) {
  const ref = useRef<T>(null)
  const {
    duration = 2,
    ease = 'power2.inOut',
    repeat = -1,
    yoyo = true,
  } = config

  useEffect(() => {
    if (!ref.current) return

    const tl = gsap.timeline({ repeat, yoyo })

    tl.to(ref.current.rotation, {
      y: Math.PI * 2,
      duration,
      ease,
    })

    return () => {
      tl.kill()
    }
  }, [duration, ease, repeat, yoyo])

  return ref
}

/**
 * useFloatingAnimation - Creates a floating/hovering effect
 */
export function useFloatingAnimation(speed = 1, intensity = 0.2) {
  const ref = useRef<Group>(null)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.y = Math.sin(state.clock.elapsedTime * speed) * intensity
  })

  return ref
}

/**
 * useRotation - Simple continuous rotation hook
 */
export function useRotation(
  speed: [number, number, number] = [0, 0.01, 0]
) {
  const ref = useRef<Group>(null)

  useFrame(() => {
    if (!ref.current) return
    ref.current.rotation.x += speed[0]
    ref.current.rotation.y += speed[1]
    ref.current.rotation.z += speed[2]
  })

  return ref
}

