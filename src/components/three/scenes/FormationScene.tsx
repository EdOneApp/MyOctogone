import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroProgress } from '../OctoMark';

/** Formation : un livre ouvert dont les pages tournent, des savoirs en orbite, une toque qui flotte. */
function pageGeo(curl = 0.35) {
  const g = new THREE.PlaneGeometry(2.2, 3, 24, 1);
  g.translate(1.1, 0, 0);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin((x / 2.2) * Math.PI) * curl); }
  g.computeVertexNormals();
  return g;
}

function Book({ accent }: { accent: string }) {
  const flips = useRef<(THREE.Mesh | null)[]>([]);
  const geo = useMemo(() => pageGeo(), []);
  const paper = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f5f2ea', roughness: 0.9, side: THREE.DoubleSide }), []);
  const lines = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 360; const x = c.getContext('2d')!;
    x.fillStyle = '#f5f2ea'; x.fillRect(0, 0, 256, 360); x.fillStyle = '#c9c3d9';
    for (let i = 0; i < 18; i++) x.fillRect(28, 36 + i * 17, 120 + ((i * 53) % 80), 5);
    x.fillStyle = accent; x.fillRect(28, 14, 70, 9);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, [accent]);
  const printed = useMemo(() => new THREE.MeshStandardMaterial({ map: lines, roughness: 0.9, side: THREE.DoubleSide }), [lines]);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    flips.current.forEach((m, i) => {
      if (!m) return;
      const ph = ((t * 0.35 + i / 4) % 1);
      const k = THREE.MathUtils.smoothstep(ph, 0.1, 0.9);
      m.rotation.y = -k * Math.PI;
      m.position.z = 0.02 + Math.sin(k * Math.PI) * 0.15;
    });
  });
  return (
    <group rotation={[-1.05, 0, 0]}>
      <mesh position={[0, 0, -0.08]}><boxGeometry args={[4.7, 3.25, 0.1]} /><meshStandardMaterial color={accent} roughness={0.5} metalness={0.2} /></mesh>
      <mesh geometry={geo} material={printed} position={[0.02, 0, 0]} />
      <mesh geometry={geo} material={printed} position={[-0.02, 0, 0]} rotation={[0, Math.PI, 0]} scale={[1, 1, -1]} />
      {[0, 1, 2, 3].map((i) => <mesh key={i} ref={(el) => { flips.current[i] = el; }} geometry={geo} material={paper} />)}
    </group>
  );
}

function Orbits({ accent }: { accent: string }) {
  const group = useRef<THREE.Group>(null);
  const shapes = useMemo(() => [new THREE.IcosahedronGeometry(0.2, 0), new THREE.OctahedronGeometry(0.22), new THREE.TorusGeometry(0.16, 0.06, 8, 20), new THREE.BoxGeometry(0.28, 0.28, 0.28), new THREE.TetrahedronGeometry(0.24)], []);
  const mats = useMemo(() => [accent, '#FBB040', '#F5F2EA', '#6C8CFF'].map((c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.4, metalness: 0.4, roughness: 0.3 })), [accent]);
  const items = useMemo(() => Array.from({ length: 36 }, (_, i) => ({ ring: i % 3, a: (i / 12) * Math.PI * 2 + (i % 3), s: shapes[i % shapes.length], m: mats[i % mats.length] })), [shapes, mats]);
  const ringGeo = useMemo(() => [3, 4.2, 5.4].map((r) => new THREE.BufferGeometry().setFromPoints(new THREE.EllipseCurve(0, 0, r, r).getPoints(96).map((p) => new THREE.Vector3(p.x, 0, p.y)))), []);
  useFrame((s) => {
    const t = s.clock.elapsedTime, p = heroProgress(1);
    const pull = 1 - Math.min(1, Math.hypot(s.pointer.x, s.pointer.y)) * 0.25;
    group.current?.children.forEach((c, i) => {
      if (!c.userData.item) return;
      const it = items[c.userData.k];
      const r = [3, 4.2, 5.4][it.ring] * pull * (1 + p * 0.4);
      const a = it.a + t * (0.25 - it.ring * 0.06) * (it.ring % 2 ? -1 : 1);
      c.position.set(Math.cos(a) * r, Math.sin(a * 2 + i) * 0.35 + it.ring * 0.2, Math.sin(a) * r);
      c.rotation.x = t + i; c.rotation.y = t * 0.7 + i;
    });
    if (group.current) group.current.rotation.x = 0.35 + s.pointer.y * 0.1;
  });
  return (
    <group ref={group}>
      {ringGeo.map((g, i) => <lineLoop key={`r${i}`} geometry={g}><lineBasicMaterial color={accent} transparent opacity={0.25} /></lineLoop>)}
      {items.map((it, k) => <mesh key={k} geometry={it.s} material={it.m} userData={{ item: true, k }} />)}
    </group>
  );
}

function Cap({ accent }: { accent: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => { const t = s.clock.elapsedTime; if (ref.current) { ref.current.position.y = 2.6 + Math.sin(t * 1.2) * 0.25 + heroProgress(1) * 1.5; ref.current.rotation.y = t * 0.5; ref.current.rotation.z = Math.sin(t) * 0.08; } });
  return (
    <group ref={ref}>
      <mesh rotation={[0, Math.PI / 4, 0]}><boxGeometry args={[1.8, 0.07, 1.8]} /><meshStandardMaterial color="#141a45" metalness={0.3} roughness={0.4} /></mesh>
      <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.55, 0.6, 0.55, 24]} /><meshStandardMaterial color="#141a45" /></mesh>
      <mesh position={[0, 0.07, 0]}><sphereGeometry args={[0.08, 12, 12]} /><meshStandardMaterial color="#FBB040" /></mesh>
      <mesh position={[0.6, -0.25, 0.6]}><cylinderGeometry args={[0.02, 0.02, 0.6]} /><meshStandardMaterial color="#FBB040" /></mesh>
      <mesh position={[0.6, -0.6, 0.6]}><coneGeometry args={[0.08, 0.2, 8]} /><meshStandardMaterial color={accent} /></mesh>
    </group>
  );
}

export default function FormationScene({ accent }: { accent: string }) {
  useFrame((s) => {
    const p = heroProgress(1);
    s.camera.position.set(s.pointer.x * 1.2, 3.4 + s.pointer.y * 0.6 - p * 1, 10.5 - p * 2);
    s.camera.lookAt(0, 0.7, 0);
  });
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 8, 6]} intensity={2.2} />
      <pointLight position={[0, 1.5, 1]} intensity={30} color="#ffe2a8" />
      <pointLight position={[-5, 3, -3]} intensity={50} color={accent} />
      <group position={[0, -0.4, 0]}>
        <Book accent={accent} />
        <Orbits accent={accent} />
        <Cap accent={accent} />
      </group>
    </>
  );
}
