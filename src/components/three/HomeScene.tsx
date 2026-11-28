import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Stage from './Stage';
import { OctoMark, heroProgress, AMBER } from './OctoMark';

export interface HomeSub { slug: string; href: string; name: string; sector: string; accent: string; n: string }

function Facet({ sub, index, hovered, setHovered }: { sub: HomeSub; index: number; hovered: number; setHovered: (i: number) => void }) {
  const ref = useRef<THREE.Group>(null);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#141b4a', metalness: 0.3, roughness: 0.15, transmission: 0.2, thickness: 0.5, emissive: new THREE.Color(sub.accent), emissiveIntensity: 0.25, clearcoat: 1 }), [sub.accent]);
  const rim = useMemo(() => new THREE.MeshBasicMaterial({ color: sub.accent }), [sub.accent]);
  const a0 = (index / 8) * Math.PI * 2 + Math.PI / 2;
  useFrame((s) => {
    const g = ref.current; if (!g) return;
    const t = s.clock.elapsedTime;
    const p = heroProgress(1.1);
    const a = a0 + t * 0.06;
    const r = 3.4 + p * 2.2;
    g.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.62 + Math.sin(t + index) * 0.08, Math.sin(a) * 1.2 - p * 2);
    const on = hovered === index;
    const k = on ? 1.35 : 1;
    g.scale.lerp(new THREE.Vector3(k, k, k), 0.12);
    g.rotation.x = Math.PI / 2 + Math.sin(t * 0.6 + index) * 0.25;
    g.rotation.z += on ? 0.04 : 0.006;
    mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, on ? 1.4 : 0.28, 0.1);
  });
  return (
    <group ref={ref}>
      <mesh
        material={mat}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(index); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(-1); document.body.style.cursor = ''; }}
        onClick={() => { window.location.href = sub.href; }}
      >
        <cylinderGeometry args={[0.4, 0.4, 0.18, 8]} />
      </mesh>
      <mesh material={rim} position={[0, 0.095, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 8]}>
        <ringGeometry args={[0.34, 0.39, 8]} />
      </mesh>
    </group>
  );
}

function Orbit() {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) { const a = (i / 128) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 3.4, Math.sin(a) * 3.4 * 0.62, Math.sin(a) * 1.2)); }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);
  const ref = useRef<THREE.LineLoop>(null);
  useFrame((s) => { if (ref.current) { ref.current.rotation.z = s.clock.elapsedTime * 0.0; const p = heroProgress(1.1); ref.current.scale.setScalar(1 + p * 0.65); } });
  return <lineLoop ref={ref} geometry={geo}><lineBasicMaterial color={AMBER} transparent opacity={0.22} /></lineLoop>;
}

function Stars() {
  const geo = useMemo(() => {
    const n = 1400, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const r = 8 + Math.random() * 22, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1); p[i * 3] = r * Math.sin(ph) * Math.cos(th); p[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th); p[i * 3 + 2] = r * Math.cos(ph) - 6; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return g;
  }, []);
  const ref = useRef<THREE.Points>(null);
  useFrame((s) => { if (ref.current) { ref.current.rotation.y = s.clock.elapsedTime * 0.015; ref.current.rotation.x = s.pointer.y * 0.05; } });
  return <points ref={ref} geometry={geo}><pointsMaterial size={0.04} color="#cfd3ff" transparent opacity={0.6} /></points>;
}

function Camera() {
  useFrame((s) => {
    const p = heroProgress(1.1);
    s.camera.position.x = THREE.MathUtils.lerp(s.camera.position.x, s.pointer.x * 0.6, 0.05);
    s.camera.position.y = THREE.MathUtils.lerp(s.camera.position.y, 0.4 + s.pointer.y * 0.4 - p * 1.2, 0.05);
    s.camera.position.z = 9.5 - p * 3.5;
    s.camera.lookAt(0, -p, 0);
  });
  return null;
}

/** Décale la scène à droite sur grand écran pour laisser respirer le titre. */
function Layout({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    const wide = s.size.width / s.size.height > 1.15;
    const g = ref.current; if (!g) return;
    g.position.set(wide ? 2.3 : 0, wide ? 0.35 : 2.1, 0);
    g.scale.setScalar(wide ? 0.92 : 0.78);
  });
  return <group ref={ref}>{children}</group>;
}

export default function HomeScene({ subs, hint }: { subs: HomeSub[]; hint: string }) {
  const [hovered, setHovered] = useState(-1);
  const h = subs[hovered];
  return (
    <>
      <Stage camera={[0, 0.4, 9.5]} fov={42}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 6]} intensity={2.4} />
        <pointLight position={[-5, -2, 4]} intensity={40} color={AMBER} />
        <pointLight position={[5, 3, -3]} intensity={30} color="#6C8CFF" />
        <Camera />
        <Layout>
          <OctoMark scale={0.82} glow={1.2} />
          <Orbit />
          {subs.map((s, i) => <Facet key={s.slug} sub={s} index={i} hovered={hovered} setHovered={setHovered} />)}
        </Layout>
        <Stars />
      </Stage>
      <div className="home-hover" aria-live="polite" style={{ ['--sub' as string]: h?.accent ?? 'var(--amber)' }}>
        {h ? (<><span>{h.n}</span><b>{h.name}</b><em>{h.sector}</em></>) : <em>{hint}</em>}
      </div>
    </>
  );
}
