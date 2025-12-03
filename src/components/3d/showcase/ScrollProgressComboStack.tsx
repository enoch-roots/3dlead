"use client";

import { useRef, useEffect, useMemo, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { Perf } from "r3f-perf";
import * as THREE from "three";
import {
  Group,
  PointLight,
  Color,
  DirectionalLight,
  SpotLight,
  AmbientLight,
  BufferGeometry,
  Float32BufferAttribute,
  Points,
  PointsMaterial,
  AdditiveBlending,
  Object3D,
  Mesh,
  Material,
} from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Floating dust particles component - concentrated around blanket with front/back layers
function DustParticles({ opacity = 1 }: { opacity: number }) {
  const frontPointsRef = useRef<Points>(null);
  const backPointsRef = useRef<Points>(null);
  const ambientPointsRef = useRef<Points>(null);

  // Concentrated particles around the blanket (front layer - in front of blanket)
  const frontCount = 150;
  const { frontPositions, frontVelocities } = useMemo(() => {
    const positions = new Float32Array(frontCount * 3);
    const velocities = new Float32Array(frontCount * 3);

    for (let i = 0; i < frontCount; i++) {
      // Concentrated around center where blanket is, in FRONT (positive z)
      positions[i * 3] = (Math.random() - 0.5) * 8; // x: around center
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6; // y: around blanket height
      positions[i * 3 + 2] = Math.random() * 4 + 2; // z: 2 to 6 (in front)

      velocities[i * 3] = (Math.random() - 0.5) * 0.003;
      velocities[i * 3 + 1] = Math.random() * 0.004 + 0.001;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return { frontPositions: positions, frontVelocities: velocities };
  }, []);

  // Concentrated particles around the blanket (back layer - behind blanket)
  const backCount = 150;
  const { backPositions, backVelocities } = useMemo(() => {
    const positions = new Float32Array(backCount * 3);
    const velocities = new Float32Array(backCount * 3);

    for (let i = 0; i < backCount; i++) {
      // Concentrated around center where blanket is, BEHIND (negative z)
      positions[i * 3] = (Math.random() - 0.5) * 10; // x: around center
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8; // y: around blanket height
      positions[i * 3 + 2] = -Math.random() * 5 - 1; // z: -1 to -6 (behind)

      velocities[i * 3] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 1] = Math.random() * 0.003 + 0.001;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.001;
    }
    return { backPositions: positions, backVelocities: velocities };
  }, []);

  // Ambient particles spread around the scene
  const ambientCount = 200;
  const { ambientPositions, ambientVelocities } = useMemo(() => {
    const positions = new Float32Array(ambientCount * 3);
    const velocities = new Float32Array(ambientCount * 3);

    for (let i = 0; i < ambientCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      velocities[i * 3] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 1] = Math.random() * 0.003 + 0.0005;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return { ambientPositions: positions, ambientVelocities: velocities };
  }, []);

  useFrame(() => {
    // Animate front particles
    if (frontPointsRef.current) {
      const posArray = frontPointsRef.current.geometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < frontCount; i++) {
        posArray[i * 3] += frontVelocities[i * 3];
        posArray[i * 3 + 1] += frontVelocities[i * 3 + 1];
        posArray[i * 3 + 2] += frontVelocities[i * 3 + 2];
        if (posArray[i * 3 + 1] > 5) posArray[i * 3 + 1] = -5;
        if (posArray[i * 3 + 2] > 7) posArray[i * 3 + 2] = 2;
      }
      frontPointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Animate back particles
    if (backPointsRef.current) {
      const posArray = backPointsRef.current.geometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < backCount; i++) {
        posArray[i * 3] += backVelocities[i * 3];
        posArray[i * 3 + 1] += backVelocities[i * 3 + 1];
        posArray[i * 3 + 2] += backVelocities[i * 3 + 2];
        if (posArray[i * 3 + 1] > 6) posArray[i * 3 + 1] = -6;
      }
      backPointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Animate ambient particles
    if (ambientPointsRef.current) {
      const posArray = ambientPointsRef.current.geometry.attributes.position
        .array as Float32Array;
      for (let i = 0; i < ambientCount; i++) {
        posArray[i * 3] += ambientVelocities[i * 3];
        posArray[i * 3 + 1] += ambientVelocities[i * 3 + 1];
        posArray[i * 3 + 2] += ambientVelocities[i * 3 + 2];
        if (posArray[i * 3 + 1] > 10) posArray[i * 3 + 1] = -10;
        if (Math.abs(posArray[i * 3]) > 15)
          posArray[i * 3] = (Math.random() - 0.5) * 25;
      }
      ambientPointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const frontGeometry = useMemo(() => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(frontPositions, 3));
    return geo;
  }, [frontPositions]);

  const backGeometry = useMemo(() => {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(backPositions, 3));
    return geo;
  }, [backPositions]);

  const ambientGeometry = useMemo(() => {
    const geo = new BufferGeometry();
    geo.setAttribute(
      "position",
      new Float32BufferAttribute(ambientPositions, 3)
    );
    return geo;
  }, [ambientPositions]);

  // Front particles - brighter, larger (closer to camera)
  const frontMaterial = useMemo(() => {
    return new PointsMaterial({
      size: 0.07,
      color: new Color("#fffef0"),
      transparent: true,
      opacity: opacity * 0.7,
      blending: AdditiveBlending,
      depthWrite: false,
    });
  }, [opacity]);

  // Back particles - slightly dimmer (further from camera, behind blanket)
  const backMaterial = useMemo(() => {
    return new PointsMaterial({
      size: 0.04,
      color: new Color("#fff8e0"),
      transparent: true,
      opacity: opacity * 0.4,
      blending: AdditiveBlending,
      depthWrite: false,
    });
  }, [opacity]);

  // Ambient particles - subtle background dust
  const ambientMaterial = useMemo(() => {
    return new PointsMaterial({
      size: 0.04,
      color: new Color("#fffef0"),
      transparent: true,
      opacity: opacity * 0.5,
      blending: AdditiveBlending,
      depthWrite: false,
    });
  }, [opacity]);

  // Update material opacities
  useFrame(() => {
    if (frontMaterial) frontMaterial.opacity = opacity * 0.7;
    if (backMaterial) backMaterial.opacity = opacity * 0.4;
    if (ambientMaterial) ambientMaterial.opacity = opacity * 0.5;
  });

  return (
    <>
      <points
        ref={backPointsRef}
        geometry={backGeometry}
        material={backMaterial}
      />
      <points
        ref={ambientPointsRef}
        geometry={ambientGeometry}
        material={ambientMaterial}
      />
      <points
        ref={frontPointsRef}
        geometry={frontGeometry}
        material={frontMaterial}
      />
    </>
  );
}

interface ScrollProgressComboStackProps {
  triggerId: string;
  onProgressChange?: (progress: number, stage: number) => void;
  stages?: string[];
}

/**
 * ScrollProgressComboStack - Puck assembly then Blanket stack
 * 6 Steps: Puck Base → Speaker → Cap → Liner (puck shrinks) → Comforter → Cover
 */
export default function ScrollProgressComboStack({
  triggerId,
  onProgressChange,
  stages = [
    "Puck Base",
    "Add Speaker",
    "Seal Puck",
    "Liner Layer",
    "Add Comforter",
    "Add Cover",
  ],
}: ScrollProgressComboStackProps) {
  // Puck refs
  const puckBaseRef = useRef<Group>(null);
  const speakerRef = useRef<Group>(null);
  const puckCapRef = useRef<Group>(null);
  const puckGroupRef = useRef<Group>(null);

  // Blanket refs
  const linerRef = useRef<Group>(null);
  const comforterRef = useRef<Group>(null);
  const coverRef = useRef<Group>(null);
  const blanketGroupRef = useRef<Group>(null);

  const mainGroupRef = useRef<Group>(null);
  const progressRef = useRef(0);
  const forestProgressRef = useRef(0); // Track forest fade-in progress
  const [forestOpacity, setForestOpacity] = useState(0); // For reactive particle opacity
  const light1Ref = useRef<PointLight>(null);
  const light2Ref = useRef<PointLight>(null);
  const sunLightRef = useRef<DirectionalLight>(null);
  const rimLightRef = useRef<SpotLight>(null);
  const ambientRef = useRef<AmbientLight>(null);
  const fillLightRef = useRef<PointLight>(null);
  const topSpotRef = useRef<SpotLight>(null);
  const keyLightRef = useRef<DirectionalLight>(null);
  const shadowMaterialRef = useRef<THREE.ShadowMaterial>(null);
  const frontLightRef = useRef<SpotLight>(null); // For when blanket faces user

  const { camera } = useThree();

  // Puck models
  const puckBaseModel = useGLTF("/models/puck-base.glb");
  const puckCapModel = useGLTF("/models/puck-cap.glb");
  const speakerModel = useGLTF("/models/speaker.glb");

  // Blanket models
  const linerModel = useGLTF("/models/liner-stack.glb");
  const comforterModel = useGLTF("/models/comforter-stack.glb");
  const coverModel = useGLTF("/models/cover-stack.glb");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerId,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        progressRef.current = progress;

        // Forest fades in from 50% to 100% (blanket phase)
        const forestProgress = Math.max(
          0,
          Math.min(1, (progress * 100 - 50) / 50)
        );
        forestProgressRef.current = forestProgress;
        setForestOpacity(forestProgress); // Update state for particle rendering

        // Scale progress so stages complete at 90%, leaving 90-100% for flip
        const stageEndProgress = 0.9; // Stages complete here
        const stageProgress = Math.min(progress / stageEndProgress, 1); // 0-1 for stages

        const stageIndex = Math.min(
          Math.floor(stageProgress * stages.length),
          stages.length - 1
        );

        if (onProgressChange) {
          // Report stage progress (0-100%) not raw scroll progress
          // Stages complete at 100%, flip animation happens after
          const displayProgress = Math.min(
            Math.round(stageProgress * 100),
            100
          );
          onProgressChange(displayProgress, stageIndex);
        }

        // Camera - centered view with subtle zoom during forest reveal
        camera.position.z = 12 - forestProgress * 1.5; // Slight zoom in
        camera.position.y = 2 + forestProgress * 0.3; // Slight lift
        camera.position.x = 0;

        // 6 stages, each ~15% (90% total), flip animation at 90-100%
        // Stage 0 (0-15%): Puck base appears
        // Stage 1 (15-30%): Speaker descends into base
        // Stage 2 (30-45%): Cap seals puck
        // Stage 3 (45-60%): Puck shrinks, liner fades in
        // Stage 4 (60-75%): Comforter covers liner
        // Stage 5 (75-90%): Cover completes stack
        // Flip (90-100%): Blanket rises to face user

        const step = stageEndProgress / 6; // ~0.15 per stage
        const stage0 = Math.min(progress / step, 1);
        const stage1 = Math.min(Math.max((progress - step) / step, 0), 1);
        const stage2 = Math.min(Math.max((progress - step * 2) / step, 0), 1);
        const stage3 = Math.min(Math.max((progress - step * 3) / step, 0), 1);
        const stage4 = Math.min(Math.max((progress - step * 4) / step, 0), 1);
        const stage5 = Math.min(Math.max((progress - step * 5) / step, 0), 1);

        // === PUCK ASSEMBLY (Stages 0-2) ===

        // Puck base - always visible at start, fades during stage 3
        if (puckBaseRef.current) {
          puckBaseRef.current.visible = stage3 < 0.6; // Hide when puck fades out
          puckBaseRef.current.traverse((child: Object3D) => {
            if ((child as Mesh).isMesh && (child as Mesh).material) {
              const mesh = child as Mesh;
              const mat = mesh.material as Material & {
                transparent: boolean;
                opacity: number;
              };
              mat.transparent = true;
              // Start fully visible, fade based on stage0, then fade out in stage3
              const baseOpacity =
                stage3 > 0
                  ? Math.max(0, 1 - (stage3 - 0.85) * 6.67)
                  : Math.max(0.3, stage0);
              mat.opacity = baseOpacity;
            }
          });
          puckBaseRef.current.position.y = -2 + stage0 * 2;
        }

        // Speaker - descends into position
        if (speakerRef.current) {
          speakerRef.current.visible = stage1 > 0;
          speakerRef.current.traverse((child: Object3D) => {
            if ((child as Mesh).isMesh && (child as Mesh).material) {
              const mat = (child as Mesh).material as Material & {
                transparent: boolean;
                opacity: number;
              };
              mat.transparent = true;
              mat.opacity = stage3 < 1 ? stage1 : 1 - stage3;
            }
          });
          speakerRef.current.position.y = 4 - stage1 * 3.95; // Stop at 0.05 for tighter fit
        }

        // Puck cap - descends to seal (stops at top of base to sandwich speaker)
        if (puckCapRef.current) {
          puckCapRef.current.visible = stage2 > 0;
          puckCapRef.current.traverse((child: Object3D) => {
            if ((child as Mesh).isMesh && (child as Mesh).material) {
              const mat = (child as Mesh).material as Material & {
                transparent: boolean;
                opacity: number;
              };
              mat.transparent = true;
              mat.opacity = stage3 < 1 ? stage2 : 1 - stage3;
            }
          });
          puckCapRef.current.position.y = 6 - stage2 * 5.9; // Stop at 0.1 to rest on top of base
        }

        // Puck group - shrinks during stage 3 (reaches smallest by 70%)
        if (puckGroupRef.current) {
          const shrinkProgress = Math.min(stage3 / 0.7, 1); // Fully shrunk by 70% of stage 3
          const puckScale = 1 - shrinkProgress * 0.96875; // Shrinks to ~3% of original
          puckGroupRef.current.scale.set(puckScale, puckScale, puckScale);

          // Move puck in arc to meet liner at center
          // Arc: dips down to meet liner then rises with it to center
          puckGroupRef.current.position.y = -Math.sin(stage3 * Math.PI) * 1.5;

          // Start fading earlier (stage3 > 0.6), then rapid fade
          const puckOpacity = stage3 > 0.6 ? 1 - (stage3 - 0.6) * 15.0 : 1; // Fade out by 0.6-1.0
          puckGroupRef.current.traverse((child: Object3D) => {
            if ((child as Mesh).isMesh && (child as Mesh).material) {
              const mat = (child as Mesh).material as Material & {
                transparent: boolean;
                opacity: number;
              };
              mat.transparent = true;
              mat.opacity = Math.max(0, puckOpacity);
            }
          });
        }

        // === BLANKET STACK (Stages 3-5) ===

        // Liner - fades in as puck shrinks, fully visible when puck crosses threshold
        if (linerRef.current) {
          // Liner opacity: 0 initially, fully visible (1) when stage3 > 0.8
          const linerOpacity = stage3 > 0.8 ? 1 : stage3 * 1.25;
          linerRef.current.traverse((child: Object3D) => {
            if ((child as Mesh).isMesh && (child as Mesh).material) {
              const mat = (child as Mesh).material as Material & {
                transparent: boolean;
                opacity: number;
              };
              mat.transparent = true;
              mat.opacity = Math.min(1, linerOpacity);
            }
          });
          linerRef.current.position.y = -3 + stage3 * 3;
          // Hide liner completely at start (before stage 3)
          linerRef.current.visible = stage3 > 0;
        }

        // Comforter - descends during stage 4
        if (comforterRef.current) {
          comforterRef.current.traverse((child: Object3D) => {
            if ((child as Mesh).isMesh && (child as Mesh).material) {
              const mat = (child as Mesh).material as Material & {
                transparent: boolean;
                opacity: number;
              };
              mat.transparent = true;
              mat.opacity = stage4;
            }
          });
          comforterRef.current.position.y = 6 - stage4 * 6;
          // Hide comforter completely until stage 4
          comforterRef.current.visible = stage4 > 0;
        }

        // Cover - descends during stage 5
        if (coverRef.current) {
          coverRef.current.traverse((child: Object3D) => {
            if ((child as Mesh).isMesh && (child as Mesh).material) {
              const mat = (child as Mesh).material as Material & {
                transparent: boolean;
                opacity: number;
              };
              mat.transparent = true;
              mat.opacity = stage5;
            }
          });
          coverRef.current.position.y = 8 - stage5 * 8;
          // Hide cover completely until stage 5
          coverRef.current.visible = stage5 > 0;
        }
      },
    });

    return () => {
      scrollTrigger.kill();
      camera.position.z = 12;
      camera.position.y = 2;
    };
  }, [triggerId, stages.length, camera, onProgressChange]);

  // Set initial visibility - only puck base visible at start
  useEffect(() => {
    if (speakerRef.current) speakerRef.current.visible = false;
    if (puckCapRef.current) puckCapRef.current.visible = false;
    if (linerRef.current) linerRef.current.visible = false;
    if (comforterRef.current) comforterRef.current.visible = false;
    if (coverRef.current) coverRef.current.visible = false;
    // Puck base stays visible
    if (puckBaseRef.current) {
      puckBaseRef.current.visible = true;
      puckBaseRef.current.position.y = -2; // Starting position
    }

    // Make puck pieces matte black, speaker silver
    const blackColor = new Color("#1a1a1a");
    const silverColor = new Color("#c0c0c0");

    const setMatteBlack = (group: Group | null) => {
      if (!group) return;
      group.traverse((child: Object3D) => {
        if ((child as Mesh).isMesh) {
          const mesh = child as Mesh;
          if (mesh.material) {
            const mat = mesh.material as Material & {
              color?: Color;
              roughness?: number;
              metalness?: number;
            };
            if (mat.color) mat.color = blackColor;
            if (mat.roughness !== undefined) mat.roughness = 0.9; // Very rough = matte
            if (mat.metalness !== undefined) mat.metalness = 0.1; // Low metalness = less reflective
          }
        }
      });
    };

    const setSilver = (group: Group | null) => {
      if (!group) return;
      group.traverse((child: Object3D) => {
        if ((child as Mesh).isMesh) {
          const mesh = child as Mesh;
          if (mesh.material) {
            const mat = mesh.material as Material & { color?: Color };
            if (mat.color) mat.color = silverColor;
          }
        }
      });
    };

    setMatteBlack(puckBaseRef.current);
    setMatteBlack(puckCapRef.current);
    setSilver(speakerRef.current);
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const progress = progressRef.current;
    const forestProgress = forestProgressRef.current;

    // Stages complete at 90%, leaving 90-100% for flip animation
    const stageEndProgress = 0.9;
    const step = stageEndProgress / 6; // ~0.15 per stage

    // Calculate stage 3 progress
    const stage3 = Math.min(Math.max((progress - step * 3) / step, 0), 1);

    // Puck spins - slow and steady, slightly faster when moving down
    if (puckGroupRef.current) {
      const puckSpinSpeed = stage3 > 0 ? 0.08 + stage3 * 0.15 : 0.08; // Gentle spin
      puckGroupRef.current.rotation.y = time * puckSpinSpeed;
    }

    // Blanket starts showing side view, then begins spinning at 63% of stage 3
    // With compressed stages: 63% of stage 3 = ~54% total progress
    const spinStartProgress = step * 3 + 0.63 * step; // When to start spinning
    // Final presentation starts at 90% progress (after all stages complete)
    // Flip is controlled by scroll - 90% to 100% = full flip
    const finalPresentationStart = 0.9;
    const finalProgress = Math.max(
      0,
      (progress - finalPresentationStart) / (1 - finalPresentationStart)
    );
    const isFullyPresented = finalProgress >= 0.95;

    if (blanketGroupRef.current) {
      const sideViewAngle = Math.PI / 2; // 90 degrees - side view

      if (progress >= finalPresentationStart) {
        // Final presentation: rise up and face the user
        // Stop spinning and transition to facing user (toward camera at z+)
        const targetYRotation = 0; // Face the camera (0 rotation = facing forward)
        const currentSpinY =
          sideViewAngle + (finalPresentationStart - spinStartProgress) * 15;

        // Normalize current spin to find shortest path to target
        const normalizedCurrentY = currentSpinY % (Math.PI * 2);

        // Smoothly transition Y rotation to face user
        blanketGroupRef.current.rotation.y =
          normalizedCurrentY * (1 - finalProgress) +
          targetYRotation * finalProgress;

        // Tilt up to face user (X rotation) - bottom becomes top
        blanketGroupRef.current.rotation.x = (Math.PI / 2.5) * finalProgress;

        // Rise up base position
        const baseY = finalProgress * 1.5;

        // Mysterious hovering bob when fully presented
        if (isFullyPresented) {
          const bobSpeed1 = time * 0.7;
          const bobSpeed2 = time * 1.1;
          const bobSpeed3 = time * 0.4;

          // Multi-frequency bobbing for mysterious float
          const bob =
            Math.sin(bobSpeed1) * 0.08 +
            Math.sin(bobSpeed2) * 0.04 +
            Math.cos(bobSpeed3) * 0.06;

          blanketGroupRef.current.position.y = baseY + bob;

          // Subtle mysterious rotation sway
          blanketGroupRef.current.rotation.y += Math.sin(time * 0.3) * 0.015;
          blanketGroupRef.current.rotation.z =
            -Math.PI / 12 + Math.sin(time * 0.5) * 0.025;
          blanketGroupRef.current.rotation.x =
            Math.PI / 2.5 + Math.cos(time * 0.4) * 0.015;
        } else {
          blanketGroupRef.current.position.y = baseY;
          // Slight Z tilt for dynamic presentation
          blanketGroupRef.current.rotation.z = (-Math.PI / 12) * finalProgress;
        }
      } else if (progress > spinStartProgress) {
        // Calculate spin based on total progress, continues throughout
        const spinAmount = (progress - spinStartProgress) * 15;
        blanketGroupRef.current.rotation.y = sideViewAngle + spinAmount;

        // Subtle floating motion during forest phase - like a gentle breeze
        if (forestProgress > 0.3) {
          const floatIntensity = (forestProgress - 0.3) * 0.15;
          blanketGroupRef.current.position.y =
            Math.sin(time * 0.8) * floatIntensity;
          blanketGroupRef.current.rotation.x =
            Math.sin(time * 0.5) * floatIntensity * 0.1;
          blanketGroupRef.current.rotation.z =
            Math.cos(time * 0.6) * floatIntensity * 0.05;
        }
      } else {
        // Show side view initially - all elements stay static
        blanketGroupRef.current.rotation.y = sideViewAngle;
      }
    }

    // === DYNAMIC LIGHTING TRANSITION ===
    // Cool studio (puck phase) → Warm natural (forest phase)

    // Stage colors for accent lights
    const stageColors = [
      new Color("#3b82f6"), // Blue - Puck Base
      new Color("#8B5CF6"), // Purple - Speaker
      new Color("#ec4899"), // Pink - Seal Puck
      new Color("#14b8a6"), // Teal - Liner
      new Color("#f97316"), // Orange - Comforter
      new Color("#a855f7"), // Purple - Cover
    ];
    const currentStage = Math.min(Math.floor(progress * 6), 5);
    const currentColor = stageColors[currentStage];

    // Accent light 1 - orbiting, DIMS significantly during forest
    if (light1Ref.current) {
      light1Ref.current.position.x = Math.cos(time * 0.5) * 6;
      light1Ref.current.position.z = Math.sin(time * 0.5) * 6;

      // Blend from stage color to dim warm
      const warmGold = new Color("#ffd700");
      const blendedColor = currentColor
        .clone()
        .lerp(warmGold, forestProgress * 0.6);
      light1Ref.current.color = blendedColor;
      // Dim dramatically - let the sun be the main source
      light1Ref.current.intensity = 3 - forestProgress * 2.5; // Goes from 3 to 0.5
    }

    // Accent light 2 - DIMS during forest to create shadow contrast
    if (light2Ref.current) {
      light2Ref.current.position.x = Math.cos(time * 0.6 + Math.PI) * 5;
      light2Ref.current.position.z = Math.sin(time * 0.6 + Math.PI) * 5;

      // Transition to very dim forest fill
      const teal = new Color("#14b8a6");
      const forestGreen = new Color("#2d4a2d"); // Dark forest shadow color
      light2Ref.current.color = teal.clone().lerp(forestGreen, forestProgress);
      // Reduce significantly to not wash out the shadows
      light2Ref.current.intensity = 2 - forestProgress * 1.5; // Goes from 2 to 0.5
    }

    // Sun light from top-left (matches forest background) - STRONG directional
    if (sunLightRef.current) {
      // Intensify significantly as forest appears - this is the main light source
      sunLightRef.current.intensity = forestProgress * 8; // Much stronger

      // Warm dappled sunlight color
      sunLightRef.current.color = new Color("#ffe8c0");
    }

    // Rim/back light - becomes subtle during forest for shadow contrast
    if (rimLightRef.current) {
      // Reduce intensity during forest - we want shadows, not fill
      rimLightRef.current.intensity = 2 - forestProgress * 1.2; // Goes from 2 to 0.8

      // Transition from cool purple to dark forest shadow
      const coolPurple = new Color("#8B5CF6");
      const forestShadow = new Color("#1a3a1a"); // Very dark forest green
      rimLightRef.current.color = coolPurple.lerp(forestShadow, forestProgress);
    }

    // Ambient light - MUCH darker during forest for dramatic shadows
    if (ambientRef.current) {
      const coolAmbient = new Color("#e0e0ff");
      const warmAmbient = new Color("#4a5d4a"); // Dark forest green-tinted ambient
      ambientRef.current.color = coolAmbient.lerp(warmAmbient, forestProgress);
      // Reduce ambient significantly to let directional light create contrast
      ambientRef.current.intensity = 0.6 - forestProgress * 0.45; // Goes from 0.6 to 0.15
    }

    // Key light - reduce during forest to let sun dominate
    if (keyLightRef.current) {
      keyLightRef.current.intensity = 1.5 - forestProgress * 1.2; // Goes from 1.5 to 0.3
    }

    // Fill light from front - reduce dramatically during forest
    if (fillLightRef.current) {
      fillLightRef.current.intensity = 1.5 - forestProgress * 1.3; // Goes from 1.5 to 0.2
      // Shift to warm forest bounce color
      const white = new Color("#ffffff");
      const forestBounce = new Color("#8b7355");
      fillLightRef.current.color = white.lerp(forestBounce, forestProgress);
    }

    // Top spotlight - reduce during forest
    if (topSpotRef.current) {
      topSpotRef.current.intensity = 3 - forestProgress * 2.5; // Goes from 3 to 0.5
    }

    // Shadow plane opacity - fades in with forest
    if (shadowMaterialRef.current) {
      shadowMaterialRef.current.opacity = forestProgress * 0.5;
    }

    // Front light - activates when blanket faces user
    if (frontLightRef.current) {
      const flipProgress = Math.max(0, (progress - 0.95) / 0.05);
      frontLightRef.current.intensity = flipProgress * 5; // Bright when facing user
    }
  });

  return (
    <>
      <Perf position="top-left" />
      <Environment preset="studio" />

      {/* Atmospheric Effects - appear with forest */}
      <DustParticles opacity={forestOpacity} />

      <group ref={mainGroupRef}>
        {/* Puck Assembly Group - nudged slightly left */}
        <group ref={puckGroupRef} position={[-0.07, 0, -0.07]}>
          {/* Puck Base - flipped */}
          <group ref={puckBaseRef} rotation-x={Math.PI}>
            <primitive
              object={puckBaseModel.scene.clone()}
              scale={2}
              castShadow
            />
          </group>

          {/* Speaker - slightly smaller than puck pieces */}
          <group ref={speakerRef}>
            <primitive
              object={speakerModel.scene.clone()}
              scale={1.85}
              castShadow
            />
          </group>

          {/* Puck Cap */}
          <group ref={puckCapRef}>
            <primitive
              object={puckCapModel.scene.clone()}
              scale={2}
              castShadow
            />
          </group>
        </group>

        {/* Blanket Stack Group */}
        <group ref={blanketGroupRef} scale={1.2}>
          {/* Liner */}
          <group ref={linerRef} position={[0, -3, 0]}>
            <primitive
              object={linerModel.scene.clone()}
              scale={2}
              castShadow
              receiveShadow
            />
          </group>

          {/* Comforter */}
          <group ref={comforterRef} position={[0, 6, 0]}>
            <primitive
              object={comforterModel.scene.clone()}
              scale={2}
              castShadow
              receiveShadow
            />
          </group>

          {/* Cover */}
          <group ref={coverRef} position={[0, 8, 0]}>
            <primitive
              object={coverModel.scene.clone()}
              scale={2}
              castShadow
              receiveShadow
            />
          </group>
        </group>
      </group>

      {/* Shadow receiving plane - fades in with forest */}
      {/* Positioned below and to the right (shadow direction from top-left light) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3, -4, 0]} receiveShadow>
        <planeGeometry args={[25, 25]} />
        <shadowMaterial
          ref={shadowMaterialRef}
          transparent
          opacity={0}
          color="#000000"
        />
      </mesh>

      {/* === LIGHTING SETUP === */}

      {/* Ambient - transitions cool to warm */}
      <ambientLight ref={ambientRef} intensity={0.6} color="#e0e0ff" />

      {/* Main key light - dims during forest phase */}
      <directionalLight
        ref={keyLightRef}
        position={[5, 10, 5]}
        intensity={1.5}
        castShadow
      />

      {/* Sun light from TOP-LEFT (matches forest background) - main forest light */}
      <directionalLight
        ref={sunLightRef}
        position={[-12, 15, 5]}
        intensity={0}
        color="#ffe8c0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0001}
      />

      {/* Accent lights - orbit and transition colors */}
      <pointLight ref={light1Ref} position={[6, 4, 0]} intensity={3} />
      <pointLight
        ref={light2Ref}
        position={[-5, 4, 0]}
        intensity={2}
        color="#14b8a6"
      />

      {/* Rim/back light - creates edge glow */}
      <spotLight
        ref={rimLightRef}
        position={[0, 8, -10]}
        angle={0.8}
        penumbra={1}
        intensity={2}
        color="#8B5CF6"
        target-position={[0, 0, 0]}
      />

      {/* Top spotlight - product highlight, dims during forest */}
      <spotLight
        ref={topSpotRef}
        position={[0, 12, 0]}
        angle={0.6}
        penumbra={1}
        intensity={3}
        castShadow
      />

      {/* Fill light from front - dims during forest for shadow contrast */}
      <pointLight
        ref={fillLightRef}
        position={[0, 2, 8]}
        intensity={1.5}
        color="#ffffff"
      />

      {/* Front spotlight - activates when blanket faces user after flip */}
      <spotLight
        ref={frontLightRef}
        position={[0, 3, 10]}
        angle={0.6}
        penumbra={0.8}
        intensity={0}
        color="#fff5e8"
        target-position={[0, 0, 0]}
      />

      {/* Warm bounce light from below (simulates ground reflection in forest) */}
      <pointLight
        position={[0, -5, 0]}
        intensity={forestOpacity * 1.5}
        color="#8b7355"
      />
    </>
  );
}
