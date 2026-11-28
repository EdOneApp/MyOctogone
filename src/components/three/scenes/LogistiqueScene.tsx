import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroProgress } from '../OctoMark';

/** Logistique : terminal à conteneurs, portique qui déplace une boîte, navire qui accoste. */
const PALETTE = ['#2EC4B6', '#FBB040', '#E4572E', '#3A86FF', '#F5F2EA', '#8338EC', '#1f6f68'];

function Yard() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const items = useMemo(() => {
    const out: { x: number; y: number; z: number; c: string; d: number }[] = [];
    let k = 0;
    for (let row = 0; row < 6; row++) for (let col = 0; col < 9; col++) {
      const h = 1 + ((row * 7 + col * 3) % 4);
      for (let lvl = 0; lvl < h; lvl++) out.push({ x: -6 + col * 1.5, y: 0.35 + lvl * 0.72, z: -4 + row * 1.0 + (row > 2 ? 1.2 : 0), c: PALETTE[(k++ * 5 + row) % PALETTE.length], d: (row + col) * 0.05 + lvl * 0.12 });
    }
    return out;
  }, []);
  const geo = useMemo(() => new THREE.BoxGeometry(1.4, 0.7, 0.9), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.35 }), []);
  const m = useMemo(() => new THREE.Matrix4(), []);
  const done = useRef(false);
  const colored = useRef(false);
  useFrame((s) => {
    const mesh = ref.current; if (!mesh) return;
    const t = s.clock.elapsedTime;
    if (!done.current) {
      items.forEach((it, i) => {
        const k = THREE.MathUtils.clamp((t - it.d) / 0.6, 0, 1);
        const e = 1 - Math.pow(1 - k, 3);
        m.makeTranslation(it.x, it.y + (1 - e) * 6, it.z);
        mesh.setMatrixAt(i, m);
        if (!colored.current) mesh.setColorAt(i, new THREE.Color(it.c));
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor && !colored.current) { mesh.instanceColor.needsUpdate = true; colored.current = true; }
      if (t > 4) done.current = true;
    }
  });
  return <instancedMesh ref={ref} args={[geo, mat, items.length]} castShadow receiveShadow position={[0, 0, 0]} />;
}

function Gantry({ accent }: { accent: string }) {
  const g = useRef<THREE.Group>(null), trolley = useRef<THREE.Group>(null), box = useRef<THREE.Mesh>(null);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: accent, metalness: 0.5, roughness: 0.35 }), [accent]);
  useFrame((s) => {
    const t = s.clock.elapsedTime * 0.35;
    if (g.current) g.current.position.x = Math.sin(t) * 4;
    const cyc = (s.clock.elapsedTime * 0.25) % 1;
    if (trolley.current) trolley.current.position.z = THREE.MathUtils.lerp(-3.5, 6.2, cyc < 0.5 ? cyc * 2 : 2 - cyc * 2);
    if (box.current) box.current.position.y = -1.4 - Math.abs(Math.sin(cyc * Math.PI * 2)) * 1.2;
  });
  return (
    <group ref={g} position={[0, 0, 0]}>
      {[-4.4, 7].map((z) => [-1.1, 1.1].map((x) => <mesh key={`${z}${x}`} material={mat} position={[x, 3, z]}><boxGeometry args={[0.22, 6, 0.22]} /></mesh>))}
      {[-1.1, 1.1].map((x) => <mesh key={x} material={mat} position={[x, 6, 1.3]}><boxGeometry args={[0.3, 0.4, 12.4]} /></mesh>)}
      <group ref={trolley} position={[0, 5.7, 0]}>
        <mesh material={mat}><boxGeometry args={[2.6, 0.4, 0.8]} /></mesh>
        <mesh position={[0, -0.8, 0]}><cylinderGeometry args={[0.015, 0.015, 1.6]} /><meshBasicMaterial color="#cfd6f5" /></mesh>
        <mesh ref={box} position={[0, -1.6, 0]}><boxGeometry args={[1.4, 0.7, 0.9]} /><meshStandardMaterial color="#FBB040" metalness={0.4} roughness={0.5} /></mesh>
      </group>
    </group>
  );
}

function Ship() {
  const ref = useRef<THREE.Group>(null);
  const cont = useMemo(() => {
    const out: { p: [number, number, number]; c: string }[] = [];
    for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) for (let l = 0; l < 2; l++) out.push({ p: [-4 + i * 1.3, 1.2 + l * 0.6, -0.5 + j * 1], c: PALETTE[(i + j * 2 + l) % PALETTE.length] });
    return out;
  }, []);
  useFrame((s) => {
    const p = heroProgress(1);
    if (ref.current) { ref.current.position.x = THREE.MathUtils.lerp(16, 1.5, Math.min(1, s.clock.elapsedTime / 6) * 0.6 + p * 0.4); ref.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.8) * 0.01; ref.current.position.y = -0.4 + Math.sin(s.clock.elapsedTime) * 0.04; }
  });
  return (
    <group ref={ref} position={[16, -0.4, 9.5]}>
      <mesh><boxGeometry args={[11, 1.2, 2.6]} /><meshStandardMaterial color="#1d2a5e" metalness={0.3} roughness={0.6} /></mesh>
      <mesh position={[0, 0.6, 0]}><boxGeometry args={[11, 0.12, 2.6]} /><meshStandardMaterial color="#b13a3a" /></mesh>
      <mesh position={[4.6, 1.6, 0]}><boxGeometry args={[1.3, 2, 2.2]} /><meshStandardMaterial color="#e9e7f2" /></mesh>
      {cont.map((c, i) => <mesh key={i} position={c.p}><boxGeometry args={[1.2, 0.55, 0.9]} /><meshStandardMaterial color={c.c} roughness={0.6} /></mesh>)}
    </group>
  );
}

function Water() {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform float t; varying vec2 vUv; void main(){ float l = smoothstep(.96,1.,sin((vUv.x*60.+t*1.5)+sin(vUv.y*30.+t)*1.2)); vec3 c = mix(vec3(.02,.06,.16), vec3(.1,.5,.55), l*.6); gl_FragColor = vec4(c, .95); }',
  }), []);
  useFrame((s) => { mat.uniforms.t.value = s.clock.elapsedTime; });
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 14]} material={mat}><planeGeometry args={[80, 14]} /></mesh>;
}

export default function LogistiqueScene({ accent }: { accent: string }) {
  useFrame((s) => {
    const p = heroProgress(1);
    const a = -0.6 + s.pointer.x * 0.25 + Math.sin(s.clock.elapsedTime * 0.08) * 0.15;
    s.camera.position.set(Math.sin(a) * 20, 9 - p * 3 + s.pointer.y * 0.6, Math.cos(a) * 20 + 4);
    s.camera.lookAt(0, 1 - p, 3);
  });
  return (
    <>
      <fog attach="fog" args={['#060920', 22, 55]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#bde7ff', '#0b1033', 0.5]} />
      <directionalLight position={[10, 16, 8]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 6, 8]} intensity={60} color={accent} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}><planeGeometry args={[40, 16]} /><meshStandardMaterial color="#141a3d" roughness={0.95} /></mesh>
      <gridHelper args={[40, 40, '#22306e', '#161f4f']} position={[0, 0.01, 0]} />
      <Yard />
      <Gantry accent={accent} />
      <Ship />
      <Water />
    </>
  );
}
