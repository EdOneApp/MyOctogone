import { useEffect, useMemo, useState } from 'react';
import { quoteTypes, quoteBudgets, quoteDelays } from '../../data/tech';
import { subsidiaries } from '../../data/subsidiaries';

type Lang = 'fr' | 'en';
type Answers = Record<string, string[]>;
const tf = (v: { fr: string; en: string }, l: Lang) => v[l];
const WA = '2250748733365';

/**
 * Demande de devis en 4 étapes : besoin → précisions → budget & délai → coordonnées.
 * Le récapitulatif validé part sur WhatsApp, le visiteur confirme l’envoi dans l’application.
 */
export default function QuoteWizard({ lang }: { lang: Lang }) {
  const fr = lang === 'fr';
  const [step, setStep] = useState(0);
  const [sector, setSector] = useState('technologies');
  const [types, setTypes] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [budget, setBudget] = useState('');
  const [delay, setDelay] = useState('');
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', message: '' });
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState('');

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const s = q.get('filiale'); if (s && subsidiaries.some((x) => x.slug === s)) setSector(s);
    const t = q.get('type'); if (t && quoteTypes.some((x) => x.id === t)) setTypes([t]);
  }, []);

  const tech = sector === 'technologies';
  const steps = tech ? [fr ? 'Besoin' : 'Need', fr ? 'Précisions' : 'Details', fr ? 'Budget' : 'Budget', fr ? 'Coordonnées' : 'Contact'] : [fr ? 'Besoin' : 'Need', fr ? 'Budget' : 'Budget', fr ? 'Coordonnées' : 'Contact'];
  const key = steps[step];
  const selTypes = quoteTypes.filter((t) => types.includes(t.id));
  const toggle = (arr: string[], id: string) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);
  const answer = (qid: string, id: string, multi?: boolean) => setAnswers((a) => ({ ...a, [qid]: multi ? toggle(a[qid] ?? [], id) : [id] }));
  const sub = subsidiaries.find((s) => s.slug === sector)!;

  const errors = {
    name: form.name.trim().length < 2,
    contact: !(form.phone.trim().length >= 8 || /\S+@\S+\.\S+/.test(form.email)),
    message: !tech && form.message.trim().length < 10,
  };
  const canNext = key === (fr ? 'Besoin' : 'Need') ? (tech ? types.length > 0 : true) : true;

  const message = useMemo(() => {
    const L: string[] = [];
    L.push(fr ? 'Bonjour Octogone, je souhaite un devis.' : 'Hello Octogone, I would like a quote.');
    L.push('');
    L.push(`${fr ? 'Filiale' : 'Subsidiary'} : ${sub.name}`);
    if (tech && selTypes.length) {
      L.push(`${fr ? 'Projet' : 'Project'} : ${selTypes.map((t) => tf(t.label, lang)).join(', ')}`);
      selTypes.forEach((t) => t.questions.forEach((q) => {
        const v = answers[`${t.id}.${q.id}`];
        if (v?.length) L.push(`• ${tf(q.label, lang)} ${v.map((id) => tf(q.options.find((o) => o.id === id)!.label, lang)).join(', ')}`);
      }));
    }
    if (budget) L.push(`Budget : ${tf(quoteBudgets.find((b) => b.id === budget)!.label, lang)}`);
    if (delay) L.push(`${fr ? 'Délai' : 'Timeline'} : ${tf(quoteDelays.find((b) => b.id === delay)!.label, lang)}`);
    L.push('');
    L.push(`${fr ? 'Nom' : 'Name'} : ${form.name.trim() || '—'}`);
    if (form.company.trim()) L.push(`${fr ? 'Organisation' : 'Organisation'} : ${form.company.trim()}`);
    if (form.phone.trim()) L.push(`${fr ? 'Téléphone' : 'Phone'} : ${form.phone.trim()}`);
    if (form.email.trim()) L.push(`E-mail : ${form.email.trim()}`);
    if (form.message.trim()) { L.push(''); L.push(fr ? 'Précisions :' : 'Notes:'); L.push(form.message.trim()); }
    return L.join('\n');
  }, [fr, lang, sub, tech, selTypes, answers, budget, delay, form]);

  const send = () => {
    setTried(true);
    if (errors.name || errors.contact || errors.message) return;
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
    setSent(url);
    const w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
  };

  const go = (d: number) => { setStep((s) => Math.max(0, Math.min(steps.length - 1, s + d))); window.scrollTo({ top: (document.getElementById('devis')?.offsetTop ?? 0) - 90, behavior: 'smooth' }); };

  return (
    <div className="qz" id="devis">
      <div className="panel qz-card">
        <div className="qz-steps" aria-hidden="true">{steps.map((s, i) => <i key={s} className={i <= step ? 'on' : ''} />)}</div>
        <p className="eyebrow" style={{ marginBottom: '.8rem' }}>{fr ? `Étape ${step + 1} sur ${steps.length}` : `Step ${step + 1} of ${steps.length}`} · {key}</p>

        {step === 0 && (
          <>
            <h2>{fr ? 'Quelle filiale peut vous aider ?' : 'Which subsidiary can help?'}</h2>
            <p className="sub">{fr ? 'Le pôle tech propose un devis guidé. Pour les autres filiales, décrivez simplement votre besoin.' : 'The tech division offers a guided quote. For other subsidiaries, simply describe your need.'}</p>
            <div className="qz-q"><div className="qz-pills">
              {subsidiaries.map((s) => <button key={s.slug} aria-pressed={sector === s.slug} onClick={() => { setSector(s.slug); setStep(0); }}>{tf(s.sector, lang)}</button>)}
            </div></div>
            {tech && (
              <>
                <h3 className="h-md" style={{ margin: '2rem 0 1rem', fontSize: '1.1rem' }}>{fr ? 'Votre projet (plusieurs choix possibles)' : 'Your project (several choices allowed)'}</h3>
                <div className="qz-opts">
                  {quoteTypes.map((t) => (
                    <button key={t.id} className="qz-opt" aria-pressed={types.includes(t.id)} onClick={() => setTypes((x) => toggle(x, t.id))}>
                      <b>{tf(t.label, lang)}</b><span>{tf(t.hint, lang)}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {!tech && (
              <div className="field" style={{ marginTop: '1.6rem' }}>
                <label htmlFor="qz-need">{fr ? 'Votre besoin' : 'Your need'}</label>
                <textarea id="qz-need" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={fr ? 'Site, volumes, localisation, échéance…' : 'Site, volumes, location, deadline…'} />
                {tried && errors.message && <span className="err">{fr ? 'Quelques mots sur votre besoin, s’il vous plaît.' : 'A few words about your need, please.'}</span>}
              </div>
            )}
          </>
        )}

        {tech && step === 1 && (
          <>
            <h2>{fr ? 'Quelques précisions' : 'A few details'}</h2>
            <p className="sub">{fr ? 'Tout est facultatif : répondez à ce que vous savez déjà.' : 'Everything is optional: answer what you already know.'}</p>
            {selTypes.map((t) => (
              <div key={t.id} style={{ marginBottom: '1.4rem' }}>
                <p className="eyebrow" style={{ marginBottom: '1rem' }}>{tf(t.label, lang)}</p>
                {t.questions.map((q) => (
                  <div className="qz-q" key={q.id}>
                    <h3>{tf(q.label, lang)}{q.multi && <small>{fr ? 'plusieurs choix' : 'multiple'}</small>}</h3>
                    <div className="qz-pills">
                      {q.options.map((o) => <button key={o.id} aria-pressed={(answers[`${t.id}.${q.id}`] ?? []).includes(o.id)} onClick={() => answer(`${t.id}.${q.id}`, o.id, q.multi)}>{tf(o.label, lang)}</button>)}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </>
        )}

        {key === (fr ? 'Budget' : 'Budget') && (
          <>
            <h2>{fr ? 'Budget et délai' : 'Budget and timeline'}</h2>
            <p className="sub">{fr ? 'Une fourchette suffit, elle nous aide à proposer la bonne formule.' : 'A range is enough, it helps us suggest the right package.'}</p>
            <div className="qz-q"><h3>{fr ? 'Budget envisagé' : 'Planned budget'}</h3><div className="qz-pills">{quoteBudgets.map((b) => <button key={b.id} aria-pressed={budget === b.id} onClick={() => setBudget(b.id)}>{tf(b.label, lang)}</button>)}</div></div>
            <div className="qz-q"><h3>{fr ? 'Délai souhaité' : 'Desired timeline'}</h3><div className="qz-pills">{quoteDelays.map((b) => <button key={b.id} aria-pressed={delay === b.id} onClick={() => setDelay(b.id)}>{tf(b.label, lang)}</button>)}</div></div>
          </>
        )}

        {step === steps.length - 1 && (
          <>
            <h2>{fr ? 'Où vous répondre ?' : 'Where should we reply?'}</h2>
            <p className="sub">{fr ? 'Votre demande s’ouvre dans WhatsApp, vous la relisez avant de l’envoyer.' : 'Your request opens in WhatsApp, you review it before sending.'}</p>
            <div className="fields-2">
              <div className="field"><label htmlFor="qz-name">{fr ? 'Nom complet *' : 'Full name *'}</label><input id="qz-name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />{tried && errors.name && <span className="err">{fr ? 'Indiquez votre nom.' : 'Please enter your name.'}</span>}</div>
              <div className="field"><label htmlFor="qz-co">{fr ? 'Organisation' : 'Organisation'}</label><input id="qz-co" autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
              <div className="field"><label htmlFor="qz-ph">{fr ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'}</label><input id="qz-ph" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
              <div className="field"><label htmlFor="qz-em">E-mail</label><input id="qz-em" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            </div>
            {tried && errors.contact && <p className="err">{fr ? 'Un téléphone ou un e-mail valide est nécessaire pour vous répondre.' : 'A valid phone or email is needed to reply.'}</p>}
            {tech && <div className="field"><label htmlFor="qz-msg">{fr ? 'Précisions (facultatif)' : 'Notes (optional)'}</label><textarea id="qz-msg" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>}
            {sent && <p className="lead" style={{ fontSize: '.92rem' }} role="status">{fr ? 'WhatsApp s’est ouvert avec votre demande. Rien ne s’ouvre ?' : 'WhatsApp opened with your request. Nothing opened?'} <a className="link" href={sent} target="_blank" rel="noopener noreferrer">{fr ? 'Ouvrir le message' : 'Open the message'}</a></p>}
          </>
        )}

        <div className="qz-nav">
          {step > 0 ? <button className="btn ghost sm" onClick={() => go(-1)}>{fr ? 'Retour' : 'Back'}<i>←</i></button> : <span />}
          {step < steps.length - 1
            ? <button className="btn" disabled={!canNext} onClick={() => { if (!tech && step === 0 && errors.message) { setTried(true); return; } setTried(false); go(1); }}>{fr ? 'Continuer' : 'Continue'}<i>→</i></button>
            : <button className="btn" onClick={send}>{fr ? 'Envoyer sur WhatsApp' : 'Send on WhatsApp'}<i>↗</i></button>}
        </div>
      </div>

      <aside className="panel qz-sum" aria-live="polite">
        <h3>{fr ? 'Votre demande' : 'Your request'}</h3>
        <pre className="qz-msg">{message}</pre>
        <p className="note" style={{ marginTop: '1rem' }}>{fr ? 'Réponse sous 48 h ouvrées. Le devis est gratuit et sans engagement.' : 'Reply within 48 business hours. Free, no-obligation quote.'}</p>
      </aside>
    </div>
  );
}
