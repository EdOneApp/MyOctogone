import { useEffect, useRef, useState } from 'react';

type Lang = 'fr' | 'en';
type View = 'desktop' | 'tablet' | 'mobile';
const W: Record<View, number> = { desktop: 1280, tablet: 768, mobile: 390 };

/** Vue intégrée d’un site réalisé : iframe mise à l’échelle, choix du format, repli sur les captures. */
export default function LivePreview({ title, url, live, image, mobileImage, lang }: { title: string; url?: string; live?: boolean; image: string; mobileImage?: string; lang: Lang }) {
  const fr = lang === 'fr';
  const embeddable = Boolean(url && live);
  const host = useRef<HTMLElement>(null), frame = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  const [mode, setMode] = useState<'live' | 'capture'>(embeddable ? 'live' : 'capture');
  const [view, setView] = useState<View>(() => (typeof window !== 'undefined' && window.innerWidth < 700 ? 'mobile' : 'desktop'));
  const [dim, setDim] = useState({ scale: 1, height: 760 });
  const [loaded, setLoaded] = useState(false), [slow, setSlow] = useState(false), [v, setV] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setEntered(true); io.disconnect(); } }, { rootMargin: '300px' });
    if (host.current) io.observe(host.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!entered || mode !== 'live' || loaded) return;
    const t = setTimeout(() => setSlow(true), 12000);
    return () => clearTimeout(t);
  }, [entered, mode, loaded, v]);
  useEffect(() => {
    const el = frame.current; if (!el || mode !== 'live') return;
    const ro = new ResizeObserver(() => {
      const scale = Math.min(1, el.clientWidth / W[view]);
      setDim({ scale, height: Math.round(el.clientHeight / Math.max(0.1, scale)) });
    });
    ro.observe(el); return () => ro.disconnect();
  }, [view, mode, entered]);

  const reload = () => { setLoaded(false); setSlow(false); setV((x) => x + 1); };
  const capture = view === 'mobile' ? mobileImage || image : image;
  const hostName = url ? new URL(url).hostname : title;

  return (
    <section ref={host} className="lp" aria-label={fr ? `Aperçu de ${title}` : `${title} preview`}>
      <div className="lp-bar">
        <div className="seg" role="group" aria-label={fr ? 'Mode d’aperçu' : 'Preview mode'}>
          {embeddable && <button aria-pressed={mode === 'live'} onClick={() => { setLoaded(false); setSlow(false); setMode('live'); }}><span className="dot" />{fr ? 'Site en direct' : 'Live site'}</button>}
          <button aria-pressed={mode === 'capture'} onClick={() => setMode('capture')}>{fr ? 'Captures' : 'Captures'}</button>
        </div>
        <div className="seg" role="group" aria-label={fr ? 'Format' : 'Format'}>
          {(['desktop', 'tablet', 'mobile'] as View[]).map((x) => (
            <button key={x} aria-pressed={view === x} onClick={() => setView(x)}>
              {x === 'desktop' ? (fr ? 'Ordinateur' : 'Desktop') : x === 'tablet' ? (fr ? 'Tablette' : 'Tablet') : 'Mobile'}
            </button>
          ))}
        </div>
        {url && <a className="btn sm ghost" href={url} target="_blank" rel="noopener noreferrer">{url.includes('github.com') ? (fr ? 'Voir le dépôt' : 'View repository') : (fr ? 'Ouvrir le site' : 'Open site')}<i>↗</i></a>}
      </div>
      <div className="lp-stage">
        <div className={`lp-device is-${view}`}>
          <div className="lp-chrome"><i /><i /><i /><span>{hostName}</span>{mode === 'live' && embeddable && <button onClick={reload} aria-label={fr ? 'Recharger' : 'Reload'}>↻</button>}</div>
          {mode === 'live' && embeddable ? (
            <div className="lp-frame" ref={frame}>
              {entered && (
                <iframe
                  key={v}
                  src={url}
                  title={fr ? `Site ${title} en direct` : `${title} live site`}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="fullscreen"
                  style={{ width: W[view], height: dim.height, transform: `scale(${dim.scale})`, transformOrigin: 'top left' }}
                  onLoad={() => { setLoaded(true); setSlow(false); }}
                />
              )}
              {!loaded && <div className="lp-loading"><span className="spinner" /><p>{fr ? 'Le site prend place…' : 'Loading the site…'}</p></div>}
            </div>
          ) : (
            <div className="lp-capture"><img src={capture} alt={`${title}, ${view === 'mobile' ? (fr ? 'vue mobile' : 'mobile view') : (fr ? 'vue ordinateur' : 'desktop view')}`} loading="lazy" /></div>
          )}
        </div>
      </div>
      <div className="lp-help">
        <span>{mode === 'live' ? (fr ? '↕ Faites défiler à l’intérieur de l’aperçu, cliquez, explorez.' : '↕ Scroll inside the preview, click, explore.') : (fr ? 'Captures réelles du site, faites défiler pour tout voir.' : 'Real captures, scroll to see more.')}</span>
        {mode === 'live' && <button onClick={() => setMode('capture')}>{fr ? 'L’aperçu ne s’affiche pas ? Voir les captures.' : 'Preview not showing? See captures.'}</button>}
      </div>
      {slow && mode === 'live' && !loaded && <p className="lp-help" role="status">{fr ? 'Le site met du temps à répondre. Consultez les captures ou ouvrez-le dans un nouvel onglet.' : 'The site is slow to respond. See the captures or open it in a new tab.'}</p>}
    </section>
  );
}
