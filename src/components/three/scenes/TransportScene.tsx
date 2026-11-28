import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroProgress } from '../OctoMark';

/** Transport : une boucle routière de nuit, bus et navettes qui roulent, ville en volumes, lampadaires. */
function useLoop() {
  return useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-9, 0, -2), new THREE.Vector3(-5, 0, -6.5), new THREE.Vector3(2, 0, -6), new THREE.Vector3(8, 0, -4),
    new THREE.Vector3(9.5, 0, 1.5), new THREE.Vector3(5, 0, 5.5), new THREE.Vector3(-1, 0, 3.5), new THREE.Vector3(-6, 0, 6), new THREE.Vector3(-10, 0, 3),
  ], true, 'catmullrom', 0.5), []);
}

function Road({ curve }: { curve: THREE.CatmullRomCurve3 }) {
  const { road, dash } = useMemo(() => {
    const N = 400, pos: number[] = [], idx: number[] = [], dpos: number[] = [];
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= N; i++) {
      const u = i / N, p = curve.getPointAt(u % 1), tg = curve.getTangentAt(u % 1), side = new THREE.Vector3().crossVectors(up, tg).normalize();
      const a = p.clone().addScaledVector(side, 1.1), b = p.clone().addScaledVector(side, -1.1);
      pos.push(a.x, 0.02, a.z, b.x, 0.02, b.z);
      if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
      if (i % 4 < 2) dpos.push(p.x, 0.03, p.z);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const d = new THREE.BufferGeometry(); d.setAttribute('position', new THREE.Float32BufferAttribute(dpos, 3));
    return { road: g, dash: d };
  }, [curve]);
  return (
    <group>
      <mesh geometry={road} receiveShadow><meshStandardMaterial color="#1b1f3a" roughness={0.8} side={THREE.DoubleSide} /></mesh>
      <points geometry={dash}><pointsMaterial color="#FBB040" size={0.09} /></points>
    </group>
  );
}

function Vehicle({ curve, offset, speed, kind, color }: { curve: THREE.CatmullRomCurve3; offset: number; speed: number; kind: 'bus' | 'van' | 'truck'; color: string }) {
  const ref = useRef<THREE.Group>(null);
  const dims = kind === 'bus' ? [2.4, 0.8, 0.8] : kind === 'truck' ? [2, 0.9, 0.8] : [1.2, 0.6, 0.7];
  useFrame((s) => {
    const g = ref.current; if (!g) return;
    const u = (offset + s.clock.elapsedTime * speed * (1 + heroProgress(1) * 1.5)) % 1;
    const p = curve.getPointAt(u), t = curve.getTangentAt(u);
    const side = new THREE.Vector3(-t.z, 0, t.x).normalize();
    g.position.copy(p).addScaledVector(side, speed > 0 ? -0.45 : 0.45);
    g.rotation.y = Math.atan2(-t.z, t.x);
  });
  return (
    <group ref={ref}>
      <mesh position={[0, dims[1] / 2 + 0.15, 0]} castShadow><boxGeometry args={dims as [number, number, number]} /><meshStandardMaterial color={color} metalness={0.4} roughness={0.35} /></mesh>
      <mesh position={[0, dims[1] / 2 + 0.25, 0]}><boxGeometry args={[dims[0] * 0.92, dims[1] * 0.28, dims[2] + 0.02]} /><meshStandardMaterial color="#0b1033" emissive="#9fd3ff" emissiveIntensity={0.6} /></mesh>
      <mesh position={[dims[0] / 2 + 0.01, 0.35, 0]}><boxGeometry args={[0.02, 0.12, dims[2] * 0.8]} /><meshBasicMaterial color="#fff6d8" toneMapped={false} /></mesh>
      <mesh position={[-dims[0] / 2 - 0.01, 0.35, 0]}><boxGeometry args={[0.02, 0.1, dims[2] * 0.8]} /><meshBasicMaterial color="#ff3355" toneMapped={false} /></mesh>
      {kind === 'truck' && <mesh position={[-0.3, 1.1, 0]}><boxGeometry args={[1.3, 0.9, 0.82]} /><meshStandardMaterial color="#e9e7f2" /></mesh>}
    </group>
  );
}

