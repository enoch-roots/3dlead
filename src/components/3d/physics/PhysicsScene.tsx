'use client'

import { Canvas } from '@react-three/fiber'
import { Physics, RigidBody, CuboidCollider } from '@react-three/rapier'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Suspense } from 'react'

interface PhysicsSceneProps {
  children?: React.ReactNode
  gravity?: [number, number, number]
  debug?: boolean
}

/**
 * PhysicsScene - Scene with Rapier physics enabled
 * Objects inside will have realistic physics interactions
 * 
 * Usage:
 * <PhysicsScene gravity={[0, -9.81, 0]}>
 *   <PhysicsBox position={[0, 5, 0]} />
 * </PhysicsScene>
 */
export default function PhysicsScene({
  children,
  gravity = [0, -9.81, 0],
  debug = false,
}: PhysicsSceneProps) {
  return (
    <Canvas
      shadows
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <PerspectiveCamera makeDefault position={[5, 5, 5]} fov={75} />
      <OrbitControls enableDamping dampingFactor={0.05} />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Physics World */}
      <Suspense fallback={null}>
        <Physics gravity={gravity} debug={debug}>
          {children}

          {/* Ground Plane */}
          <RigidBody type="fixed" colliders="cuboid">
            <mesh receiveShadow position={[0, -0.5, 0]}>
              <boxGeometry args={[20, 1, 20]} />
              <meshStandardMaterial color="#808080" />
            </mesh>
          </RigidBody>
        </Physics>
      </Suspense>
    </Canvas>
  )
}

