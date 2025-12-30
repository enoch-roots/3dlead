"use client";

import { Canvas } from "@react-three/fiber";
import {
  PerspectiveCamera,
  useGLTF,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import { useRef, Suspense, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, MeshStandardMaterial, Mesh } from "three";

/**
 * Preload a single model during idle time
 * Call this from parent components when appropriate (e.g., section in view)
 */
export function preloadModel(path: string) {
  if (typeof window === "undefined") return;

  if ("requestIdleCallback" in window) {
    requestIdleCallback(() => useGLTF.preload(path), { timeout: 3000 });
  } else {
    setTimeout(() => useGLTF.preload(path), 100);
  }
}

interface ModelProps {
  modelPath: string;
  initialRotation?: [number, number, number];
  spinAxis?: "x" | "y" | "z";
  scale?: number;
  position?: [number, number, number];
  shadowY?: number;
  matteBlack?: boolean;
  lightColor?: string;
  lightIntensity?: number;
}

function Model({
  modelPath,
  initialRotation = [0, 0, 0],
  spinAxis = "y",
  scale = 1.2,
  position = [0, 0, 0],
  matteBlack = false,
}: ModelProps) {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF(modelPath);

  // Clone scene and apply matte black material if needed
  const processedScene = useMemo(() => {
    const clonedScene = scene.clone();

    if (matteBlack) {
      const matteBlackMaterial = new MeshStandardMaterial({
        color: 0x1a1a1a,
        metalness: 0.1,
        roughness: 0.9,
      });

      clonedScene.traverse((child) => {
        if (child instanceof Mesh) {
          child.material = matteBlackMaterial;
        }
      });
    }

    return clonedScene;
  }, [scene, matteBlack]);

  // Auto-rotate the model on the specified axis
  useFrame((state, delta) => {
    if (groupRef.current) {
      const rotationSpeed = delta * 0.5;
      if (spinAxis === "x") {
        groupRef.current.rotation.x += rotationSpeed;
      } else if (spinAxis === "y") {
        groupRef.current.rotation.y += rotationSpeed;
      } else if (spinAxis === "z") {
        groupRef.current.rotation.z += rotationSpeed;
      }
    }
  });

  return (
    <group
      ref={groupRef}
      scale={scale}
      rotation={initialRotation}
      position={position}
    >
      <primitive object={processedScene} />
    </group>
  );
}

export default function ModelViewer({
  modelPath,
  initialRotation,
  spinAxis,
  scale,
  position,
  shadowY = -1.5,
  matteBlack = false,
  lightColor,
  lightIntensity = 1,
}: ModelProps) {
  return (
    <Canvas shadows dpr={[1, 2]} className="w-full h-full">
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />

      {/* Studio Environment for realistic reflections */}
      <Environment preset="studio" environmentIntensity={lightIntensity} />

      <Suspense fallback={null}>
        <group position={[0, 0, 0]}>
          <Model
            modelPath={modelPath}
            initialRotation={initialRotation}
            spinAxis={spinAxis}
            scale={scale}
            position={position}
            matteBlack={matteBlack}
          />
        </group>
      </Suspense>

      {/* Contact Shadow */}
      <ContactShadows
        position={[0, shadowY, 0]}
        opacity={0.5}
        scale={15}
        blur={2.5}
        far={6}
      />

      {/* Three-point lighting setup */}
      {/* Key Light - main light source */}
      <spotLight
        position={[5, 5, 5]}
        angle={0.3}
        penumbra={1}
        intensity={2 * lightIntensity}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        color={lightColor || "#ffffff"}
      />

      {/* Fill Light - softens shadows */}
      <spotLight
        position={[-5, 3, -5]}
        angle={0.4}
        penumbra={1}
        intensity={1 * lightIntensity}
        color={lightColor || "#ffffff"}
      />

      {/* Rim Light - adds depth and separation */}
      <spotLight
        position={[0, 5, -8]}
        angle={0.3}
        penumbra={1}
        intensity={0.8 * lightIntensity}
        color={lightColor || "#6363d8"}
      />

      {/* Ambient light for overall illumination */}
      <ambientLight intensity={0.3 * lightIntensity} />
    </Canvas>
  );
}
