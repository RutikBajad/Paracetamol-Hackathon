import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import SceneCameraControls from './SceneCameraControls';
import ModelFailureFallback from './ModelFailureFallback';

const departmentPositions = [
  [-2.7, 0, -1.35],
  [-2.7, 0, 1.35],
  [0, 0, -1.55],
  [2.65, 0, -1.35],
  [2.65, 0, 1.35],
];

const floorCounts = [4, 2, 3, 3, 2];

function DepartmentBuilding({ department, index, selected, onSelect }) {
  const [x, y, z] = departmentPositions[index % departmentPositions.length];
  const floors = floorCounts[index % floorCounts.length];
  const width = index === 1 || index === 4 ? 1.55 : 1.3;
  const depth = 1.15;
  const height = 0.48 + floors * 0.36;
  const baseColor = selected ? '#2b6b70' : '#33475b';
  const glassColor = selected ? '#8af6e8' : '#6c9eb2';

  return (
    <group
      position={[x, y, z]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(department.name);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
    >
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial
          color={baseColor}
          emissive={selected ? '#0d504b' : '#07111b'}
          emissiveIntensity={selected ? 0.45 : 0.08}
          roughness={0.72}
        />
      </mesh>
      {Array.from({ length: floors }, (_, floor) => (
        <group key={floor}>
          <mesh position={[0, 0.38 + floor * 0.36, depth / 2 + 0.012]}>
            <boxGeometry args={[width * 0.84, 0.08, 0.025]} />
            <meshStandardMaterial color={glassColor} emissive={selected ? '#11776e' : '#173545'} emissiveIntensity={selected ? 0.45 : 0.22} />
          </mesh>
          <mesh position={[0, 0.38 + floor * 0.36, -depth / 2 - 0.012]}>
            <boxGeometry args={[width * 0.84, 0.08, 0.025]} />
            <meshStandardMaterial color={glassColor} emissive={selected ? '#11776e' : '#173545'} emissiveIntensity={selected ? 0.45 : 0.22} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, height + 0.045, 0]} castShadow>
        <boxGeometry args={[width + 0.12, 0.09, depth + 0.12]} />
        <meshStandardMaterial color={selected ? '#b2fff5' : '#a9becb'} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.15, depth / 2 + 0.025]}>
        <boxGeometry args={[0.22, 0.3, 0.04]} />
        <meshStandardMaterial color="#dbe8ec" roughness={0.6} />
      </mesh>
    </group>
  );
}

function CampusScene({ departments, selectedDepartment, onSelect, onContextLost }) {
  return (
    <>
      <color attach="background" args={['#101827']} />
      <ambientLight intensity={1.35} />
      <directionalLight position={[5, 9, 6]} intensity={2.2} castShadow />
      <directionalLight position={[-5, 4, -4]} intensity={0.7} color="#7ab5c5" />

      <mesh position={[0, -0.13, 0]} receiveShadow>
        <boxGeometry args={[8.8, 0.24, 5.8]} />
        <meshStandardMaterial color="#24364a" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8.35, 5.35]} />
        <meshStandardMaterial color="#1a2939" roughness={1} />
      </mesh>
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.8, 1.02, 48]} />
        <meshStandardMaterial color="#315b62" emissive="#0b3836" emissiveIntensity={0.2} />
      </mesh>

      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.78, 0]} castShadow>
          <boxGeometry args={[1.45, 1.55, 1.3]} />
          <meshStandardMaterial color="#405469" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.6, 0]} castShadow>
          <boxGeometry args={[1.58, 0.1, 1.42]} />
          <meshStandardMaterial color="#afc7d0" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.86, 0.66]}>
          <boxGeometry args={[0.92, 0.76, 0.025]} />
          <meshStandardMaterial color="#6eacba" emissive="#123b44" emissiveIntensity={0.32} />
        </mesh>
      </group>

      {departments.map((department, index) => (
        <DepartmentBuilding
          key={department.name}
          department={department}
          index={index}
          selected={department.name === selectedDepartment}
          onSelect={onSelect}
        />
      ))}
      <SceneCameraControls
        initialPosition={[7, 7.5, 9]}
        target={[0, 0.6, 0]}
        minDistance={6}
        maxDistance={15}
        maxPolarAngle={Math.PI * 0.48}
        onContextLost={onContextLost}
      />
    </>
  );
}

export default function HospitalCampus3D({
  departments,
  selectedDepartment,
  onSelect,
  onReturn,
  onRetry,
  onContextLost,
  onReady,
}) {
  return (
    <Canvas
      aria-label="Interactive stylized 3D hospital campus. Select department buildings to view demo department data."
      camera={{ position: [7, 7.5, 9], fov: 40 }}
      dpr={[1, 1.35]}
      frameloop="demand"
      gl={{ antialias: true, powerPreference: 'low-power' }}
      onCreated={() => onReady?.()}
      fallback={(
        <ModelFailureFallback
          image="/images/hospital-campus.png"
          imageAlt="Static illustration of the hospital campus"
          onRetry={onRetry}
          onReturn={onReturn}
        />
      )}
    >
      <Suspense fallback={null}>
        <CampusScene
          departments={departments}
          selectedDepartment={selectedDepartment}
          onSelect={onSelect}
          onContextLost={onContextLost}
        />
      </Suspense>
    </Canvas>
  );
}
