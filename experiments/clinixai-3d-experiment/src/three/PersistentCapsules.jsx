import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CapsuleCollider } from '@react-three/rapier';
import * as THREE from 'three';
import { SHARED_MATERIALS } from './materials';

const CAPSULE_COUNT = 12;

export const STAGE_Y = [0.4, -9.5, -19.0, -28.5, -38.0, -47.0];

const ACCENT_MATERIALS = [
  SHARED_MATERIALS.cyanGlow,
  SHARED_MATERIALS.tealGlow,
  SHARED_MATERIALS.violetGlow,
  SHARED_MATERIALS.mutedGold,
];

/**
 * Persistent 3D Capsules managed by Rapier Physics.
 * Never recreated across sections: positions, rotations, and velocities
 * persist across scroll transitions, with reverse-scroll and fast-scroll recovery.
 */
export default function PersistentCapsules({ scrollProgressRef, reducedMotion }) {
  const bodyRefs = useRef([]);
  const lastStageRef = useRef(0);
  const releasedHeroRef = useRef(false);

  const capsuleConfigs = useMemo(() => {
    return Array.from({ length: CAPSULE_COUNT }).map((_, i) => {
      const col = (i % 4) - 1.5;
      const row = Math.floor(i / 4) - 1;
      return {
        id: i,
        initialPos: [col * 0.42, 0.35 + (i % 3) * 0.22, row * 0.35],
        initialRot: [(i * 0.5) % Math.PI, (i * 0.8) % Math.PI, (i * 0.3) % Math.PI],
        accentMat: ACCENT_MATERIALS[i % ACCENT_MATERIALS.length],
        baseMat: i % 2 === 0 ? SHARED_MATERIALS.chrome : SHARED_MATERIALS.obsidian,
      };
    });
  }, []);

  // Reset helper for reverse-scroll or fast-scroll jumps
  const repositionCapsulesAboveStage = (stageIdx, gentle = false) => {
    const targetY = STAGE_Y[stageIdx];
    bodyRefs.current.forEach((body, i) => {
      if (!body) return;
      if (stageIdx === 0) {
        const cfg = capsuleConfigs[i];
        body.setTranslation({ x: cfg.initialPos[0], y: cfg.initialPos[1], z: cfg.initialPos[2] }, true);
        body.setLinvel({ x: 0, y: 0, z: 0 }, true);
        body.setAngvel({ x: 0, y: 0, z: 0 }, true);
      } else {
        const spreadX = ((i % 4) - 1.5) * 0.85;
        const spreadZ = (Math.floor(i / 4) - 1) * 0.7;
        body.setTranslation({ x: spreadX, y: targetY + 3.2 + (i % 3) * 0.45, z: spreadZ }, true);
        if (gentle) {
          body.setLinvel({ x: (Math.random() - 0.5) * 0.8, y: -1.5, z: (Math.random() - 0.5) * 0.8 }, true);
        }
      }
    });
  };

  useEffect(() => {
    // Wake up bodies on mount
    bodyRefs.current.forEach((b) => b?.wakeUp());
  }, []);

  useFrame(() => {
    const scroll = scrollProgressRef.current || 0;
    // Map scroll 0..1 to stage 0..5
    const currentStage =
      scroll < 0.055 ? 0 : Math.min(5, Math.floor((scroll - 0.055) / 0.185) + 1);

    // 1. Trigger Hero box collision release once when crossing 0.055
    if (currentStage >= 1 && !releasedHeroRef.current) {
      releasedHeroRef.current = true;
      bodyRefs.current.forEach((body, i) => {
        if (!body) return;
        body.wakeUp();
        const angle = (i / CAPSULE_COUNT) * Math.PI * 2;
        const speed = reducedMotion ? 0.4 : 1.8 + (i % 3) * 0.6;
        body.applyImpulse(
          {
            x: Math.cos(angle) * speed,
            y: reducedMotion ? 0.3 : 1.4,
            z: Math.sin(angle) * speed,
          },
          true
        );
        body.applyTorqueImpulse(
          {
            x: (Math.random() - 0.5) * 0.4,
            y: (Math.random() - 0.5) * 0.4,
            z: (Math.random() - 0.5) * 0.4,
          },
          true
        );
      });
    }

    // 2. Reverse scroll back to Hero: re-seat capsules onto the medicine box
    if (currentStage === 0 && releasedHeroRef.current) {
      releasedHeroRef.current = false;
      repositionCapsulesAboveStage(0, false);
    }

    // 3. Fast-scroll or reverse-scroll between non-hero stages
    if (currentStage !== lastStageRef.current) {
      const stageDelta = Math.abs(currentStage - lastStageRef.current);
      const isReverse = currentStage < lastStageRef.current;

      if (currentStage > 0 && (isReverse || stageDelta > 1)) {
        repositionCapsulesAboveStage(currentStage, true);
      } else if (currentStage > lastStageRef.current && currentStage > 1) {
        // Normal forward step: give a gentle nudge so settled capsules roll off the opening gate
        bodyRefs.current.forEach((body) => {
          if (!body) return;
          body.wakeUp();
          body.applyImpulse({ x: (Math.random() - 0.5) * 0.6, y: 0.4, z: (Math.random() - 0.5) * 0.6 }, true);
        });
      }
      lastStageRef.current = currentStage;
    }

    // 4. Safety net: if any capsule falls below the final stage, bring it back to current stage
    const activeFloorY = STAGE_Y[currentStage];
    bodyRefs.current.forEach((body, i) => {
      if (!body) return;
      const pos = body.translation();
      if (pos.y < activeFloorY - 11 || Math.abs(pos.x) > 10 || Math.abs(pos.z) > 10) {
        body.setTranslation(
          {
            x: ((i % 4) - 1.5) * 0.7,
            y: activeFloorY + 2.6,
            z: (Math.floor(i / 4) - 1) * 0.6,
          },
          true
        );
        body.setLinvel({ x: 0, y: -1, z: 0 }, true);
      }
    });
  });

  return (
    <group>
      {capsuleConfigs.map((cfg, idx) => (
        <RigidBody
          key={cfg.id}
          ref={(el) => {
            bodyRefs.current[idx] = el;
          }}
          position={cfg.initialPos}
          rotation={cfg.initialRot}
          colliders={false}
          restitution={0.48}
          friction={0.42}
          linearDamping={0.18}
          angularDamping={0.22}
        >
          <CapsuleCollider args={[0.14, 0.11]} />
          <group scale={0.95}>
            {/* Top metallic/obsidian half */}
            <mesh position={[0, 0.08, 0]} material={cfg.baseMat} castShadow>
              <capsuleGeometry args={[0.105, 0.14, 10, 18]} />
            </mesh>
            {/* Bottom glowing clinical accent half */}
            <mesh position={[0, -0.08, 0]} material={cfg.accentMat} castShadow>
              <capsuleGeometry args={[0.102, 0.14, 10, 18]} />
            </mesh>
            {/* Center metallic seam ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]} material={SHARED_MATERIALS.chrome}>
              <torusGeometry args={[0.106, 0.012, 8, 20]} />
            </mesh>
          </group>
        </RigidBody>
      ))}
    </group>
  );
}
