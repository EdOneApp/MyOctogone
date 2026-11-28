import { Suspense, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { heroProgress } from '../OctoMark';

/** Technologies : les captures des réalisations tournent en anneau autour d’un noyau de données. */
function Screens({ images, accent }: { images: string[]; accent: string }) {
  const tex = useLoader(THREE.TextureLoader, images);
  tex.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; });
  const ring = useRef<THREE.Group>(null);
  const n = images.length;
  const R = 5.2;
  const frame = useMemo(() => new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.55 }), [accent]);
  useFrame((s) => {
    const g = ring.current; if (!g) return;
    const p = heroProgress(1);
    g.rotation.y = s.clock.elapsedTime * 0.08 + p * 2.4 + s.pointer.x * 0.25;
    g.rotation.x = -0.08 + s.pointer.y * 0.06;
    g.position.y = -p * 1.5;
  });
  return (
    <group ref={ring} rotation={[0, 0, 0.06]}>
      {tex.map((t, i) => {
        const a = (i / n) * Math.PI * 2;
        const img = t.image as HTMLImageElement | undefined;
        const ratio = img && img.width ? Math.min(img.height / img.width, 0.72) : 0.6;
        const w = 2.5, h = w * ratio;
        // recadre le haut de la capture
        const tt = t.clone(); tt.repeat.set(1, Math.min(1, (ratio * (img?.width ?? 1)) / (img?.height ?? 1))); tt.offset.set(0, 1 - tt.repeat.y); tt.needsUpdate = true;
        return (
          <group key={i} position={[Math.sin(a) * R, Math.sin(i * 1.7) * 0.5, Math.cos(a) * R]} rotation={[0, a, 0]}>
            <mesh position={[0, 0, -0.012]} material={frame}><planeGeometry args={[w + 0.08, h + 0.08]} /></mesh>
            <mesh><planeGeometry args={[w, h]} /><meshBasicMaterial map={tt} side={THREE.DoubleSide} toneMapped={false} /></mesh>
          </group>
        );
      })}
    </group>
  );
}

function Core({ accent }: { accent: string }) {
  const a = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (a.current) { a.current.rotation.x = t * 0.3; a.current.rotation.y = t * 0.4; }
    if (b.current) { b.current.rotation.y = -t * 0.25; b.current.scale.setScalar(1 + Math.sin(t * 2) * 0.04); }
  });
  return (
    <group>
      <mesh ref={a}><icosahedronGeometry args={[1.3, 1]} /><meshBasicMaterial color={accent} wireframe transparent opacity={0.6} /></mesh>
      <mesh ref={b}><icosahedronGeometry args={[0.75, 3]} /><meshStandardMaterial color="#0e1440" emissive={accent} emissiveIntensity={0.9} metalness={0.6} roughness={0.2} /></mesh>
    </group>
  );
}

function Packets({ accent }: { accent: string }) {
  const ref = useRef<THREE.Points>(null);
  const n = 700;
  const { geo, speed } = useMemo(() => {
    const p = new Float32Array(n * 3), sp = new Float32Array(n);
    for (let i = 0; i < n; i++) { const r = 1.6 + Math.random() * 7, a = Math.random() * Math.PI * 2; p[i * 3] = Math.cos(a) * r; p[i * 3 + 1] = (Math.random() - 0.5) * 10; p[i * 3 + 2] = Math.sin(a) * r; sp[i] = 0.4 + Math.random(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return { geo: g, speed: sp };
  }, []);
  useFrame((_, dt) => {
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < n; i++) { let y = pos.getY(i) + speed[i] * dt * 0.8; if (y > 5) y = -5; pos.setY(i, y); }
    pos.needsUpdate = true;
  });
  return <points ref={ref} geometry={geo}><pointsMaterial size={0.045} color={accent} transparent opacity={0.8} /></points>;
}

export default function TechScene({ accent, images = [] }: { accent: string; images?: string[] }) {
  useFrame((s) => {
    const p = heroProgress(1);
    s.camera.position.set(s.pointer.x * 0.5, 1.4 + s.pointer.y * 0.3 - p * 0.5, 13.5 - p * 2);
    s.camera.lookAt(0, -p, 0);
  });
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 0, 0]} intensity={30} color={accent} />
      <pointLight position={[4, 5, 6]} intensity={40} color="#FBB040" />
      <Core accent={accent} />
      <Packets accent={accent} />
      <Suspense fallback={null}>{images.length > 0 && <Screens images={images} accent={accent} />}</Suspense>
    </>
  );
}
