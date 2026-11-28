import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroProgress } from '../OctoMark';

/** Agro-alimentaire : un champ en rangs pousse au défilement, balancé par le vent, sous un soleil qui se lève. */
const ROWS = 22, PER = 34;

function windMaterial(color: string, uniforms: { t: { value: number }; grow: { value: number } }) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.7, flatShading: true });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.t = uniforms.t; sh.uniforms.grow = uniforms.grow;
    sh.vertexShader = 'uniform float t; uniform float grow;\n' + sh.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       vec4 wp = instanceMatrix * vec4(0.,0.,0.,1.);
       float g = clamp(grow * 1.6 - (wp.z + 10.) * 0.035, 0.04, 1.);
       transformed.y *= g;
       float h = max(transformed.y, 0.);
       transformed.x += sin(t * 1.6 + wp.x * .5 + wp.z * .3) * .12 * h;
       transformed.z += cos(t * 1.2 + wp.x * .4) * .05 * h;`,
    );
  };
  return m;
}

function Field({ accent }: { accent: string }) {
  const uniforms = useMemo(() => ({ t: { value: 0 }, grow: { value: 0 } }), []);
  const stalk = useMemo(() => { const g = new THREE.ConeGeometry(0.09, 1.5, 5, 4); g.translate(0, 0.75, 0); return g; }, []);
  const leaf = useMemo(() => { const g = new THREE.ConeGeometry(0.22, 0.9, 4, 3); g.translate(0, 0.45, 0); g.rotateZ(0.7); return g; }, []);
  const head = useMemo(() => { const g = new THREE.IcosahedronGeometry(0.16, 0); g.scale(1, 1.6, 1); g.translate(0, 1.55, 0); return g; }, []);
  const ms = useMemo(() => [windMaterial('#3f7d2a', uniforms), windMaterial('#5ea33a', uniforms), windMaterial(accent, uniforms)], [accent, uniforms]);
  const refs = [useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null), useRef<THREE.InstancedMesh>(null)];
  const n = ROWS * PER;
  const placed = useRef(false);
  useFrame((s) => {
    uniforms.t.value = s.clock.elapsedTime;
    const target = Math.min(1, s.clock.elapsedTime / 3) * 0.45 + heroProgress(0.9) * 0.75;
    uniforms.grow.value = THREE.MathUtils.lerp(uniforms.grow.value, target, 0.06);
    if (placed.current) return;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    for (let r = 0; r < ROWS; r++) for (let i = 0; i < PER; i++) {
      const k = r * PER + i;
      const rnd = Math.sin(k * 12.9898) * 43758.5453; const fr = rnd - Math.floor(rnd);
      v.set(-17 + i * 1.02 + fr * 0.3, 0, -10 + r * 0.95 + (fr - 0.5) * 0.2);
      e.set(0, fr * Math.PI * 2, 0); q.setFromEuler(e); const s2 = 0.75 + fr * 0.5; sc.set(s2, s2, s2);
      m.compose(v, q, sc);
      refs.forEach((rf) => rf.current?.setMatrixAt(k, m));
    }
    refs.forEach((rf) => { if (rf.current) rf.current.instanceMatrix.needsUpdate = true; });
    placed.current = true;
  });
  return (
    <group>
      <instancedMesh ref={refs[0]} args={[stalk, ms[0], n]} castShadow />
      <instancedMesh ref={refs[1]} args={[leaf, ms[1], n]} />
      <instancedMesh ref={refs[2]} args={[head, ms[2], n]} />
    </group>
  );
}

function Sun() {
  const ref = useRef<THREE.Group>(null);
  const light = useRef<THREE.DirectionalLight>(null);
  useFrame((s) => {
    const p = Math.min(1, heroProgress(0.9) + s.clock.elapsedTime * 0.04);
    const a = Math.PI * (0.92 - p * 0.42);
    if (ref.current) ref.current.position.set(Math.cos(a) * 26, Math.sin(a) * 14 - 1, -24);
    if (light.current && ref.current) light.current.position.copy(ref.current.position);
    s.scene.fog && (s.scene.fog as THREE.Fog).color.lerpColors(new THREE.Color('#2a1530'), new THREE.Color('#0d1a3a'), p);
  });
  return (
    <>
      <group ref={ref}>
        <mesh><sphereGeometry args={[2.4, 32, 32]} /><meshBasicMaterial color="#FBB040" toneMapped={false} fog={false} /></mesh>
        <mesh><sphereGeometry args={[3.6, 32, 32]} /><meshBasicMaterial color="#FBB040" transparent opacity={0.18} fog={false} /></mesh>
      </group>
      <directionalLight ref={light} intensity={2.6} color="#ffd9a0" castShadow />
    </>
  );
}

export default function AgroScene({ accent }: { accent: string }) {
  useFrame((s) => {
    const p = heroProgress(0.9);
    s.camera.position.set(s.pointer.x * 1.2, 2.2 + p * 3 + s.pointer.y * 0.4, 12 - p * 3);
    s.camera.lookAt(0, 0.8, -4);
  });
  return (
    <>
      <fog attach="fog" args={['#2a1530', 14, 40]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#ffd6a0', '#1b2a10', 0.7]} />
      <Sun />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 60]} /><meshStandardMaterial color="#2a1d12" roughness={1} /></mesh>
      {Array.from({ length: ROWS }).map((_, r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -10 + r * 0.95]}><planeGeometry args={[40, 0.35]} /><meshStandardMaterial color="#3a2817" roughness={1} /></mesh>
      ))}
      <Field accent={accent} />
    </>
  );
}
