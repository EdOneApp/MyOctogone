import { lazy, Suspense, useEffect, useState } from 'react';
import Stage from './Stage';

const scenes = {
  technologies: lazy(() => import('./scenes/TechScene')),
  btp: lazy(() => import('./scenes/BtpScene')),
  logistique: lazy(() => import('./scenes/LogistiqueScene')),
  finance: lazy(() => import('./scenes/FinanceScene')),
  'agro-alimentaire': lazy(() => import('./scenes/AgroScene')),
  transport: lazy(() => import('./scenes/TransportScene')),
  formation: lazy(() => import('./scenes/FormationScene')),
  securite: lazy(() => import('./scenes/SecuriteScene')),
} as const;

const cams: Record<string, [number, number, number]> = {
  technologies: [0, 1.2, 11], btp: [10, 4, 12], logistique: [-12, 9, 18], finance: [6, 5.5, 12],
  'agro-alimentaire': [0, 2.2, 12], transport: [5, 8, 16], formation: [0, 3.4, 10.5], securite: [9, 6.5, 13],
};

export default function SceneMount({ scene, accent, images }: { scene: keyof typeof scenes; accent: string; images?: string[] }) {
  const [ok, setOk] = useState(true);
  useEffect(() => {
    try { const c = document.createElement('canvas'); setOk(!!(c.getContext('webgl2') || c.getContext('webgl'))); } catch { setOk(false); }
  }, []);
  if (!ok) return null;
  const Scene = scenes[scene] as React.ComponentType<{ accent: string; images?: string[] }>;
  return (
    <Stage camera={cams[scene] ?? [0, 2, 12]} fov={42}>
      <Suspense fallback={null}>
        <Scene accent={accent} images={images} />
      </Suspense>
    </Stage>
  );
}
