import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import SceneCameraControls from './SceneCameraControls';
import ModelFailureFallback from '../../../components/shared/ModelFailureFallback';

const regionMarkers = {
  cervical: [0, 2.45, 0.24],
  cardiac: [0.16, 1.98, 0.34],
  respiratory: [-0.16, 1.98, 0.34],
};

function BodySegment({ position, rotation, geometry, material, args, scale }) {
  return (
    <mesh position={position} rotation={rotation} scale={scale} castShadow receiveShadow>
      {geometry === 'capsule'
        ? <capsuleGeometry args={args} />
        : geometry === 'sphere'
          ? <sphereGeometry args={args} />
          : geometry === 'cylinder'
            ? <cylinderGeometry args={args} />
            : <boxGeometry args={args} />}
      <meshStandardMaterial color={material} roughness={0.82} metalness={0.02} />
    </mesh>
  );
}

function AnatomyRegionMarker({ region, selectedRegion, onSelect }) {
  const selected = region.id === selectedRegion;
  const position = regionMarkers[region.id];

  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(region.id);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
    >
      <mesh>
        <sphereGeometry args={[selected ? 0.15 : 0.11, 16, 12]} />
        <meshStandardMaterial
          color={selected ? '#16D9CB' : '#597184'}
          emissive={selected ? '#08756e' : '#152d3b'}
          emissiveIntensity={selected ? 0.75 : 0.3}
          roughness={0.42}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[selected ? 0.21 : 0.16, 0.018, 6, 24]} />
        <meshStandardMaterial color={selected ? '#b2fff5' : '#91a9b8'} transparent opacity={selected ? 0.95 : 0.55} />
      </mesh>
    </group>
  );
}

function AnatomyScene({ regions, selectedRegion, onSelect, apiRef, onContextLost }) {
  const mannequin = '#9bafbd';
  const joint = '#7891a1';

  return (
    <>
      <color attach="background" args={['#101827']} />
      <ambientLight intensity={1.55} />
      <directionalLight position={[4, 7, 5]} intensity={2.1} castShadow />
      <directionalLight position={[-4, 3, -3]} intensity={0.65} color="#78b8c5" />

      <group position={[0, -0.15, 0]}>
        <BodySegment geometry="sphere" position={[0, 2.92, 0]} args={[0.24, 24, 18]} material={mannequin} />
        <BodySegment geometry="cylinder" position={[0, 2.58, 0]} args={[0.12, 0.14, 0.38, 12]} material={joint} />
        <BodySegment geometry="capsule" position={[0, 2.04, 0]} args={[0.3, 0.48, 5, 12]} material={mannequin} />
        <BodySegment geometry="capsule" position={[0, 1.52, 0]} args={[0.25, 0.34, 5, 12]} material={mannequin} />
        <BodySegment geometry="box" position={[0, 1.18, 0]} args={[0.48, 0.25, 0.28]} material={joint} />

        {[-1, 1].map((side) => (
          <group key={side}>
            <BodySegment geometry="sphere" position={[side * 0.38, 2.27, 0]} args={[0.16, 16, 12]} material={joint} />
            <BodySegment geometry="capsule" position={[side * 0.54, 1.98, 0]} rotation={[0, 0, side * -0.12]} args={[0.105, 0.5, 4, 10]} material={mannequin} />
            <BodySegment geometry="capsule" position={[side * 0.62, 1.45, 0]} rotation={[0, 0, side * 0.08]} args={[0.085, 0.46, 4, 10]} material={mannequin} />
            <BodySegment geometry="sphere" position={[side * 0.64, 1.13, 0.01]} args={[0.09, 14, 10]} material={joint} />
            <BodySegment geometry="capsule" position={[side * 0.17, 0.78, 0]} args={[0.14, 0.42, 4, 10]} material={mannequin} />
            <BodySegment geometry="capsule" position={[side * 0.17, 0.3, 0]} args={[0.105, 0.39, 4, 10]} material={mannequin} />
            <BodySegment geometry="box" position={[side * 0.17, 0.025, 0.11]} args={[0.2, 0.1, 0.35]} material={joint} />
          </group>
        ))}
      </group>

      {regions.map((region) => (
        <AnatomyRegionMarker key={region.id} region={region} selectedRegion={selectedRegion} onSelect={onSelect} />
      ))}
      <SceneCameraControls
        apiRef={apiRef}
        initialPosition={[0, 2.05, 7.4]}
        target={[0, 1.45, 0]}
        minDistance={4.5}
        maxDistance={10}
        maxPolarAngle={Math.PI * 0.49}
        onContextLost={onContextLost}
      />
    </>
  );
}

export default function AnatomyModel3D({
  regions,
  selectedRegion,
  onSelect,
  controlsRef,
  onReturn,
  onRetry,
  onContextLost,
  onReady,
}) {
  return (
    <Canvas
      aria-label="Interactive stylized 3D mannequin with selectable chart regions. Not a medical visualization."
      camera={{ position: [0, 2.05, 7.4], fov: 36 }}
      dpr={[1, 1.35]}
      frameloop="demand"
      gl={{ antialias: true, powerPreference: 'low-power' }}
      onCreated={() => onReady?.()}
      fallback={(
        <ModelFailureFallback
          image="/images/anatomy.png"
          imageAlt="Static illustrative anatomy reference"
          onRetry={onRetry}
          onReturn={onReturn}
        />
      )}
    >
      <Suspense fallback={null}>
        <AnatomyScene
          regions={regions}
          selectedRegion={selectedRegion}
          onSelect={onSelect}
          apiRef={controlsRef}
          onContextLost={onContextLost}
        />
      </Suspense>
    </Canvas>
  );
}
