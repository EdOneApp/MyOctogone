import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroProgress } from '../OctoMark';

/** Finance : histogramme 3D qui monte, courbe de croissance qui se trace, piles de pièces. */
const COLS = 14, ROWS = 6;

function Bars({ accent }: { accent: string }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => { const g = new THREE.BoxGeometry(0.42, 1, 0.42); g.translate(0, 0.5, 0); return g; }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ metalness: 0.5, roughness: 0.25 }), []);
  const heights = useMemo(() => Array.from({ length: COLS * ROWS }, (_, i) => { const c = i % COLS, r = Math.floor(i / COLS); return 0.4 + c * 0.32 + Math.sin(c * 1.3 + r) * 0.5 + (ROWS - r) * 0.12; }), []);
  const m = useMemo(() => new THREE.Matrix4(), []), q = useMemo(() => new THREE.Quaternion(), []), sc = useMemo(() => new THREE.Vector3(), []), v = useMemo(() => new THREE.Vector3(), []);
  const colored = useRef(false);
  useFrame((s) => {
    const mesh = ref.current; if (!mesh) return;
    const t = s.clock.elapsedTime, p = heroProgress(1);
    heights.forEach((h, i) => {
      const c = i % COLS, r = Math.floor(i / COLS);
      const k = THREE.MathUtils.clamp((t - c * 0.08 - r * 0.05) / 1.2, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      const hh = Math.max(0.02, h * e * (0.85 + p * 0.5) + Math.sin(t * 1.4 + i) * 0.04);
      v.set(-COLS * 0.3 + c * 0.6, 0, -ROWS * 0.3 + r * 0.6); sc.set(1, hh, 1);
      m.compose(v, q, sc); mesh.setMatrixAt(i, m);
      if (!colored.current) mesh.setColorAt(i, new THREE.Color(r === ROWS - 1 ? accent : r % 2 ? '#24306e' : '#3a4a9a'));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor && !colored.current) { mesh.instanceColor.needsUpdate = true; colored.current = true; }
  });
  return <instancedMesh ref={ref} args={[geo, mat, COLS * ROWS]} castShadow receiveShadow />;
}

function Curve({ accent }: { accent: string }) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    const pts = Array.from({ length: 16 }, (_, i) => new THREE.Vector3(-4.6 + i * 0.62, 1.5 + i * 0.28 + Math.sin(i * 1.4) * 0.45, 2.4));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.05, 10, false);
  }, []);
  const count = geo.index ? geo.index.count : 0;
  const tip = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => new THREE.Vector3(-4.6 + i * 0.62, 1.5 + i * 0.28 + Math.sin(i * 1.4) * 0.45, 2.4))), []);
  useFrame((s) => {
    const k = THREE.MathUtils.clamp((s.clock.elapsedTime - 0.6) / 3, 0, 1) * (0.55 + heroProgress(1) * 0.45);
    geo.setDrawRange(0, Math.floor((count * k) / 6) * 6);
    if (tip.current) { tip.current.position.copy(curve.getPointAt(Math.max(0.001, k))); tip.current.scale.setScalar(1 + Math.sin(s.clock.elapsedTime * 5) * 0.2); }
  });
  return (
    <group>
      <mesh ref={ref} geometry={geo}><meshBasicMaterial color={accent} toneMapped={false} /></mesh>
      <mesh ref={tip}><sphereGeometry args={[0.14, 24, 24]} /><meshBasicMaterial color="#ffffff" /></mesh>
    </group>
  );
}

function Coins() {
  const group = useRef<THREE.Group>(null);
  const geo = useMemo(() => new THREE.CylinderGeometry(0.42, 0.42, 0.09, 40), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#FBB040', metalness: 0.9, roughness: 0.22, emissive: new THREE.Color('#7a4a00'), emissiveIntensity: 0.3 }), []);
  const stacks = [[5.6, -1.4, 9], [6.6, -0.6, 13], [5.8, 0.6, 6]] as const;
  useFrame((s) => {
    const p = heroProgress(1), t = s.clock.elapsedTime;
    group.current?.children.forEach((c, i) => {
      if (c.userData.fly) { c.rotation.x = t * 1.2 + i; c.rotation.z = t * 0.8; c.position.y = c.userData.y + Math.sin(t + i) * 0.3; return; }
      const k = THREE.MathUtils.clamp((t * 0.9 + p * 6) - c.userData.l * 0.35, 0, 1);
      c.position.y = c.userData.l * 0.1 + (1 - k) * 4; c.visible = k > 0;
    });
  });
  return (
    <group ref={group}>
      {stacks.flatMap(([x, z, n], si) => Array.from({ length: n }, (_, l) => (
        <mesh key={`${si}-${l}`} geometry={geo} material={mat} position={[x, l * 0.1, z]} userData={{ l }} rotation={[0, l * 0.3, 0]} castShadow />
      )))}
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={`f${i}`} geometry={geo} material={mat} position={[-6 + i * 2, 3.5 + (i % 3) * 0.8, -3 + (i % 2) * 2]} userData={{ fly: true, y: 3.5 + (i % 3) * 0.8 }} />
      ))}
    </group>
  );
}

export default function FinanceScene({ accent }: { accent: string }) {
  useFrame((s) => {
    const p = heroProgress(1);
    const a = 0.45 + s.pointer.x * 0.25 + Math.sin(s.clock.elapsedTime * 0.1) * 0.1;
    s.camera.position.set(Math.sin(a) * 13, 5.5 - p * 2 + s.pointer.y * 0.5, Math.cos(a) * 13);
    s.camera.lookAt(0.6, 1.4 + p, 0);
  });
  return (
    <>
      <fog attach="fog" args={['#060920', 16, 40]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 12, 8]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 4, 4]} intensity={50} color={accent} />
      <pointLight position={[6, 2, 4]} intensity={40} color="#FBB040" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 60]} /><meshStandardMaterial color="#0b1136" roughness={0.9} /></mesh>
      <gridHelper args={[30, 60, '#22306e', '#141c4c']} position={[0, 0.005, 0]} />
      <Bars accent={accent} />
      <Curve accent={accent} />
      <Coins />
    </>
  );
}
