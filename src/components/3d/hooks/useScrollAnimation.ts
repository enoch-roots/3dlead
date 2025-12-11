import { useScroll } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Group, MathUtils } from 'three'

interface ScrollAnimationConfig {
  startY?: number
  endY?: number
  startRotationY?: number
  endRotationY?: number
  startScale?: number
  endScale?: number
}

/**
 * useScrollAnimation - Animate 3D objects based on scroll position
 * 
 * Usage:
 * const ref = useScrollAnimation({
 *   startY: 0,
 *   endY: -5,
 *   startRotationY: 0,
 *   endRotationY: Math.PI * 2,
 *   startScale: 1,
 *   endScale: 2
 * })
 */
export function useScrollAnimation(config: ScrollAnimationConfig = {}) {
  const {
    startY = 0,
    endY = -5,
    startRotationY = 0,
    endRotationY = Math.PI * 2,
    startScale = 1,
    endScale = 1,
  } = config

  const ref = useRef<Group>(null)
  const scroll = useScroll()

  useFrame(() => {
    if (!ref.current) return

    const offset = scroll.offset

    // Interpolate position
    ref.current.position.y = MathUtils.lerp(startY, endY, offset)

    // Interpolate rotation
    ref.current.rotation.y = MathUtils.lerp(startRotationY, endRotationY, offset)

    // Interpolate scale
    const scale = MathUtils.lerp(startScale, endScale, offset)
    ref.current.scale.set(scale, scale, scale)
  })

  return ref
}

/**
 * useScrollOpacity - Fade objects based on scroll position
 */
export function useScrollOpacity(fadeInStart = 0, fadeInEnd = 0.2, fadeOutStart = 0.8, fadeOutEnd = 1) {
  const ref = useRef<Group>(null)
  const scroll = useScroll()

  useFrame(() => {
    if (!ref.current) return

    const offset = scroll.offset
    let opacity = 1

    // Fade in
    if (offset < fadeInEnd) {
      opacity = MathUtils.mapLinear(offset, fadeInStart, fadeInEnd, 0, 1)
    }
    // Fade out
    else if (offset > fadeOutStart) {
      opacity = MathUtils.mapLinear(offset, fadeOutStart, fadeOutEnd, 1, 0)
    }

    ref.current.traverse((child) => {
      if ('material' in child && child.material) {
        const material = child.material as { transparent?: boolean; opacity?: number }
        if (material.transparent !== undefined) {
          material.transparent = true
          material.opacity = Math.max(0, Math.min(1, opacity))
        }
      }
    })
  })

  return ref
}

