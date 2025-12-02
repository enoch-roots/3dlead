'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Text, useGLTF } from '@react-three/drei'
import { Group } from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ProductFeature {
  position: [number, number, number]
  label: string
  color: string
}

interface ScrollZoomProductProps {
  triggerId: string
  features?: ProductFeature[]
}

/**
 * ScrollZoomProduct - Camera zooms into product revealing features
 * Scroll to zoom in and highlight different parts
 * 
 * Perfect for detailed product exploration
 */
export default function ScrollZoomProduct({
  triggerId,
  features = [
    { position: [0, 0.8, 0], label: 'Premium Quality', color: '#00ff00' },
    { position: [-0.7, 0, 0.7], label: 'Ergonomic Design', color: '#0066ff' },
    { position: [0.7, 0, 0.7], label: 'Smart Features', color: '#ff6600' },
    { position: [0, -0.8, 0], label: 'Long Battery', color: '#ff00ff' },
  ],
}: ScrollZoomProductProps) {
  const groupRef = useRef<Group>(null)
  const { camera } = useThree()
  const featureIndexRef = useRef(0)
  const { scene } = useGLTF('/models/puck-web2.glb')

  useEffect(() => {
    if (typeof window === 'undefined') return

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        // Zoom camera based on scroll
        const zoomProgress = self.progress
        camera.position.z = 8 - zoomProgress * 5 // Zoom from 8 to 3
        
        // Calculate which feature to highlight
        const featureIndex = Math.floor(zoomProgress * features.length)
        featureIndexRef.current = Math.min(featureIndex, features.length - 1)
      },
    })

    return () => {
      scrollTrigger.kill()
      camera.position.z = 8 // Reset camera
    }
  }, [triggerId, camera, features.length])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <>
      <Environment preset="city" />

      <group ref={groupRef}>
        {/* Main Product */}
        <primitive 
          object={scene.clone()} 
          scale={2}
          castShadow
        />

        {/* Feature Markers */}
        {features.map((feature, index) => (
          <Float key={index} speed={2 + index * 0.5} floatIntensity={0.5}>
            <group position={feature.position}>
              {/* Marker Sphere */}
              <mesh>
                <sphereGeometry args={[0.15, 16, 16]} />
                <meshStandardMaterial
                  color={feature.color}
                  emissive={feature.color}
                  emissiveIntensity={featureIndexRef.current === index ? 1 : 0.3}
                />
              </mesh>
              
              {/* Label */}
              <Text
                position={[0, 0.3, 0]}
                fontSize={0.15}
                color="#ffffff"
                anchorX="center"
                anchorY="bottom"
              >
                {feature.label}
              </Text>

              {/* Highlight Ring */}
              {featureIndexRef.current === index && (
                <mesh rotation-x={Math.PI / 2}>
                  <torusGeometry args={[0.25, 0.02, 16, 32]} />
                  <meshStandardMaterial
                    color={feature.color}
                    emissive={feature.color}
                    emissiveIntensity={1}
                  />
                </mesh>
              )}
            </group>
          </Float>
        ))}
      </group>

      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[0, 5, 0]} intensity={1} color="#8B5CF6" />
    </>
  )
}

