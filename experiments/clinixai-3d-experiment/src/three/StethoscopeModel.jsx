import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SHARED_MATERIALS } from './materials';

export default function StethoscopeModel({ reducedMotion, scrollProgressRef }) {
  const groupRef = useRef(null);

  const { leftTubeGeo, rightTubeGeo, mainTubeGeo } = useMemo(() => {
    const leftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.48, 2.35, 0.05),
      new THREE.Vector3(-0.55, 1.85, 0.1),
      new THREE.Vector3(-0.22, 1.35, 0.08),
      new THREE.Vector3(0, 1.05, 0),
    ]);
    const rightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.48, 2.35, 0.05),
      new THREE.Vector3(0.55, 1.85, 0.1),
      new THREE.Vector3(0.22, 1.35, 0.08),
      new THREE.Vector3(0, 1.05, 0),
    ]);
    const mainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.05, 0),
      new THREE.Vector3(0.08, 0.55, 0.22),
      new THREE.Vector3(-0.12, 0.05, 0.35),
      new THREE.Vector3(0.02, -0.55, 0.12),
    ]);

    return {
      leftTubeGeo: new THREE.TubeGeometry(leftCurve, 24, 0.042, 12, false),
      rightTubeGeo: new THREE.TubeGeometry(rightCurve, 24, 0.042, 12, false),
      mainTubeGeo: new THREE.TubeGeometry(mainCurve, 32, 0.052, 14, false),
    };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current || 0;

    if (!reducedMotion) {
      groupRef.current.rotation.z = Math.sin(t * 1.1) * 0.045;
      groupRef.current.rotation.y = Math.cos(t * 0.7) * 0.08;
    }
    // Gently lift stethoscope as user scrolls past hero
    groupRef.current.position.y = 2.05 + Math.min(scroll * 14, 3.5);
  });

  return (
    <group ref={groupRef} position={[0, 2.05, 0.15]} scale={0.92}>
      {/* Suspension cable */}
      <mesh position={[0, 3.1, 0]} material={SHARED_MATERIALS.chrome}>
        <cylinderGeometry args={[0.012, 0.012, 2.2, 8]} />
      </mesh>

      {/* Chrome Binaural Earpieces */}
      <mesh position={[-0.48, 2.38, 0.05]} rotation={[0, 0, -0.35]} material={SHARED_MATERIALS.chrome}>
        <cylinderGeometry args={[0.036, 0.036, 0.42, 12]} />
      </mesh>
      <mesh position={[0.48, 2.38, 0.05]} rotation={[0, 0, 0.35]} material={SHARED_MATERIALS.chrome}>
        <cylinderGeometry args={[0.036, 0.036, 0.42, 12]} />
      </mesh>

      {/* Ear tips */}
      <mesh position={[-0.36, 2.55, 0.05]} material={SHARED_MATERIALS.obsidian}>
        <sphereGeometry args={[0.068, 16, 16]} />
      </mesh>
      <mesh position={[0.36, 2.55, 0.05]} material={SHARED_MATERIALS.obsidian}>
        <sphereGeometry args={[0.068, 16, 16]} />
      </mesh>

      {/* Chrome spring arch */}
      <mesh position={[0, 1.92, 0.08]} rotation={[Math.PI, 0, 0]} material={SHARED_MATERIALS.chrome}>
        <torusGeometry args={[0.44, 0.025, 10, 28, Math.PI]} />
      </mesh>

      {/* Y-Tubing */}
      <mesh geometry={leftTubeGeo} material={SHARED_MATERIALS.darkTubing} castShadow />
      <mesh geometry={rightTubeGeo} material={SHARED_MATERIALS.darkTubing} castShadow />
      <mesh geometry={mainTubeGeo} material={SHARED_MATERIALS.darkTubing} castShadow />

      {/* Y-Junction Collar */}
      <mesh position={[0, 1.05, 0]} material={SHARED_MATERIALS.chrome}>
        <cylinderGeometry args={[0.075, 0.065, 0.18, 16]} />
      </mesh>

      {/* Machined Chrome Chestpiece Diaphragm */}
      <group position={[0.02, -0.62, 0.12]} rotation={[0.35, 0, 0]}>
        <mesh material={SHARED_MATERIALS.chrome} castShadow>
          <cylinderGeometry args={[0.34, 0.38, 0.14, 32]} />
        </mesh>
        {/* Muted gold acoustic bezel */}
        <mesh position={[0, -0.075, 0]} rotation={[Math.PI / 2, 0, 0]} material={SHARED_MATERIALS.mutedGold}>
          <torusGeometry args={[0.33, 0.022, 12, 32]} />
        </mesh>
        {/* Glowing cyan telemetry core */}
        <mesh position={[0, 0.075, 0]} material={SHARED_MATERIALS.cyanGlow}>
          <cylinderGeometry args={[0.14, 0.14, 0.02, 24]} />
        </mesh>
      </group>
    </group>
  );
}
