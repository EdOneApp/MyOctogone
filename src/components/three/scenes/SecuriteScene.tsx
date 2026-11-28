import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { heroProgress } from '../OctoMark';

/** Sécurité : un site protégé par un dôme, balayage radar, caméras et alertes levées au passage du faisceau. */
const R = 7;

function Dome({ accent }: { accent: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => { if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.05; });
  return (
    <group>
      <mesh ref={ref}><sphereGeometry args={[R, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshBasicMaterial color={accent} wireframe transparent opacity={0.16} /></mesh>
      <mesh><sphereGeometry args={[R * 0.995, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshBasicMaterial color={accent} transparent opacity={0.04} side={THREE.BackSide} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><ringGeometry args={[R - 0.06, R, 128]} /><meshBasicMaterial color={accent} /></mesh>
      {[2.3, 4.6].map((r) => <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}><ringGeometry args={[r - 0.02, r, 96]} /><meshBasicMaterial color={accent} transparent opacity={0.35} /></mesh>)}
    </group>
  );
}

function Sweep({ accent, angle }: { accent: string; angle: { current: number } }) {
  const ref = useRef<THREE.Group>(null);
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { c: { value: new THREE.Color(accent) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 c; varying vec3 vP; void main(){ float a = clamp(atan(vP.y, vP.x) / .9, 0., 1.); float r = length(vP.xy) / 7.; gl_FragColor = vec4(c, pow(a, 2.5) * .6 * (.4 + r)); }',
  }), [accent]);
  useFrame((_, dt) => { angle.current = (angle.current + dt * 1.1) % (Math.PI * 2); if (ref.current) ref.current.rotation.y = -angle.current; });
  return <group ref={ref} position={[0, 0.05, 0]}><mesh material={mat} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[R, 48, 0, 0.9]} /></mesh></group>;
}

function Site() {
  const blocks = useMemo(() => [[-2, 1.4, 1.6, 2], [1.8, 2.2, 2.2, 1.6], [0, 0.9, 1.2, 1.2], [-1.2, 1.1, 1, -2.6], [2.6, 1.6, 1.4, -2.2], [-3.6, 0.8, 1.2, -0.4]], []);
  return (
    <group>
      {blocks.map(([x, h, w, z], i) => (
        <mesh key={i} position={[x, h / 2, z]} castShadow receiveShadow><boxGeometry args={[w, h, w * 0.9]} /><meshStandardMaterial color="#1b2358" emissive="#2a3a90" emissiveIntensity={0.25} roughness={0.5} /></mesh>
      ))}
    </group>
  );
}

function Alerts({ angle }: { angle: { current: number } }) {
  const pts = useMemo(() => Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + i, r = 1.5 + ((i * 7) % 5); return { a: ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2), x: Math.cos(a) * r, z: Math.sin(a) * r, cleared: 0 }; }), []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const red = useMemo(() => new THREE.Color('#FF4D5E'), []), green = useMemo(() => new THREE.Color('#3ddc84'), []);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    pts.forEach((p, i) => {
      const m = refs.current[i]; if (!m) return;
      const sweepA = (Math.PI * 2 - angle.current) % (Math.PI * 2);
      const pa = (Math.atan2(-p.z, p.x) + Math.PI * 2) % (Math.PI * 2);
      const diff = Math.abs(((sweepA - pa + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      if (diff < 0.08) p.cleared = t;
      const since = t - p.cleared;
      const ok = since < 2.5 && p.cleared > 0;
      (m.material as THREE.MeshBasicMaterial).color.copy(ok ? green : red);
      m.scale.setScalar(ok ? 1 : 1 + Math.sin(t * 6 + i) * 0.35);
    });
  });
  return (
    <group>
      {pts.map((p, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} position={[p.x, 0.15, p.z]}><sphereGeometry args={[0.09, 12, 12]} /><meshBasicMaterial color="#FF4D5E" toneMapped={false} /></mesh>
      ))}
    </group>
  );
}

function Cameras({ accent }: { accent: string }) {
  const g = useRef<THREE.Group>(null);
  const posts = useMemo(() => Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2; return [Math.cos(a) * (R - 0.8), Math.sin(a) * (R - 0.8)] as const; }), []);
  useFrame((s) => { g.current?.children.forEach((c, i) => { const head = c.children[1]; if (head) head.rotation.y = Math.sin(s.clock.elapsedTime * 0.6 + i) * 0.8 + Math.atan2(c.position.x, c.position.z) + Math.PI; }); });
  return (
    <group ref={g}>
      {posts.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 1, 0]}><cylinderGeometry args={[0.05, 0.06, 2]} /><meshStandardMaterial color="#4a5180" /></mesh>
          <group position={[0, 2.05, 0]}>
            <mesh position={[0, 0, 0.18]}><boxGeometry args={[0.22, 0.2, 0.5]} /><meshStandardMaterial color="#e9e7f2" /></mesh>
            <mesh position={[0, 0, 0.44]}><circleGeometry args={[0.06, 16]} /><meshBasicMaterial color={accent} toneMapped={false} /></mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

export default function SecuriteScene({ accent }: { accent: string }) {
  const angle = useRef(0);
  useFrame((s) => {
    const p = heroProgress(1);
    const a = 0.6 + s.clock.elapsedTime * 0.03 + s.pointer.x * 0.2;
    const d = 16 - p * 3;
    s.camera.position.set(Math.sin(a) * d, 6.5 + p * 7 + s.pointer.y * 0.5, Math.cos(a) * d);
    s.camera.lookAt(0, 1, 0);
  });
  return (
    <>
      <fog attach="fog" args={['#060920', 18, 40]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[6, 12, 4]} intensity={1.8} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 4, 0]} intensity={40} color={accent} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 80]} /><meshStandardMaterial color="#0a0f2e" roughness={1} /></mesh>
      <gridHelper args={[40, 40, '#1d275f', '#121a46']} position={[0, 0.005, 0]} />
      <Site />
      <Dome accent={accent} />
      <Sweep accent={accent} angle={angle} />
      <Alerts angle={angle} />
      <Cameras accent={accent} />
    </>
  );
}
