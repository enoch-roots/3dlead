'use client'

import { Canvas } from '@react-three/fiber'
import CinematicCamera from '@/components/3d/animations/CinematicCamera'
import TimelineAnimation from '@/components/3d/animations/TimelineAnimation'

export default function CinematicScene() {
  return (
    <Canvas shadows gl={{ antialias: true }}>
      {/* Cinematic Camera with Keyframes */}
      <CinematicCamera
        keyframes={[
          { position: [6, 3, 6], lookAt: [0, 1, 0], duration: 4, ease: 'power2.inOut' },
          { position: [-6, 4, 6], lookAt: [0, 1, 0], duration: 4, ease: 'power2.inOut' },
          { position: [0, 6, 10], lookAt: [0, 1, 0], duration: 4, ease: 'power2.inOut' },
          { position: [6, 3, 6], lookAt: [0, 1, 0], duration: 4, ease: 'power2.inOut' },
        ]}
        autoPlay
        loop
      />

      {/* Enhanced Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[0, 5, 0]} intensity={1} color="#ffffff" />
      <spotLight position={[-10, 10, -10]} angle={0.4} intensity={1.2} color="#4F46E5" />
      <spotLight position={[10, 5, 10]} angle={0.4} intensity={1.2} color="#8B5CF6" />

      {/* Main Animated Object - Center */}
      <TimelineAnimation
        steps={[
          { target: 'position', values: { y: 2 }, duration: 2, ease: 'bounce.out' },
          { target: 'rotation', values: { y: Math.PI * 2 }, duration: 4, ease: 'none' },
          { target: 'scale', values: { x: 1.8, y: 1.8, z: 1.8 }, duration: 2, ease: 'elastic.out(1, 0.3)' },
        ]}
        autoPlay
        loop
      >
        <mesh castShadow position={[0, 1, 0]}>
          <dodecahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial
            color="#00ffff"
            emissive="#00ffff"
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </TimelineAnimation>

      {/* Orbiting Spheres */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2
        const radius = 4
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        
        return (
          <TimelineAnimation
            key={i}
            steps={[
              { target: 'position', values: { y: 0.5 + i * 0.2 }, duration: 2 + i * 0.3, ease: 'sine.inOut' },
              { target: 'rotation', values: { x: Math.PI * 2, y: Math.PI * 2 }, duration: 3 + i * 0.2, ease: 'none' },
            ]}
            autoPlay
            loop
          >
            <mesh castShadow position={[x, 0.5, z]}>
              <sphereGeometry args={[0.4, 32, 32]} />
              <meshStandardMaterial
                color={`hsl(${i * 60}, 100%, 60%)`}
                emissive={`hsl(${i * 60}, 100%, 50%)`}
                emissiveIntensity={0.4}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </TimelineAnimation>
        )
      })}

      {/* Animated Cubes - More Visible */}
      {[-4, -2, 0, 2, 4].map((x, i) => (
        <TimelineAnimation
          key={`cube-${i}`}
          steps={[
            { target: 'position', values: { y: 1 + Math.sin(i) }, duration: 2 + i * 0.2, ease: 'power2.inOut' },
            { target: 'rotation', values: { x: Math.PI, y: Math.PI, z: Math.PI }, duration: 3, ease: 'power1.inOut' },
            { target: 'scale', values: { x: 1.3, y: 1.3, z: 1.3 }, duration: 1.5, ease: 'back.inOut(2)' },
          ]}
          autoPlay
          loop
        >
          <mesh castShadow position={[x, 0, -5]}>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial
              color={i === 0 ? '#ff0066' : i === 1 ? '#ff6600' : i === 2 ? '#ffff00' : i === 3 ? '#00ff66' : '#0066ff'}
              emissive={i === 0 ? '#ff0066' : i === 1 ? '#ff6600' : i === 2 ? '#ffff00' : i === 3 ? '#00ff66' : '#0066ff'}
              emissiveIntensity={0.3}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        </TimelineAnimation>
      ))}

      {/* Floating Rings */}
      {[0, 1, 2].map((i) => (
        <TimelineAnimation
          key={`ring-${i}`}
          steps={[
            { target: 'position', values: { y: 2 + i * 0.5 }, duration: 3 + i * 0.5, ease: 'sine.inOut' },
            { target: 'rotation', values: { z: Math.PI * 2 }, duration: 4 - i * 0.5, ease: 'none' },
            { target: 'scale', values: { x: 1.5 - i * 0.2, y: 1.5 - i * 0.2, z: 1.5 - i * 0.2 }, duration: 2, ease: 'power2.inOut' },
          ]}
          autoPlay
          loop
        >
          <mesh position={[0, 2, 0]} rotation-x={Math.PI / 2}>
            <torusGeometry args={[2 - i * 0.5, 0.1, 16, 100]} />
            <meshStandardMaterial
              color={i === 0 ? '#8B5CF6' : i === 1 ? '#A78BFA' : '#C4B5FD'}
              emissive={i === 0 ? '#8B5CF6' : i === 1 ? '#A78BFA' : '#C4B5FD'}
              emissiveIntensity={0.4}
              metalness={0.9}
              roughness={0.1}
              transparent
              opacity={0.8}
            />
          </mesh>
        </TimelineAnimation>
      ))}

      {/* Ground Plane - Lighter */}
      <mesh rotation-x={-Math.PI * 0.5} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Background Glow */}
      <mesh position={[0, 0, -10]}>
        <planeGeometry args={[20, 20]} />
        <meshBasicMaterial color="#1a0033" />
      </mesh>
    </Canvas>
  )
}

