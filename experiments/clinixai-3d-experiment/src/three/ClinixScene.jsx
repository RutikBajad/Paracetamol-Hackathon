import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Float } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import StethoscopeModel from './StethoscopeModel';
import MedicineBoxModel from './MedicineBoxModel';
import PersistentCapsules, { STAGE_Y } from './PersistentCapsules';
import StagePlatforms from './StagePlatforms';
import SmartHospital3D from './SmartHospital3D';
import { useExperiment } from '../context/ExperimentContext';

function CameraRig({ scrollProgressRef, reducedMotion }) {
  const { camera, pointer } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.9, 6.4));
  const lookTarget = useRef(new THREE.Vector3(0, 0.3, 0));

  useFrame((_, delta) => {
    const scroll = scrollProgressRef.current || 0;
    // Piecewise interpolation across the 6 vertical stages
    const stageFloat =
      scroll < 0.055 ? 0 : Math.min(5, ((scroll - 0.055) / 0.185) + 1);

    const lowerIdx = Math.floor(stageFloat);
    const upperIdx = Math.min(5, lowerIdx + 1);
    const frac = stageFloat - lowerIdx;
    const camY = THREE.MathUtils.lerp(STAGE_Y[lowerIdx], STAGE_Y[upperIdx], frac);

    const parallaxX = reducedMotion ? 0 : pointer.x * 0.45;
    const parallaxY = reducedMotion ? 0 : pointer.y * 0.25;

    targetPos.current.set(parallaxX, camY + 1.05 + parallaxY, 6.5);
    lookTarget.current.set(0, camY - 0.25, 0);

    const damp = reducedMotion ? 1 : 1 - Math.exp(-5.5 * delta);
    camera.position.lerp(targetPos.current, damp);
    camera.lookAt(lookTarget.current);
  });

  return null;
}

function ReadySignal({ onReady }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

export default function ClinixScene({ scrollProgressRef, selectedWingId, onSelectWing }) {
  const { theme, reducedMotion, setSceneReady } = useExperiment();

  const isDark = theme === 'dark';

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-auto"
      style={{ background: 'var(--canvas-bg)' }}
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.9, 6.5], fov: 42, near: 0.1, far: 120 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      >
        <color attach="background" args={[isDark ? '#05070b' : '#eef3f9']} />
        <fog attach="fog" args={[isDark ? '#05070b' : '#eef3f9', 14, 34]} />

        {/* Cinematic Studio Lighting */}
        <ambientLight intensity={isDark ? 0.35 : 0.75} />
        <directionalLight
          position={[5, 8, 6]}
          intensity={isDark ? 2.1 : 1.8}
          color="#eaf4ff"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-4, 2, 3]} intensity={1.8} color="#22e6ff" distance={18} />
        <pointLight position={[4, -10, 4]} intensity={1.6} color="#806bff" distance={22} />
        <pointLight position={[-3, -28, 3]} intensity={1.6} color="#16d9cb" distance={22} />
        <pointLight position={[3, -46, 4]} intensity={1.8} color="#d4af37" distance={22} />

        {/* Procedural Studio Environment (no external network HDRI needed) */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#eaf4ff"
            position={[0, 5, 4]}
            scale={[10, 2, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#22e6ff"
            position={[-6, 1, 2]}
            scale={[4, 6, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#806bff"
            position={[6, -1, 2]}
            scale={[4, 6, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <CameraRig scrollProgressRef={scrollProgressRef} reducedMotion={reducedMotion} />

        <Suspense fallback={null}>
          <ReadySignal onReady={() => setSceneReady(true)} />

          {/* Hero Hanging Stethoscope */}
          <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.05} floatIntensity={0.12}>
            <StethoscopeModel
              reducedMotion={reducedMotion}
              scrollProgressRef={scrollProgressRef}
            />
          </Float>

          {/* Hero Medicine Box */}
          <MedicineBoxModel
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
          />

          {/* Smart Hospital 3D Stage */}
          <SmartHospital3D
            selectedWingId={selectedWingId}
            onSelectWing={onSelectWing}
            reducedMotion={reducedMotion}
          />

          {/* Persistent Rapier Physics World */}
          <Physics gravity={[0, -14, 0]} timeStep="vary">
            <StagePlatforms scrollProgressRef={scrollProgressRef} />
            <PersistentCapsules
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
            />
          </Physics>
        </Suspense>
      </Canvas>
    </div>
  );
}
