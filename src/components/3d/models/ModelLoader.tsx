'use client'

import { useGLTF } from '@react-three/drei'
import { GroupProps } from '@react-three/fiber'

interface ModelLoaderProps extends GroupProps {
  modelPath: string
  scale?: number | [number, number, number]
}

/**
 * ModelLoader - Generic GLB/GLTF model loader
 * Uses @react-three/drei's useGLTF hook with automatic caching
 * 
 * Usage:
 * <ModelLoader modelPath="/models/my-model.glb" scale={1.5} />
 */
export default function ModelLoader({ modelPath, scale = 1, ...props }: ModelLoaderProps) {
  const { scene } = useGLTF(modelPath)

  return <primitive object={scene.clone()} scale={scale} {...props} />
}

/**
 * Preload models for better performance
 * Call this in your page/component to preload models
 * 
 * Usage:
 * preloadModel('/models/my-model.glb')
 */
export function preloadModel(modelPath: string) {
  useGLTF.preload(modelPath)
}

