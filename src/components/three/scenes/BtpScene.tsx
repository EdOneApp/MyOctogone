import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroProgress } from '../OctoMark';

/** BTP : un immeuble passe du bleu de plan au béton, étage par étage, sous une grue à tour. */
const FLOORS = 12;

function Tower({ accent }: { accent: string }) {
  const floors = useRef<(THREE.Group | null)[]>([]);
  const box = useMemo(() => new THREE.BoxGeometry(3, 0.62, 2.2), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(box), [box]);
  const slab = useMemo(() => new THREE.BoxGeometry(3.3, 0.08, 2.5), []);
  const concrete = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c9c4bb', roughness: 0.85, metalness: 0.05, transparent: true }), []);
  const glass = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1a2a5c', emissive: new THREE.Color('#FBB040'), emissiveIntensity: 0, roughness: 0.1, metalness: 0.8, transparent: true }), []);
  const line = useMemo(() => new THREE.LineBasicMaterial({ color: '#7fb4ff', transparent: true, opacity: 0.9 }), []);
  const win = useMemo(() => new THREE.PlaneGeometry(0.42, 0.34), []);
  useFrame((s) => {
    const p = heroProgress(0.9);
    const built = 2 + p * (FLOORS - 1.5) + Math.min(1.5, s.clock.elapsedTime * 0.8);
    floors.current.forEach((g, i) => {
      if (!g) return;
      const k = THREE.MathUtils.clamp(built - i, 0, 1);
      const solid = g.children[0] as THREE.Mesh;
      (solid.material as THREE.MeshStandardMaterial).opacity = k;
      solid.scale.y = 0.001 + k;
      g.children.forEach((c, j) => { if (j === 2) c.visible = k > 0.6; else if (j > 2) c.visible = k > 0.85; });
      ((g.children[1] as THREE.LineSegments).material as THREE.LineBasicMaterial).opacity = 0.9 - k * 0.75;
    });
    glass.emissiveIntensity = 0.25 + p * 1.2;
    void accent;
  });
  return (
    <group position={[0.6, -3.2, 0]}>
      {Array.from({ length: FLOORS }).map((_, i) => (
        <group key={i} position={[0, 0.33 + i * 0.66, 0]} ref={(el) => { floors.current[i] = el; }}>
          <mesh geometry={box} material={concrete.clone()} castShadow receiveShadow />
          <lineSegments geometry={edges} material={line.clone()} />
          <mesh geometry={slab} material={concrete} position={[0, 0.33, 0]} />
          {[-1.05, -0.35, 0.35, 1.05].map((x) => <mesh key={x} geometry={win} material={glass} position={[x, 0, 1.105]} />)}
        </group>
      ))}
    </group>
  );
}

function Crane({ accent }: { accent: string }) {
  const jib = useRef<THREE.Group>(null);
  const hook = useRef<THREE.Group>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: accent, metalness: 0.4, roughness: 0.45 }), [accent]);
  const mast = useMemo(() => {
    const g = new THREE.Group();
    const bar = new THREE.BoxGeometry(0.06, 0.06, 0.06);
    for (let i = 0; i < 26; i++) {
      for (const [x, z] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) { const m = new THREE.Mesh(bar, mat); m.position.set(x, i * 0.42, z); m.scale.y = 7; g.add(m); }
      const d = new THREE.Mesh(bar, mat); d.position.set(0, i * 0.42 + 0.21, 0.22); d.scale.set(8.5, 1, 1); d.rotation.z = i % 2 ? 0.75 : -0.75; g.add(d);
      const d2 = d.clone(); d2.position.z = -0.22; g.add(d2);
    }
    return g;
  }, [mat]);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (jib.current) jib.current.rotation.y = Math.sin(t * 0.25) * 0.9 - 0.4;
    if (hook.current) { hook.current.position.y = -2.4 - Math.sin(t * 0.5) * 1.2; hook.current.rotation.y = Math.sin(t * 0.7) * 0.3; }
  });
  return (
    <group position={[-3.2, -3.2, -1.2]}>
      <primitive object={mast} />
      <group ref={jib} position={[0, 10.9, 0]}>
        <mesh material={mat} position={[2.6, 0, 0]}><boxGeometry args={[7.6, 0.32, 0.32]} /></mesh>
        <mesh material={mat} position={[-1.6, 0, 0]}><boxGeometry args={[3, 0.34, 0.34]} /></mesh>
        <mesh position={[-2.6, -0.45, 0]}><boxGeometry args={[0.8, 0.8, 0.7]} /><meshStandardMaterial color="#3a3f5c" /></mesh>
        <mesh material={mat} position={[0, 1, 0]}><boxGeometry args={[0.24, 2, 0.24]} /></mesh>
        <group position={[4.2, 0, 0]}>
          <mesh position={[0, -1.2, 0]}><cylinderGeometry args={[0.012, 0.012, 2.4]} /><meshBasicMaterial color="#d6d9ee" /></mesh>
          <group ref={hook}>
            <mesh material={mat}><boxGeometry args={[1.8, 0.16, 0.24]} /></mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

function Blueprint() {
  return (
    <group position={[0, -3.2, 0]}>
      <gridHelper args={[40, 80, '#3d63b8', '#1b2a62']} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow><planeGeometry args={[60, 60]} /><meshStandardMaterial color="#0a1238" roughness={1} /></mesh>
    </group>
  );
}

export default function BtpScene({ accent }: { accent: string }) {
  useFrame((s) => {
    const p = heroProgress(0.9);
    const a = 0.7 + s.clock.elapsedTime * 0.04 + s.pointer.x * 0.2;
    s.camera.position.set(Math.sin(a) * 15, 3 + p * 5 + s.pointer.y * 0.5, Math.cos(a) * 15);
    s.camera.lookAt(0, 1.2 + p * 2.5, 0);
  });
  return (
    <>
      <fog attach="fog" args={['#060920', 18, 42]} />
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#9db8ff', '#1a1306', 0.6]} />
      <directionalLight position={[8, 14, 6]} intensity={2.6} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 2, 4]} intensity={40} color={accent} />
      <Blueprint />
      <Tower accent={accent} />
      <Crane accent={accent} />
    </>
  );
}
