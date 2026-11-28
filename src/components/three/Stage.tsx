import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';

/**
 * Toile commune à toutes les scènes : met en pause le rendu quand le héros sort de l’écran
 * et limite la densité de pixels sur mobile.
 */
export default function Stage({ children, camera, className, fov = 45 }: { children: ReactNode; camera: [number, number, number]; className?: string; fov?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const small = typeof window !== 'undefined' && window.innerWidth < 760;
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '80px' });
    io.observe(el);
    const vis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);
  return (
    <div ref={host} className={className} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, small ? 1.5 : 1.8]}
        camera={{ position: camera, fov: small ? fov + 12 : fov }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        shadows={!small}
      >
        {children}
      </Canvas>
    </div>
  );
}
