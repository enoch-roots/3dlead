import { TextureLoader, LoadingManager } from 'three'

/**
 * Create a loading manager with progress tracking
 */
export function createLoadingManager(
  onProgress?: (progress: number) => void,
  onComplete?: () => void,
  onError?: (url: string) => void
) {
  const manager = new LoadingManager()

  manager.onStart = () => {
    // Loading started
  }

  manager.onProgress = (_url, loaded, total) => {
    const progress = (loaded / total) * 100
    onProgress?.(progress)
  }

  manager.onLoad = () => {
    onComplete?.()
  }

  manager.onError = (url) => {
    onError?.(url)
    console.error(`Error loading: ${url}`)
  }

  return manager
}

/**
 * Preload textures
 */
export async function preloadTextures(urls: string[]): Promise<void> {
  const loader = new TextureLoader()

  const promises = urls.map(
    (url) =>
      new Promise<void>((resolve, reject) => {
        loader.load(
          url,
          () => resolve(),
          undefined,
          () => reject(new Error(`Failed to load texture: ${url}`))
        )
      })
  )

  await Promise.all(promises)
}

/**
 * Asset path helpers - ensures correct paths for models and textures
 */
export const AssetPaths = {
  model: (filename: string) => `/models/${filename}`,
  texture: (filename: string) => `/textures/${filename}`,
} as const