function City() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const blocks = useMemo(() => {
    const out: { x: number; z: number; h: number; w: number }[] = [];
    for (let i = 0; i < 70; i++) {
      const a = (i / 70) * Math.PI * 2 * 3, r = 14 + (i % 5) * 1.6;
      out.push({ x: Math.cos(a) * r, z: Math.sin(a) * r * 0.85, h: 0.4 + ((i * 37) % 9) * 0.28, w: 0.8 + (i % 3) * 0.4 });
    }
    out.push({ x: 0.5, z: -1.5, h: 2.2, w: 1.6 }, { x: 3, z: -1.8, h: 1.4, w: 1.2 }, { x: -3.5, z: 0.2, h: 2.6, w: 1.3 });
    return out;
  }, []);
  const geo = useMemo(() => { const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, 0.5, 0); return g; }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1a2152', emissive: '#2b3a8a', emissiveIntensity: 0.25, roughness: 0.6 }), []);
  const done = useRef(false);
  useFrame(() => {
    if (done.current || !ref.current) return;
    const m = new THREE.Matrix4();
    blocks.forEach((b, i) => { m.compose(new THREE.Vector3(b.x, 0, b.z), new THREE.Quaternion(), new THREE.Vector3(b.w, b.h, b.w)); ref.current!.setMatrixAt(i, m); });
    ref.current.instanceMatrix.needsUpdate = true; done.current = true;
  });
  return <instancedMesh ref={ref} args={[geo, mat, blocks.length]} castShadow receiveShadow />;
}

function Lamps({ curve, accent }: { curve: THREE.CatmullRomCurve3; accent: string }) {
  const pts = useMemo(() => Array.from({ length: 18 }, (_, i) => { const u = i / 18, p = curve.getPointAt(u), t = curve.getTangentAt(u); const side = new THREE.Vector3(-t.z, 0, t.x).normalize(); return p.clone().addScaledVector(side, 1.5); }), [curve]);
  return (
    <group>
      {pts.map((p, i) => (
        <group key={i} position={p}>
          <mesh position={[0, 0.7, 0]}><cylinderGeometry args={[0.03, 0.03, 1.4]} /><meshStandardMaterial color="#596089" /></mesh>
          <mesh position={[0, 1.42, 0]}><sphereGeometry args={[0.09, 12, 12]} /><meshBasicMaterial color={i % 3 ? '#ffe2a8' : accent} toneMapped={false} /></mesh>
        </group>
      ))}
    </group>
  );
}

export default function TransportScene({ accent }: { accent: string }) {
  const curve = useLoop();
  useFrame((s) => {
    const p = heroProgress(1);
    const a = 0.3 + s.clock.elapsedTime * 0.03 + s.pointer.x * 0.2;
    s.camera.position.set(Math.sin(a) * 19, 10 + p * 6 + s.pointer.y * 0.5, Math.cos(a) * 19);
    s.camera.lookAt(0, 0, 0);
  });
  const fleet: { kind: 'bus' | 'van' | 'truck'; color: string }[] = [
    { kind: 'bus', color: accent }, { kind: 'van', color: '#F5F2EA' }, { kind: 'truck', color: '#FBB040' }, { kind: 'bus', color: '#6C8CFF' },
    { kind: 'van', color: accent }, { kind: 'van', color: '#2EC4B6' }, { kind: 'bus', color: '#F5F2EA' },
  ];
  return (
    <>
      <fog attach="fog" args={['#060920', 18, 44]} />
      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#8fa2ff', '#0b0b1a', 0.5]} />
      <directionalLight position={[-8, 12, 6]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 5, 0]} intensity={70} color={accent} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 80]} /><meshStandardMaterial color="#0c1131" roughness={1} /></mesh>
      <Road curve={curve} />
      <Lamps curve={curve} accent={accent} />
      <City />
      {fleet.map((f, i) => <Vehicle key={i} curve={curve} offset={i / fleet.length} speed={i % 2 ? 0.028 : 0.022} kind={f.kind} color={f.color} />)}
    </>
  );
}
