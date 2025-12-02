import { useState, useEffect } from 'react'
import { useThree } from '@react-three/fiber'

interface ResponsiveConfig {
  mobile: number
  tablet: number
  desktop: number
}

/**
 * useResponsive3D - Adjust 3D properties based on screen size
 * 
 * Usage:
 * const scale = useResponsive3D({ mobile: 0.5, tablet: 1, desktop: 1.5 })
 */
export function useResponsive3D(config: ResponsiveConfig) {
  const { mobile, tablet, desktop } = config
  const { viewport } = useThree()
  const [value, setValue] = useState(desktop)

  useEffect(() => {
    const width = viewport.width

    if (width < 4) {
      setValue(mobile)
    } else if (width < 8) {
      setValue(tablet)
    } else {
      setValue(desktop)
    }
  }, [viewport.width, mobile, tablet, desktop])

  return value
}

/**
 * useViewportSize - Get current 3D viewport dimensions
 */
export function useViewportSize() {
  const { viewport } = useThree()
  return {
    width: viewport.width,
    height: viewport.height,
    aspect: viewport.aspect,
  }
}

/**
 * useIsMobile - Check if viewport is mobile-sized
 */
export function useIsMobile(breakpoint = 4) {
  const { viewport } = useThree()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(viewport.width < breakpoint)
  }, [viewport.width, breakpoint])

  return isMobile
}

