'use client'

import { EffectComposer, Bloom, DepthOfField, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { useMemo } from 'react'
import { Vector2 } from 'three'

interface PostProcessingProps {
  preset?: 'default' | 'dramatic' | 'subtle' | 'cinematic' | 'dreamy'
}

interface PresetConfig {
  bloom?: { intensity: number; luminanceThreshold: number; luminanceSmoothing: number }
  vignette?: { offset: number; darkness: number }
  noise?: { opacity: number }
  chromaticAberration?: { offset: [number, number] }
  depthOfField?: { focusDistance: number; focalLength: number; bokehScale: number }
}

/**
 * PostProcessing - Add visual effects to your 3D scene
 * Provides preset configurations for common looks
 * 
 * Usage:
 * <Canvas>
 *   <YourScene />
 *   <PostProcessing preset="cinematic" />
 * </Canvas>
 */
export default function PostProcessing({ preset = 'default' }: PostProcessingProps) {
  const presets: Record<string, PresetConfig> = {
    default: {
      bloom: { intensity: 0.5, luminanceThreshold: 0.9, luminanceSmoothing: 0.9 },
      vignette: { offset: 0.5, darkness: 0.5 },
      noise: { opacity: 0.02 },
    },
    dramatic: {
      bloom: { intensity: 1.5, luminanceThreshold: 0.3, luminanceSmoothing: 0.7 },
      vignette: { offset: 0.3, darkness: 0.8 },
      noise: { opacity: 0.05 },
      chromaticAberration: { offset: [0.002, 0.002] },
    },
    subtle: {
      bloom: { intensity: 0.2, luminanceThreshold: 0.95, luminanceSmoothing: 0.95 },
      vignette: { offset: 0.7, darkness: 0.3 },
      noise: { opacity: 0.01 },
    },
    cinematic: {
      bloom: { intensity: 0.8, luminanceThreshold: 0.7, luminanceSmoothing: 0.8 },
      depthOfField: { focusDistance: 0, focalLength: 0.02, bokehScale: 2 },
      vignette: { offset: 0.4, darkness: 0.6 },
      chromaticAberration: { offset: [0.001, 0.001] },
    },
    dreamy: {
      bloom: { intensity: 2, luminanceThreshold: 0.2, luminanceSmoothing: 0.5 },
      depthOfField: { focusDistance: 0, focalLength: 0.05, bokehScale: 4 },
      vignette: { offset: 0.6, darkness: 0.4 },
    },
  }

  const config = presets[preset]

  // Build effects array to avoid null children issues with EffectComposer
  const effects: JSX.Element[] = []

  if (config.bloom) {
    effects.push(
      <Bloom
        key="bloom"
        intensity={config.bloom.intensity}
        luminanceThreshold={config.bloom.luminanceThreshold}
        luminanceSmoothing={config.bloom.luminanceSmoothing}
        mipmapBlur
      />
    )
  }

  if (config.depthOfField) {
    effects.push(
      <DepthOfField
        key="dof"
        focusDistance={config.depthOfField.focusDistance}
        focalLength={config.depthOfField.focalLength}
        bokehScale={config.depthOfField.bokehScale}
      />
    )
  }

  if (config.vignette) {
    effects.push(
      <Vignette
        key="vignette"
        offset={config.vignette.offset}
        darkness={config.vignette.darkness}
      />
    )
  }

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const chromaticOffset = useMemo(() => {
    if (config.chromaticAberration) {
      return new Vector2(config.chromaticAberration.offset[0], config.chromaticAberration.offset[1])
    }
    return undefined
  }, [config.chromaticAberration])

  if (config.chromaticAberration && chromaticOffset) {
    effects.push(
      <ChromaticAberration
        key="ca"
        blendFunction={BlendFunction.NORMAL}
        offset={chromaticOffset}
        radialModulation={false}
        modulationOffset={0.15}
      />
    )
  }

  if (config.noise) {
    effects.push(
      <Noise
        key="noise"
        opacity={config.noise.opacity}
        blendFunction={BlendFunction.OVERLAY}
      />
    )
  }

  return <EffectComposer>{effects}</EffectComposer>
}

