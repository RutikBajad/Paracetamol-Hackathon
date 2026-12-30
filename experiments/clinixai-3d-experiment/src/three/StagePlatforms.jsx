import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import * as THREE from 'three';
import { SHARED_MATERIALS } from './materials';
import { STAGE_Y } from './PersistentCapsules';

/**
 * Kinematic trapdoor/landing platforms for each section.
 * - Stage 0: Invisible/subtle tray inside Hero Medicine Box that drops open on scroll > 0.055.
 * - Stages 1..4: Glass & graphite landing platforms that catch capsules, let them bounce & settle,
 *   and tilt open when scrolling to the next section.
 * - Stage 5: Final Closing CTA podium that holds the capsules in a glowing ring.
 */
export default function StagePlatforms({ scrollProgressRef }) {
  const heroTrayRef = useRef(null);
  const platformRefs = useRef([]);

  useFrame(() => {
    const scroll = scrollProgressRef.current || 0;
    const currentStage =
      scroll < 0.055 ? 0 : Math.min(5, Math.floor((scroll - 0.055) / 0.185) + 1);

    // Hero tray drops away when collision opens the box
    if (heroTrayRef.current) {
      const heroOpen = currentStage >= 1;
      heroTrayRef.current.setNextKinematicTranslation({
        x: heroOpen ? 12 : 0,
        y: heroOpen ? -2 : -0.15,
        z: 0,
      });
    }

    // Stages 1..4 tilt/slide aside once user scrolls past them
    [1, 2, 3, 4].forEach((stageIdx) => {
      const body = platformRefs.current[stageIdx];
      if (!body) return;
      const isPassed = currentStage > stageIdx;
      const targetY = STAGE_Y[stageIdx] - 0.5;
      body.setNextKinematicTranslation({
        x: isPassed ? 14 : 0,
        y: targetY,
        z: 0,
      });
      const q = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(0, 0, isPassed ? -0.45 : 0)
      );
      body.setNextKinematicRotation(q);
    });
  });

  return (
    <group>
      {/* Hero resting tray for capsules */}
      <RigidBody ref={heroTrayRef} type="kinematicPosition" position={[0, -0.15, 0]}>
        <CuboidCollider args={[1.05, 0.08, 0.7]} />
        {/* Low invisible/subtle rim */}
        <CuboidCollider args={[1.1, 0.35, 0.06]} position={[0, 0.3, 0.7]} />
        <CuboidCollider args={[1.1, 0.35, 0.06]} position={[0, 0.3, -0.7]} />
        <CuboidCollider args={[0.06, 0.35, 0.75]} position={[-1.05, 0.3, 0]} />
        <CuboidCollider args={[0.06, 0.35, 0.75]} position={[1.05, 0.3, 0]} />
      </RigidBody>

      {/* Landing Platforms for Stages 1..4 */}
      {[1, 2, 3, 4].map((stageIdx) => {
        const y = STAGE_Y[stageIdx] - 0.5;
        const accentMat =
          stageIdx === 1
            ? SHARED_MATERIALS.tealGlow
            : stageIdx === 2
              ? SHARED_MATERIALS.cyanGlow
              : stageIdx === 3
                ? SHARED_MATERIALS.violetGlow
                : SHARED_MATERIALS.mutedGold;

        return (
          <RigidBody
            key={stageIdx}
            ref={(el) => {
              platformRefs.current[stageIdx] = el;
            }}
            type="kinematicPosition"
            position={[0, y, 0]}
            colliders={false}
          >
            <CuboidCollider args={[3.4, 0.14, 2.4]} />
            {/* Catcher rims so capsules bounce & settle cleanly */}
            <CuboidCollider args={[3.4, 0.45, 0.08]} position={[0, 0.45, 2.35]} />
            <CuboidCollider args={[3.4, 0.45, 0.08]} position={[0, 0.45, -2.35]} />
            <CuboidCollider args={[0.08, 0.45, 2.4]} position={[-3.35, 0.45, 0]} />
            <CuboidCollider args={[0.08, 0.45, 2.4]} position={[3.35, 0.45, 0]} />

            {/* Visual glass & obsidian landing pad */}
            <mesh material={SHARED_MATERIALS.glassPlatform} receiveShadow>
              <boxGeometry args={[6.8, 0.22, 4.8]} />
            </mesh>
            <mesh position={[0, -0.12, 0]} material={SHARED_MATERIALS.obsidian}>
              <boxGeometry args={[6.9, 0.08, 4.9]} />
            </mesh>
            {/* Glowing perimeter strip */}
            <mesh position={[0, 0.12, 2.38]} material={accentMat}>
              <boxGeometry args={[6.4, 0.03, 0.05]} />
            </mesh>
            <mesh position={[0, 0.12, -2.38]} material={accentMat}>
              <boxGeometry args={[6.4, 0.03, 0.05]} />
            </mesh>
          </RigidBody>
        );
      })}

      {/* Stage 5: Final Closing CTA Obsidian Podium */}
      <RigidBody type="fixed" position={[0, STAGE_Y[5] - 0.5, 0]} colliders={false}>
        <CuboidCollider args={[3.8, 0.2, 2.8]} />
        <CuboidCollider args={[3.8, 0.5, 0.1]} position={[0, 0.5, 2.75]} />
        <CuboidCollider args={[3.8, 0.5, 0.1]} position={[0, 0.5, -2.75]} />
        <CuboidCollider args={[0.1, 0.5, 2.8]} position={[-3.75, 0.5, 0]} />
        <CuboidCollider args={[0.1, 0.5, 2.8]} position={[3.75, 0.5, 0]} />

        <mesh material={SHARED_MATERIALS.obsidian} receiveShadow>
          <cylinderGeometry args={[3.8, 4.1, 0.36, 48]} />
        </mesh>
        <mesh position={[0, 0.19, 0]} rotation={[Math.PI / 2, 0, 0]} material={SHARED_MATERIALS.cyanGlow}>
          <torusGeometry args={[3.4, 0.035, 12, 64]} />
        </mesh>
      </RigidBody>
    </group>
  );
}
