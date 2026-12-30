import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { HOSPITAL_WINGS } from '../data/mockClinicalData';
import { SHARED_MATERIALS } from './materials';
import { STAGE_Y } from './PersistentCapsules';

/**
 * Explorable 3D Smart Hospital placed at Stage 4 (Smart Hospital section).
 * Wings respond to selection and subtle telemetry pulse.
 */
export default function SmartHospital3D({ selectedWingId, onSelectWing, reducedMotion }) {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.14;
  });

  return (
    <group ref={groupRef} position={[0, STAGE_Y[4] + 0.15, -0.4]}>
      {HOSPITAL_WINGS.map((wing) => {
        const isSelected = selectedWingId === wing.id;
        return (
          <group
            key={wing.id}
            position={wing.position}
            onClick={(e) => {
              e.stopPropagation();
              onSelectWing?.(wing);
            }}
          >
            {/* Main wing tower */}
            <mesh
              castShadow
              receiveShadow
              scale={isSelected ? [1.08, 1.15, 1.08] : [1, 1, 1]}
              material={SHARED_MATERIALS.graphite}
            >
              <boxGeometry args={[1.35, wing.position[1] * 1.4, 1.1]} />
            </mesh>

            {/* Glowing telemetry crown */}
            <mesh position={[0, wing.position[1] * 0.72, 0]}>
              <boxGeometry args={[1.38, 0.08, 1.12]} />
              <meshStandardMaterial
                color={wing.color}
                emissive={wing.color}
                emissiveIntensity={isSelected ? 2.4 : 0.9}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
