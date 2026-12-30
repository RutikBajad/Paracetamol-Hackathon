import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SHARED_MATERIALS } from './materials';

/**
 * 3D ClinixAI Medicine Container.
 * Rests under the stethoscope in Hero, then rises into the header collision zone
 * on scroll, tips forward, and breaks open its lid and front panel to release capsules.
 */
export default function MedicineBoxModel({ scrollProgressRef, reducedMotion }) {
  const boxGroupRef = useRef(null);
  const lidRef = useRef(null);
  const frontWallRef = useRef(null);

  useFrame((state) => {
    if (!boxGroupRef.current || !lidRef.current || !frontWallRef.current) return;
    const scroll = scrollProgressRef.current || 0;
    const t = state.clock.getElapsedTime();

    // Collision & release window: scroll 0.03 -> 0.14
    const openT = THREE.MathUtils.clamp((scroll - 0.035) / 0.08, 0, 1);
    const riseT = THREE.MathUtils.clamp(scroll / 0.09, 0, 1);

    // Box position: rests at y = -0.35, rises toward header collision zone y = 1.15
    const idleFloat = reducedMotion ? 0 : Math.sin(t * 1.4) * 0.04;
    boxGroupRef.current.position.y = THREE.MathUtils.lerp(-0.35, 1.15, riseT) + idleFloat;

    // Tips forward on impact with header collision zone
    boxGroupRef.current.rotation.x = THREE.MathUtils.lerp(0.08, 0.68, openT);
    boxGroupRef.current.rotation.z = THREE.MathUtils.lerp(0, -0.18, openT);
    boxGroupRef.current.rotation.y = reducedMotion
      ? -0.22
      : -0.22 + Math.sin(t * 0.5) * 0.06 * (1 - openT);

    // Hinged lid flies open
    lidRef.current.rotation.x = THREE.MathUtils.lerp(0, -1.85, openT);
    lidRef.current.position.y = THREE.MathUtils.lerp(0.46, 0.72, openT);

    // Front wall breaks away slightly to let capsules spill cleanly
    frontWallRef.current.position.z = THREE.MathUtils.lerp(0.72, 1.25, openT);
    frontWallRef.current.position.y = THREE.MathUtils.lerp(0, -0.35, openT);
    frontWallRef.current.rotation.x = THREE.MathUtils.lerp(0, 0.75, openT);
  });

  return (
    <group ref={boxGroupRef} position={[0, -0.35, 0]} rotation={[0.08, -0.22, 0]}>
      {/* Bottom & Side Walls of Obsidian Medicine Box */}
      <mesh position={[0, -0.42, 0]} material={SHARED_MATERIALS.obsidian} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.12, 1.55]} />
      </mesh>
      <mesh position={[-1.1, 0, 0]} material={SHARED_MATERIALS.obsidian} castShadow>
        <boxGeometry args={[0.1, 0.85, 1.55]} />
      </mesh>
      <mesh position={[1.1, 0, 0]} material={SHARED_MATERIALS.obsidian} castShadow>
        <boxGeometry args={[0.1, 0.85, 1.55]} />
      </mesh>
      <mesh position={[0, 0, -0.72]} material={SHARED_MATERIALS.obsidian} castShadow>
        <boxGeometry args={[2.3, 0.85, 0.1]} />
      </mesh>

      {/* Breakaway Front Wall with ClinixAI Cyan Strip */}
      <group ref={frontWallRef} position={[0, 0, 0.72]}>
        <mesh material={SHARED_MATERIALS.obsidian} castShadow>
          <boxGeometry args={[2.3, 0.85, 0.1]} />
        </mesh>
        <mesh position={[0, 0.12, 0.055]} material={SHARED_MATERIALS.tealGlow}>
          <boxGeometry args={[1.6, 0.04, 0.02]} />
        </mesh>
        <mesh position={[0, -0.1, 0.055]} material={SHARED_MATERIALS.chrome}>
          <boxGeometry args={[0.85, 0.18, 0.02]} />
        </mesh>
      </group>

      {/* Hinged Top Lid */}
      <group ref={lidRef} position={[0, 0.46, -0.72]}>
        <group position={[0, 0, 0.72]}>
          <mesh material={SHARED_MATERIALS.graphite} castShadow>
            <boxGeometry args={[2.36, 0.1, 1.62]} />
          </mesh>
          {/* Metallic silver trim */}
          <mesh position={[0, 0.055, 0]} material={SHARED_MATERIALS.chrome}>
            <boxGeometry args={[2.1, 0.02, 1.36]} />
          </mesh>
          {/* Glowing violet AI badge */}
          <mesh position={[0, 0.07, 0]} material={SHARED_MATERIALS.violetGlow}>
            <boxGeometry args={[0.7, 0.02, 0.24]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
