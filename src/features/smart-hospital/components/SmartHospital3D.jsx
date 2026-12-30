import { Canvas, useThree } from '@react-three/fiber';
import { Line, OrbitControls, useGLTF } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { MeshStandardMaterial } from 'three';

const glbUrl = '/3d_navigation/clinixai-medical-center.glb';
const highlight = new MeshStandardMaterial({ color: '#16d9cb', emissive: '#0b6e66' });

function getRoute(data, destination, stepFree) {
  const start = data.nodes.find((n) => n.name === 'Main entrance');
  if (!start || !destination) return [];
  const byId = new Map(data.nodes.map((n) => [n.id, n]));
  const next = new Map();
  const add = (a, b, edge, reverse) => next.set(a, [...(next.get(a) ?? []), { to: b, edge, reverse }]);
  data.edges.forEach((e) => {
    if (!e.visitor || (stepFree && !e.stepFree)) return;
    add(e.from, e.to, e, false);
    add(e.to, e.from, e, true);
  });
  const cost = new Map([[start.id, 0]]);
  const previous = new Map();
  const open = new Set([start.id]);
  while (open.size) {
    let current;
    open.forEach((id) => { if (current === undefined || cost.get(id) < cost.get(current)) current = id; });
    open.delete(current);
    if (current === destination.id) break;
    for (const step of next.get(current) ?? []) {
      const penalty = step.edge.kind === 'lift' ? 14 : step.edge.kind === 'stairs' ? 25 : 0;
      const total = cost.get(current) + step.edge.distance + penalty;
      if (total < (cost.get(step.to) ?? Infinity)) {
        cost.set(step.to, total);
        previous.set(step.to, { id: current, step });
        open.add(step.to);
      }
    }
  }
  if (destination.id !== start.id && !previous.has(destination.id)) return [];
  const points = [];
  for (let id = destination.id; id !== undefined; id = previous.get(id)?.id) {
    const node = byId.get(id);
    points.unshift({ x: node.x, y: node.y, z: node.z, floor: node.floor });
    const prior = previous.get(id);
    if (prior?.step.edge.waypoints) {
      const { edge, reverse } = prior.step;
      const low = byId.get(edge.from);
      const rise = byId.get(edge.to).y - low.y;
      const heights = [0, 0, 0.5, 0.5, 1, 1];
      const via = edge.waypoints.map(([x, z], i) => ({ x, z, y: low.y + rise * heights[i], floor: low.floor }));
      if (reverse) via.reverse();
      points.unshift(...via);
    }
  }
  return points;
}

function Model({ navigationData, activeFloor, selectedNode, selectedRoom, stepFree, onSelectRoom }) {
  const { scene } = useGLTF(glbUrl);
  const originals = useRef(new Map());
  const route = useMemo(
    () => (navigationData && selectedNode ? getRoute(navigationData, selectedNode, stepFree) : []),
    [navigationData, selectedNode, stepFree],
  );
  const exploded = activeFloor === null && route.length > 1;
  const lift = (floor) => (exploded ? floor * 9 : 0);

  useEffect(() => {
    const heights = navigationData?.floorHeights ?? [];
    scene.traverse((object) => {
      const match = /^FLOOR_(G|\d|ROOF)$/.exec(object.name);
      if (match) {
        const floor = match[1] === 'G' ? 0 : match[1] === 'ROOF' ? 5 : Number(match[1]);
        object.userData.baseY ??= object.position.y;
        object.position.y = object.userData.baseY + (exploded ? floor * 9 : 0);
        object.visible = activeFloor === null || floor === activeFloor;
      }
      if (object.name.startsWith('CEILING_')) object.visible = false;
      if (object.isMesh && object.userData.hi) object.visible = activeFloor === null;
    });
    return undefined;
  }, [scene, navigationData, activeFloor, exploded]);

  useEffect(() => {
    const saved = originals.current;
    if (selectedRoom) {
      scene.traverse((object) => {
        if (object.userData.roomId !== selectedRoom || object.userData.door) return;
        object.traverse((mesh) => {
          if (!mesh.isMesh || saved.has(mesh)) return;
          saved.set(mesh, mesh.material);
          mesh.material = highlight;
        });
      });
    }
    return () => {
      saved.forEach((material, mesh) => { mesh.material = material; });
      saved.clear();
    };
  }, [scene, selectedRoom]);

  const points = route
    .filter((p) => activeFloor === null || p.floor === activeFloor)
    .map((p) => [p.x, p.y + lift(p.floor) + 0.25, p.z]);
  const end = points[points.length - 1];

  return (
    <group
      onClick={(event) => {
        event.stopPropagation();
        let object = event.object;
        while (object && !object.userData.roomId) object = object.parent;
        if (object) onSelectRoom?.(object.userData);
      }}
    >
      <primitive object={scene} />
      {points.length > 1 && (
        <>
          <Line points={points} color="#ffffff" lineWidth={9} depthTest={false} renderOrder={1} />
          <Line points={points} color="#0a84ff" lineWidth={5} depthTest={false} renderOrder={2} />
          {[[points[0], '#22c55e'], [end, '#ef4444']].map(([position, color]) => (
            <mesh key={color} position={position} renderOrder={3}>
              <sphereGeometry args={[0.8, 16, 12]} />
              <meshBasicMaterial color={color} depthTest={false} />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
}

function CameraControls({ view }) {
  const controls = useRef(null);
  const { camera } = useThree();
  useEffect(() => {
    const [position, target] = view === 'floor' ? [[0, 125, 76], [0, 4, 0]]
      : view === 'route' ? [[95, 75, 115], [0, 22, 0]]
      : [[75, 55, 90], [0, 8, 0]];
    camera.position.set(...position);
    controls.current?.target.set(...target);
    controls.current?.update();
  }, [camera, view]);
  return <OrbitControls ref={controls} makeDefault enableDamping minDistance={12} maxDistance={220} maxPolarAngle={Math.PI * 0.49} />;
}

export default function SmartHospital3D({ resetKey, onError, ...props }) {
  const view = props.activeFloor !== null ? 'floor' : props.selectedNode ? 'route' : 'all';
  return (
    <Canvas
      aria-label="Interactive 3D ClinixAI Medical Center. Drag to orbit, scroll to zoom, right-drag to pan."
      camera={{ position: [75, 55, 90], fov: 40, near: 0.5, far: 600 }}
      dpr={[1, 1.25]}
      flat
      gl={{ antialias: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', () => onError?.())}
      fallback={<div className="smart-hospital-error">WebGL is unavailable.</div>}
    >
      <color attach="background" args={['#0b1522']} />
      <hemisphereLight intensity={2} color="#fff7ea" groundColor="#5d6570" />
      <directionalLight position={[35, 55, 35]} intensity={0.9} />
      <Suspense fallback={null}>
        <Model {...props} />
      </Suspense>
      <CameraControls key={resetKey} view={view} />
    </Canvas>
  );
}
