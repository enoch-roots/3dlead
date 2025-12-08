"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { Group, PointLight, Object3D, Mesh, MeshStandardMaterial } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollMorphPuckAssemblyProps {
  triggerId: string;
}

/**
 * ScrollMorphPuckAssembly - Puck pieces assemble/disassemble around speaker
 * Speaker vibrates when enclosed, moves down with scroll to stay visible
 */
export default function ScrollMorphPuckAssembly({
  triggerId,
}: ScrollMorphPuckAssemblyProps) {
  const baseRef = useRef<Group>(null);
  const capRef = useRef<Group>(null);
  const speakerRef = useRef<Group>(null);
  const groupRef = useRef<Group>(null);
  const progressRef = useRef(0);
  const visibilityRef = useRef(0); // 0 = hidden, 1 = fully visible
  const light1Ref = useRef<PointLight>(null);
  const light2Ref = useRef<PointLight>(null);

  const { camera } = useThree();
  const baseModel = useGLTF("/models/puck-base.glb");
  const capModel = useGLTF("/models/puck-cap.glb");
  const speakerModel = useGLTF("/models/speaker.glb");

  // Track scroll-based Y offset for keeping model visible
  const scrollYOffsetRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const triggers: ScrollTrigger[] = [];

    // Visibility trigger - fade in as section approaches
    const visibilityTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: "top 90%", // Start fading in when section is 90% down viewport
      end: "top 50%", // Fully visible when section is at 50%
      scrub: 0.5,
      onUpdate: (self) => {
        visibilityRef.current = self.progress;
      },
    });
    triggers.push(visibilityTrigger);

    // Main animation trigger
    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        progressRef.current = progress;

        // Move the entire scene down as user scrolls to keep it visible
        // This compensates for the sticky container staying at top while content scrolls
        scrollYOffsetRef.current = -progress * 1.5; // Balanced multiplier for smooth tracking

        // Camera zoom
        camera.position.z = 8 - progress * 3;

        // Assembly animation: open (0) → closed (1)
        // Reverse the logic so scroll down = close
        const closeAmount = progress;
        const openDistance = 2.5; // Distance pieces travel

        // Base moves UP to close (starts below)
        if (baseRef.current) {
          baseRef.current.position.y = -openDistance * (1 - closeAmount);
        }

        // Cap moves DOWN to close (starts above)
        if (capRef.current) {
          capRef.current.position.y = openDistance * (1 - closeAmount);
        }

        // Lighting intensity (scaled by visibility)
        const vis = visibilityRef.current;
        if (light1Ref.current) {
          light1Ref.current.intensity = (1 + progress * 4) * vis;
        }
        if (light2Ref.current) {
          light2Ref.current.intensity = (0.5 + progress * 3) * vis;
        }

        // Material glow
        const updateMaterials = (ref: React.RefObject<Group>) => {
          if (ref.current) {
            ref.current.traverse((child: Object3D) => {
              if ((child as Mesh).isMesh) {
                const mesh = child as Mesh;
                const mat = mesh.material as MeshStandardMaterial;
                if (mat && mat.emissiveIntensity !== undefined) {
                  mat.emissiveIntensity = (0.1 + progress * 0.6) * vis;
                  mat.opacity = vis;
                  mat.transparent = true;
                }
              }
            });
          }
        };
        updateMaterials(baseRef);
        updateMaterials(capRef);
        updateMaterials(speakerRef);
      },
    });
    triggers.push(scrollTrigger);

    return () => {
      triggers.forEach((t) => t.kill());
      camera.position.z = 8;
    };
  }, [triggerId, camera]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const progress = progressRef.current;
    const closed = progress; // Now 1 when closed, 0 when open
    const scrollOffset = scrollYOffsetRef.current;
    const visibility = visibilityRef.current;

    // Hide entirely when not visible
    if (groupRef.current) {
      groupRef.current.visible = visibility > 0.01;

      // Scale based on visibility for smooth fade in
      const visScale = visibility;
      groupRef.current.scale.setScalar(2 * visScale);
    }

    // Rotate entire assembly and apply scroll offset
    if (groupRef.current && visibility > 0.01) {
      groupRef.current.rotation.y = time * (0.3 + progress * 0.5);

      // When fully closed, the whole puck vibrates
      if (closed > 0.9) {
        const thumpFreq = 10;
        const intensity = (closed - 0.9) * 10; // Ramps up in last 10%
        const thump = Math.sin(time * thumpFreq) * intensity * 0.08;
        groupRef.current.position.y = scrollOffset + thump;

        const shake = Math.sin(time * 30) * intensity * 0.02;
        groupRef.current.position.x = shake;
        groupRef.current.rotation.z = Math.sin(time * 20) * intensity * 0.02;
      } else {
        // Apply scroll offset to keep model visible while scrolling
        groupRef.current.position.y = scrollOffset;
        groupRef.current.position.x = 0;
        groupRef.current.rotation.z = 0;
      }
    }

    // Speaker - minimal vibration only when not fully enclosed
    if (speakerRef.current) {
      if (closed < 0.9) {
        // Very subtle vibration when visible
        const subtleVibe = Math.sin(time * 8) * 0.02;
        speakerRef.current.position.y = subtleVibe;
      } else {
        // Reset when enclosed (will move with groupRef)
        speakerRef.current.position.y = 0;
      }
    }

    // Animate lights
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.6) * 6;
      light1Ref.current.position.z = Math.sin(time * 0.6) * 6;
    }
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.8 + Math.PI) * 5;
      light2Ref.current.position.z = Math.sin(time * 0.8 + Math.PI) * 5;
    }
  });

  return (
    <>
      <Environment preset="city" />

      <group ref={groupRef}>
        {/* Puck Base - FLIPPED 180 degrees */}
        <group ref={baseRef} rotation-x={Math.PI}>
          <primitive
            object={baseModel.scene.clone()}
            scale={2}
            castShadow
            receiveShadow
          />
        </group>

        {/* Speaker (center) - stays mostly still */}
        <group ref={speakerRef}>
          <primitive
            object={speakerModel.scene.clone()}
            scale={2}
            castShadow
            receiveShadow
          />
        </group>

        {/* Puck Cap */}
        <group ref={capRef}>
          <primitive
            object={capModel.scene.clone()}
            scale={2}
            castShadow
            receiveShadow
          />
        </group>
      </group>

      {/* Enhanced Lighting - scaled by visibility */}
      <ambientLight intensity={0.4 * visibilityRef.current} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.2 * visibilityRef.current}
        castShadow
      />

      <pointLight
        ref={light1Ref}
        position={[6, 4, 0]}
        intensity={1}
        color="#4F46E5"
      />
      <pointLight
        ref={light2Ref}
        position={[-5, 4, 0]}
        intensity={0.5}
        color="#8B5CF6"
      />

      <spotLight
        position={[0, 8, 0]}
        angle={0.5}
        penumbra={1}
        intensity={2 + progressRef.current * 2}
        castShadow
      />

      {/* Ground shadow */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -3, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <shadowMaterial opacity={0.3} />
      </mesh>
    </>
  );
}
