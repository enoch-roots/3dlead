import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollTriggerConfig {
  trigger?: string
  start?: string
  end?: string
  scrub?: boolean | number
  pin?: boolean
  markers?: boolean
  onEnter?: () => void
  onLeave?: () => void
  onEnterBack?: () => void
  onLeaveBack?: () => void
}

/**
 * useScrollTrigger - Advanced GSAP ScrollTrigger for 3D objects
 * Syncs 3D animations with page scroll position
 * 
 * Usage:
 * const ref = useScrollTrigger({
 *   trigger: '#section-1',
 *   start: 'top center',
 *   end: 'bottom center',
 *   scrub: true
 * })
 */
export function useScrollTrigger<T extends Group>(
  config: ScrollTriggerConfig = {}
) {
  const ref = useRef<T>(null)
  const scrollProgress = useRef(0)

  useEffect(() => {
    if (!ref.current) return

    const {
      trigger = 'body',
      start = 'top top',
      end = 'bottom bottom',
      scrub = true,
      pin = false,
      markers = false,
      onEnter,
      onLeave,
      onEnterBack,
      onLeaveBack,
    } = config

    const scrollTrigger = ScrollTrigger.create({
      trigger,
      start,
      end,
      scrub,
      pin,
      markers,
      onUpdate: (self) => {
        scrollProgress.current = self.progress
      },
      onEnter,
      onLeave,
      onEnterBack,
      onLeaveBack,
    })

    return () => {
      scrollTrigger.kill()
    }
  }, [config])

  // Expose scroll progress for use in animations
  return { ref, scrollProgress }
}

/**
 * useGSAPTimeline - Create GSAP timeline synced with scroll
 * 
 * Usage:
 * const ref = useGSAPTimeline((timeline, mesh) => {
 *   timeline
 *     .to(mesh.position, { y: 2, duration: 1 })
 *     .to(mesh.rotation, { y: Math.PI * 2, duration: 1 })
 * }, {
 *   trigger: '#hero',
 *   scrub: 1
 * })
 */
export function useGSAPTimeline<T extends Group>(
  timelineCallback: (timeline: gsap.core.Timeline, object: T) => void,
  config: ScrollTriggerConfig = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!ref.current) return

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: config.trigger || 'body',
        start: config.start || 'top top',
        end: config.end || 'bottom bottom',
        scrub: config.scrub !== undefined ? config.scrub : true,
        pin: config.pin,
        markers: config.markers,
        onEnter: config.onEnter,
        onLeave: config.onLeave,
        onEnterBack: config.onEnterBack,
        onLeaveBack: config.onLeaveBack,
      },
    })

    timelineCallback(timeline, ref.current)

    return () => {
      timeline.kill()
    }
  }, [timelineCallback, config])

  return ref
}

/**
 * useParallax3D - Create parallax effect for 3D objects on scroll
 */
export function useParallax3D(speed = 0.5) {
  const ref = useRef<Group>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const initialY = element.position.y

    const scrollTrigger = ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        if (element) {
          element.position.y = initialY + self.progress * speed * 10
        }
      },
    })

    return () => {
      scrollTrigger.kill()
    }
  }, [speed])

  return ref
}

