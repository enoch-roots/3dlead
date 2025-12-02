'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { ShaderMaterial } from 'three'
import * as THREE from 'three'

/**
 * HolographicMaterial - Futuristic holographic shader
 */
export function HolographicMaterial() {
  const materialRef = useRef<ShaderMaterial>(null)

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <shaderMaterial
      ref={materialRef}
      transparent
      side={THREE.DoubleSide}
      uniforms={{
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color('#00ffff') },
        uColor2: { value: new THREE.Color('#ff00ff') },
      }}
      vertexShader={`
        varying vec2 vUv;
        varying vec3 vPosition;
        varying vec3 vNormal;
        
        void main() {
          vUv = uv;
          vPosition = position;
          vNormal = normal;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `}
      fragmentShader={`
        uniform float uTime;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        
        varying vec2 vUv;
        varying vec3 vPosition;
        varying vec3 vNormal;
        
        void main() {
          // Fresnel effect
          vec3 viewDirection = normalize(cameraPosition - vPosition);
          float fresnel = pow(1.0 - dot(viewDirection, vNormal), 3.0);
          
          // Animated stripes
          float stripes = sin(vUv.y * 20.0 + uTime * 2.0);
          stripes = smoothstep(0.0, 0.5, stripes);
          
          // Color mixing
          vec3 color = mix(uColor1, uColor2, vUv.y);
          color = mix(color, vec3(1.0), stripes * 0.3);
          color = mix(color, vec3(1.0), fresnel);
          
          // Opacity
          float alpha = fresnel * 0.8 + 0.2;
          
          gl_FragColor = vec4(color, alpha);
        }
      `}
    />
  )
}

/**
 * WaveMaterial - Animated wave distortion shader
 */
export function WaveMaterial() {
  const materialRef = useRef<ShaderMaterial>(null)

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <shaderMaterial
      ref={materialRef}
      uniforms={{
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#4F46E5') },
        uAmplitude: { value: 0.3 },
        uFrequency: { value: 2.0 },
      }}
      vertexShader={`
        uniform float uTime;
        uniform float uAmplitude;
        uniform float uFrequency;
        
        varying vec2 vUv;
        varying float vElevation;
        
        void main() {
          vUv = uv;
          
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          
          // Wave effect
          float elevation = sin(modelPosition.x * uFrequency + uTime) * 
                           sin(modelPosition.z * uFrequency + uTime) * 
                           uAmplitude;
          
          modelPosition.y += elevation;
          vElevation = elevation;
          
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectedPosition = projectionMatrix * viewPosition;
          
          gl_Position = projectedPosition;
        }
      `}
      fragmentShader={`
        uniform vec3 uColor;
        
        varying vec2 vUv;
        varying float vElevation;
        
        void main() {
          vec3 color = uColor;
          color = mix(color, vec3(1.0), vElevation * 2.0);
          
          gl_FragColor = vec4(color, 1.0);
        }
      `}
    />
  )
}

/**
 * GlitchMaterial - Digital glitch effect shader
 */
export function GlitchMaterial() {
  const materialRef = useRef<ShaderMaterial>(null)

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <shaderMaterial
      ref={materialRef}
      uniforms={{
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#00ff00') },
      }}
      vertexShader={`
        varying vec2 vUv;
        
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `}
      fragmentShader={`
        uniform float uTime;
        uniform vec3 uColor;
        
        varying vec2 vUv;
        
        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Glitch offset
          float glitchStrength = step(0.98, random(vec2(uTime * 0.5, floor(uv.y * 10.0))));
          uv.x += (random(vec2(uTime, uv.y)) - 0.5) * glitchStrength * 0.1;
          
          // Color separation
          vec3 color = uColor;
          color.r = uColor.r * step(0.5, random(vec2(uTime, uv.y)));
          color.g = uColor.g * (1.0 - glitchStrength * 0.5);
          color.b = uColor.b * step(0.3, random(vec2(uTime * 2.0, uv.x)));
          
          // Scanlines
          float scanline = sin(uv.y * 500.0 + uTime * 10.0) * 0.1;
          color += scanline;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `}
    />
  )
}

