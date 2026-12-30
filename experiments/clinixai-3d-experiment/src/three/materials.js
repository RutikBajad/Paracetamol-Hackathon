import * as THREE from 'three';

export const SHARED_MATERIALS = {
  obsidian: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#090d14'),
    metalness: 0.35,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    reflectivity: 0.9,
  }),
  graphite: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#161f2e'),
    metalness: 0.55,
    roughness: 0.32,
  }),
  chrome: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e2e8f0'),
    metalness: 0.96,
    roughness: 0.12,
  }),
  darkTubing: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#101722'),
    metalness: 0.1,
    roughness: 0.42,
    clearcoat: 0.35,
  }),
  cyanGlow: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#22e6ff'),
    emissive: new THREE.Color('#22e6ff'),
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.4,
  }),
  tealGlow: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#16d9cb'),
    emissive: new THREE.Color('#16d9cb'),
    emissiveIntensity: 1.1,
    roughness: 0.22,
    metalness: 0.3,
  }),
  violetGlow: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#806bff'),
    emissive: new THREE.Color('#806bff'),
    emissiveIntensity: 1.25,
    roughness: 0.25,
    metalness: 0.35,
  }),
  mutedGold: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#d4af37'),
    metalness: 0.88,
    roughness: 0.22,
  }),
  glassPlatform: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0f1b2d'),
    metalness: 0.15,
    roughness: 0.12,
    transmission: 0.55,
    thickness: 0.4,
    transparent: true,
    opacity: 0.82,
  }),
};
