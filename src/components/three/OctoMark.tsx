import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Le monogramme Octogone en volume : quatre secteurs d’anneau extrudés + le point ambre.
 * Géométrie relevée sur logo.jpeg : deux anneaux de rayon 0,8 → 1,2 centrés en x = ±1,01.
 */
export const IVORY = '#F5F2EA';
export const AMBER = '#FBB040';

type Piece = { cx: number; start: number; arc: number; color: string };
export const PIECES: Piece[] = [
  { cx: -1.01, start: Math.PI, arc: Math.PI / 2, color: IVORY }, // bas gauche
  { cx: -1.01, start: 0, arc: Math.PI / 2, color: IVORY }, // haut droit
  { cx: 1.01, start: Math.PI / 2, arc: Math.PI / 2, color: IVORY }, // haut gauche
  { cx: 1.01, start: Math.PI, arc: Math.PI, color: AMBER }, // demi-anneau bas
];

export function ringSector(start: number, arc: number, rIn = 0.8, rOut = 1.2, depth = 0.26) {
  const s = new THREE.Shape();
  s.absarc(0, 0, rOut, start, start + arc, false);
  s.absarc(0, 0, rIn, start + arc, start, true);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 3, curveSegments: 48 });
  g.translate(0, 0, -depth / 2);
  return g;
}

/** Progression 0→1 de l’assemblage. `assemble` à 1 = logo en place. */
export function OctoMark({ assemble = 1, spin = true, scale = 1, glow = 1 }: { assemble?: number | { current: number }; spin?: boolean; scale?: number; glow?: number }) {
  const group = useRef<THREE.Group>(null);
  const parts = useRef<(THREE.Object3D | null)[]>([]);
  const geos = useMemo(() => PIECES.map((p) => ringSector(p.start, p.arc)), []);
  const scatter = useMemo(
    () =>
      [...PIECES, null].map((_, i) => ({
        pos: new THREE.Vector3((i % 2 ? 1 : -1) * (3 + i), (i - 2) * 1.6, -6 - i * 1.5),
        rot: new THREE.Euler(i * 1.3, i * 0.9 + 1, i * 0.7),
      })),
    [],
  );
  const ivory = useMemo(() => new THREE.MeshStandardMaterial({ color: IVORY, metalness: 0.35, roughness: 0.28 }), []);
  const amber = useMemo(() => new THREE.MeshStandardMaterial({ color: AMBER, metalness: 0.55, roughness: 0.25, emissive: new THREE.Color(AMBER), emissiveIntensity: 0.18 * glow }), [glow]);

  useFrame((state) => {
    const a = typeof assemble === 'number' ? assemble : assemble.current;
    const t = state.clock.elapsedTime;
    parts.current.forEach((o, i) => {
      if (!o) return;
      const k = THREE.MathUtils.clamp(a * 1.6 - i * 0.15, 0, 1);
      const e = 1 - Math.pow(1 - k, 4);
      const target = i < 4 ? new THREE.Vector3(PIECES[i].cx, 0, 0) : new THREE.Vector3(-1.0, -0.03, 0.05);
      o.position.lerpVectors(scatter[i].pos, target, e);
      o.rotation.set(scatter[i].rot.x * (1 - e), scatter[i].rot.y * (1 - e), scatter[i].rot.z * (1 - e));
      if (i === 4) {
        const s = e < 1 ? e : 1 + Math.sin(t * 2.2) * 0.04;
        o.scale.setScalar(s);
      }
    });
    if (group.current && spin) {
      group.current.rotation.y = Math.sin(t * 0.35) * 0.35 + state.pointer.x * 0.25;
      group.current.rotation.x = Math.cos(t * 0.3) * 0.08 - state.pointer.y * 0.15;
    }
  });

  return (
    <group ref={group} scale={scale}>
      {PIECES.map((p, i) => (
        <mesh key={i} ref={(el) => { parts.current[i] = el; }} geometry={geos[i]} material={p.color === AMBER ? amber : ivory} castShadow />
      ))}
      <mesh ref={(el) => { parts.current[4] = el; }} material={amber}>
        <sphereGeometry args={[0.29, 48, 48]} />
      </mesh>
    </group>
  );
}

/** Progression de défilement 0→1 sur la hauteur du héros, lue dans useFrame. */
export function heroProgress(factor = 1) {
  if (typeof window === 'undefined') return 0;
  return THREE.MathUtils.clamp(window.scrollY / (window.innerHeight * factor), 0, 1);
}

export function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
