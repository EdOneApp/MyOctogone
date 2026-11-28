import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { OctoMark, AMBER } from './OctoMark';

const SUBS = ['#6C8CFF', '#FF8A3D', '#2EC4B6', '#57E39A', '#B5D334', '#F25CA2', '#A78BFA', '#FF4D5E'];

function Ring8() {
  const group = useRef<THREE.Group>(null);
  const mats = useMemo(() => SUBS.map((c) => new THREE.MeshStandardMaterial({ color: '#1a2150', emissive: new THREE.Color(c), emissiveIntensity: 0, metalness: 0.4, roughness: 0.4 })), []);
  const geo = useMemo(() => new THREE.CylinderGeometry(0.16, 0.16, 0.08, 8), []);
  const edge = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push(new THREE.Vector3(Math.cos(a) * 3.1, Math.sin(a) * 3.1, 0));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);
  const lineMat = useMemo(() => new THREE.LineBasicMaterial({ color: AMBER, transparent: true, opacity: 0 }), []);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    const lit = THREE.MathUtils.clamp((t - 0.4) / 2.6, 0, 1) * 8;
    mats.forEach((m, i) => { m.emissiveIntensity = THREE.MathUtils.lerp(m.emissiveIntensity, lit > i ? 2.2 : 0, 0.12); });
    lineMat.opacity = THREE.MathUtils.clamp((t - 2.6) / 0.8, 0, 0.55);
    if (group.current) group.current.rotation.z = -t * 0.12;
  });
  return (
    <group ref={group}>
      {mats.map((m, i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 2;
        return <mesh key={i} geometry={geo} material={m} position={[Math.cos(a) * 3, Math.sin(a) * 3, 0]} rotation={[Math.PI / 2, 0, 0]} />;
      })}
      <lineLoop geometry={edge} material={lineMat} />
    </group>
  );
}

function Dust() {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const n = 900, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * 30; p[i * 3 + 1] = (Math.random() - 0.5) * 18; p[i * 3 + 2] = (Math.random() - 0.5) * 14 - 4; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return g;
  }, []);
  useFrame((s) => { if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.02; });
  return <points ref={ref} geometry={geo}><pointsMaterial size={0.035} color="#c9ccef" transparent opacity={0.55} sizeAttenuation /></points>;
}

function Rig() {
  const assemble = useRef(0);
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    assemble.current = THREE.MathUtils.clamp((t - 0.15) / 2.1, 0, 1);
    s.camera.position.z = THREE.MathUtils.lerp(s.camera.position.z, t > 3 ? 6.2 : 8, 1 - Math.pow(0.02, dt));
    s.camera.lookAt(0, 0, 0);
  });
  return <OctoMark assemble={assemble} scale={1} glow={1.4} />;
}

export default function LoaderScene() {
  const small = typeof window !== 'undefined' && window.innerWidth < 700;
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 8], fov: small ? 62 : 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 6]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} color={AMBER} />
      <pointLight position={[4, 2, -2]} intensity={20} color="#6C8CFF" />
      <group position={[0, small ? 0.6 : 0.35, 0]}>
        <Rig />
        <Ring8 />
      </group>
      <Dust />
    </Canvas>
  );
}
