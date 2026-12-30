import { Canvas, useThree } from '@react-three/fiber';
import { Line, OrbitControls, useGLTF } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Box3, Vector3 } from 'three';
const glbUrl = '/3d_navigation/clinixai-medical-center.glb';

function nearestFloor(position, floorHeights) {
  let nearest = 0;
  let distance = Infinity;
  floorHeights.forEach((height, floor) => {
    const nextDistance = Math.abs(position.y - height);
    if (nextDistance < distance) {
      distance = nextDistance;
      nearest = floor;
    }
  });
  return nearest;
}

function getRoute(navigationData, destinationNode) {
  if (!destinationNode) return [];
  const start = navigationData.nodes.find((node) => node.name === 'Main entrance');
  if (!start) return [];

  const adjacency = new Map();
  navigationData.edges.forEach((edge) => {
    if (!adjacency.has(edge.from)) adjacency.set(edge.from, []);
    if (!adjacency.has(edge.to)) adjacency.set(edge.to, []);
    adjacency.get(edge.from).push({ id: edge.to, edge });
    adjacency.get(edge.to).push({ id: edge.from, edge });
  });

  const queue = [start.id];
  const visited = new Set(queue);
  const previous = new Map();
  while (queue.length) {
    const current = queue.shift();
    if (current === destinationNode.id) break;
    for (const neighbor of adjacency.get(current) ?? []) {
      if (!visited.has(neighbor.id)) {
        visited.add(neighbor.id);
        previous.set(neighbor.id, { id: current, edge: neighbor.edge });
        queue.push(neighbor.id);
      }
    }
  }

  if (!visited.has(destinationNode.id)) return [];
  const path = [];
  let cursor = destinationNode.id;
  while (cursor) {
    path.unshift(cursor);
    if (cursor === start.id) break;
    cursor = previous.get(cursor)?.id;
  }
  const nodeById = new Map(navigationData.nodes.map((node) => [node.id, node]));
  const points = path.map((id) => {
    const node = nodeById.get(id);
    return [node.x, node.y + 0.12, node.z];
  });
  return points;
}

function Model({ navigationData, activeFloor, selectedNode, onSelectObject, onReady }) {
  const gltf = useGLTF(glbUrl);
  const sceneRef = useRef(gltf.scene);
  const floorBuckets = useMemo(() => new Map(), []);

  useEffect(() => {
    if (!navigationData?.floorHeights) return;
    const box = new Box3();
    gltf.scene.traverse((object) => {
      if (!object.isMesh) return;
      box.setFromObject(object);
      const center = box.getCenter(new Vector3());
      floorBuckets.set(object, nearestFloor(center, navigationData.floorHeights));
    });
  }, [gltf.scene, floorBuckets, navigationData]);

  useEffect(() => {
    gltf.scene.traverse((object) => {
      if (!object.isMesh) return;
      object.visible = activeFloor === null || floorBuckets.get(object) === activeFloor;
    });
  }, [activeFloor, floorBuckets, gltf.scene]);

  useEffect(() => {
    let selectedObject = null;
    if (selectedNode?.name) {
      const key = selectedNode.name.toLowerCase().replace(/[^a-z0-9]/gi, '');
      gltf.scene.traverse((object) => {
        if (!selectedObject && object.name && object.name.toLowerCase().replace(/[^a-z0-9]/gi, '').includes(key)) {
          selectedObject = object;
        }
      });
    }
    gltf.scene.traverse((object) => {
      if (!object.isMesh) return;
      object.material?.emissive?.setHex?.(0x000000);
      object.material?.emissiveIntensity && (object.material.emissiveIntensity = 0);
    });
    if (selectedObject) {
      selectedObject.traverse((object) => {
        if (!object.isMesh) return;
        if (object.material?.clone) object.material = object.material.clone();
        object.material?.emissive?.setHex?.(0x1bbbad);
        if ('emissiveIntensity' in object.material) object.material.emissiveIntensity = 0.65;
      });
    }
  }, [gltf.scene, selectedNode]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  const routePoints = useMemo(
    () => navigationData ? getRoute(navigationData, selectedNode) : [],
    [navigationData, selectedNode],
  );

  return (
    <group
      ref={sceneRef}
      onClick={(event) => {
        event.stopPropagation();
        let object = event.object;
        while (object?.parent && !object.name) object = object.parent;
        onSelectObject?.(object?.name ?? '');
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
    >
      <primitive object={gltf.scene} />
      {routePoints.length > 1 && (
        <Line
          points={routePoints}
          color="#16d9cb"
          lineWidth={2}
          transparent
          opacity={0.92}
        />
      )}
    </group>
  );
}

function CameraControls({ resetKey, onContextLost }) {
  const controlsRef = useRef(null);
  const { camera, gl, invalidate } = useThree();

  useEffect(() => {
    const lost = (event) => {
      event.preventDefault();
      onContextLost?.();
    };
    gl.domElement.addEventListener('webglcontextlost', lost);
    return () => gl.domElement.removeEventListener('webglcontextlost', lost);
  }, [gl, onContextLost]);

  useEffect(() => {
    camera.position.set(52, 38, 58);
    controlsRef.current?.target.set(0, 6, 0);
    controlsRef.current?.update();
    invalidate();
  }, [camera, invalidate, resetKey]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={[0, 6, 0]}
      enableDamping
      dampingFactor={0.08}
      enablePan
      enableZoom
      minDistance={12}
      maxDistance={150}
      maxPolarAngle={Math.PI * 0.88}
    />
  );
}

function Scene({ navigationData, activeFloor, selectedNode, onSelectObject, onError, resetKey }) {
  return (
    <>
      <color attach="background" args={['#0b1522']} />
      <ambientLight intensity={1.4} />
      <hemisphereLight intensity={1.1} color="#d9f4ef" groundColor="#26364a" />
      <directionalLight
        position={[35, 55, 35]}
        intensity={2.4}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-40, 24, -30]} intensity={0.8} color="#87b7c6" />
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial color="#101d2b" roughness={0.92} />
      </mesh>
      <Suspense fallback={null}>
        <Model
          navigationData={navigationData}
          activeFloor={activeFloor}
          selectedNode={selectedNode}
          onSelectObject={onSelectObject}
        />
      </Suspense>
      <CameraControls resetKey={resetKey} onContextLost={onError} />
    </>
  );
}

export default function SmartHospital3D(props) {
  return (
    <Canvas
      aria-label="Interactive 3D ClinixAI Medical Center. Drag to orbit, scroll to zoom, and right-drag to pan."
      camera={{ position: [52, 38, 58], fov: 38, near: 0.1, far: 500 }}
      dpr={[1, 1.25]}
      frameloop="always"
      gl={{ antialias: true, powerPreference: 'low-power' }}
      shadows
      fallback={<div className="smart-hospital-error">WebGL is unavailable.</div>}
    >
      <Scene {...props} />
    </Canvas>
  );
}
