import { useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { Vector3 } from 'three';

export default function SceneCameraControls({
  apiRef,
  initialPosition,
  target,
  minDistance,
  maxDistance,
  maxPolarAngle,
  onContextLost,
}) {
  const controlsRef = useRef(null);
  const { camera, gl, invalidate } = useThree();

  useEffect(() => {
    const handleContextLost = (event) => {
      event.preventDefault();
      onContextLost?.();
    };

    gl.domElement.addEventListener('webglcontextlost', handleContextLost);
    return () => gl.domElement.removeEventListener('webglcontextlost', handleContextLost);
  }, [gl, onContextLost]);

  const reset = useCallback(() => {
    camera.position.set(...initialPosition);
    controlsRef.current?.target.set(...target);
    controlsRef.current?.update();
    invalidate();
  }, [camera, initialPosition, invalidate, target]);

  const zoom = useCallback((factor) => {
    const focus = controlsRef.current?.target ?? new Vector3(...target);
    camera.position.sub(focus).multiplyScalar(factor).add(focus);
    controlsRef.current?.update();
    invalidate();
  }, [camera, invalidate, target]);

  useImperativeHandle(apiRef, () => ({
    zoomIn: () => zoom(0.82),
    zoomOut: () => zoom(1.22),
    reset,
  }), [reset, zoom]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={target}
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      enableZoom
      minDistance={minDistance}
      maxDistance={maxDistance}
      maxPolarAngle={maxPolarAngle}
    />
  );
}
