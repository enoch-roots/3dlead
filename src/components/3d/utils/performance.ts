/**
 * Performance utilities for 3D scenes
 */

/**
 * Check if device supports WebGL
 */
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch (e) {
    return false
  }
}

/**
 * Check if device supports WebGL 2
 */
export function isWebGL2Available(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!canvas.getContext('webgl2')
  } catch (e) {
    return false
  }
}

/**
 * Detect if user is on a mobile device
 */
export function isMobileDevice(): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )
}

/**
 * Get recommended quality settings based on device
 */
export function getQualitySettings() {
  const isMobile = isMobileDevice()
  const hasWebGL2 = isWebGL2Available()

  if (isMobile) {
    return {
      dpr: 1,
      shadows: false,
      antialias: false,
      pixelRatio: window.devicePixelRatio > 1 ? 1.5 : 1,
    }
  }

  if (!hasWebGL2) {
    return {
      dpr: 1.5,
      shadows: true,
      antialias: true,
      pixelRatio: Math.min(window.devicePixelRatio, 2),
    }
  }

  return {
    dpr: 2,
    shadows: true,
    antialias: true,
    pixelRatio: Math.min(window.devicePixelRatio, 2),
  }
}

/**
 * Optimize geometry by reducing vertices
 */
export function simplifyGeometry(vertexCount: number): number {
  const isMobile = isMobileDevice()

  if (isMobile && vertexCount > 10000) {
    return Math.floor(vertexCount * 0.5)
  }

  return vertexCount
}

