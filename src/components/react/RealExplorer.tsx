import { useMemo, useState } from 'react';
import type { Realisation, RealGroup } from '../../data/realisations';
import { realGroups } from '../../data/realisations';

type Lang = 'fr' | 'en';
const tf = (v: { fr: string; en: string }, l: Lang) => v[l];

export default function RealExplorer({ items, lang, base }: { items: Realisation[]; lang: Lang; base: string }) {
  const [g, setG] = useState<'all' | RealGroup>('all');
  const list = useMemo(() => (g === 'all' ? items : items.filter((r) => r.groups.includes(g))), [g, items]);
  const fr = lang === 'fr';
  const href = (slug: string) => (lang === 'fr' ? `/projets/${slug}/` : `/en/projets/${slug}/`);
  return (
    <div>
      <div className="filters" role="toolbar" aria-label={fr ? 'Filtrer les réalisations' : 'Filter work'}>
        {realGroups.map((x) => {
          const n = x.id === 'all' ? items.length : items.filter((r) => r.groups.includes(x.id as RealGroup)).length;
          return <button key={x.id} aria-pressed={g === x.id} onClick={() => setG(x.id)}>{tf(x.label, lang)}<sup>{n}</sup></button>;
        })}
      </div>
      <div className="reals">
        {list.map((r) => (
          <a key={r.slug} href={href(r.slug)} className="real">
            <div className="real-media">
              <img src={`${base}${r.image}`} alt={`${r.title}, ${fr ? 'capture du site' : 'website capture'}`} loading="lazy" decoding="async" width={1272} height={716} />
              {r.mobileImage && <div className="real-phone"><img src={`${base}${r.mobileImage}`} alt="" loading="lazy" decoding="async" width={390} height={844} /></div>}
              {r.live && <span className="real-live">{fr ? 'Vue intégrée' : 'Live view'}</span>}
            </div>
            <div className="real-body">
              <small>{tf(r.category, lang)}</small>
              <h3>{r.title}</h3>
              <p>{tf(r.summary, lang)}</p>
              {r.award && <span className="real-award">★ {tf(r.award, lang)}</span>}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
