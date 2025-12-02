'use client'

import { useGSAPTimeline } from '../hooks/useScrollTrigger'
import { Group } from 'three'

interface ScrollAnimatedModelProps {
  triggerId: string
  children?: React.ReactNode
}

/**
 * ScrollAnimatedModel - Model that animates based on scroll position
 * Uses GSAP ScrollTrigger for smooth, performant animations
 * 
 * Usage:
 * <ScrollAnimatedModel triggerId="#section-1">
 *   <mesh>
 *     <boxGeometry />
 *     <meshStandardMaterial color="orange" />
 *   </mesh>
 * </ScrollAnimatedModel>
 */
export default function ScrollAnimatedModel({
  triggerId,
  children,
}: ScrollAnimatedModelProps) {
  const ref = useGSAPTimeline<Group>(
    (timeline, group) => {
      // Animate position
      timeline.to(group.position, {
        y: 2,
        duration: 0.5,
        ease: 'power2.out',
      })

      // Animate rotation
      timeline.to(
        group.rotation,
        {
          y: Math.PI * 2,
          duration: 1,
          ease: 'none',
        },
        0
      )

      // Animate scale
      timeline.to(
        group.scale,
        {
          x: 1.5,
          y: 1.5,
          z: 1.5,
          duration: 0.5,
          ease: 'back.out(1.7)',
        },
        0.2
      )
    },
    {
      trigger: triggerId,
      start: 'top center',
      end: 'bottom center',
      scrub: 1,
      markers: false,
    }
  )

  return <group ref={ref}>{children}</group>
}

