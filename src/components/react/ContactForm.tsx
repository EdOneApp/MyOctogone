import { useState } from 'react';
import { buildWhatsAppUrl } from '../../lib/whatsapp';

type Lang = 'fr' | 'en';

export default function ContactForm({ lang, subjects, privacyHref }: { lang: Lang; subjects: string[]; privacyHref: string }) {
  const fr = lang === 'fr';
  const [d, setD] = useState({ name: '', email: '', company: '', subject: subjects[0], message: '' });
  const [tried, setTried] = useState(false);
  const [url, setUrl] = useState('');
  const err = { name: d.name.trim().length < 2, email: !/\S+@\S+\.\S+/.test(d.email), message: d.message.trim().length < 10 };
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setTried(true);
    if (err.name || err.email || err.message) return;
    const u = buildWhatsAppUrl(d, lang); setUrl(u);
    const w = window.open(u, '_blank', 'noopener'); if (!w) location.href = u;
  };
  return (
    <form className="panel qz-card" onSubmit={submit} noValidate>
      <p className="eyebrow" style={{ marginBottom: '1rem' }}>{fr ? 'Message via WhatsApp' : 'Message via WhatsApp'}</p>
      <div className="fields-2">
        <div className="field"><label htmlFor="cf-n">{fr ? 'Nom complet *' : 'Full name *'}</label><input id="cf-n" autoComplete="name" value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} />{tried && err.name && <span className="err">{fr ? 'Indiquez votre nom.' : 'Enter your name.'}</span>}</div>
        <div className="field"><label htmlFor="cf-e">{fr ? 'E-mail *' : 'Email *'}</label><input id="cf-e" type="email" autoComplete="email" value={d.email} onChange={(e) => setD({ ...d, email: e.target.value })} />{tried && err.email && <span className="err">{fr ? 'E-mail invalide.' : 'Invalid email.'}</span>}</div>
        <div className="field"><label htmlFor="cf-c">{fr ? 'Organisation' : 'Organisation'}</label><input id="cf-c" autoComplete="organization" value={d.company} onChange={(e) => setD({ ...d, company: e.target.value })} /></div>
        <div className="field"><label htmlFor="cf-s">{fr ? 'Filiale / sujet' : 'Subsidiary / topic'}</label><select id="cf-s" value={d.subject} onChange={(e) => setD({ ...d, subject: e.target.value })}>{subjects.map((s) => <option key={s}>{s}</option>)}</select></div>
      </div>
      <div className="field"><label htmlFor="cf-m">{fr ? 'Votre message *' : 'Your message *'}</label><textarea id="cf-m" rows={6} value={d.message} onChange={(e) => setD({ ...d, message: e.target.value })} />{tried && err.message && <span className="err">{fr ? 'Quelques mots de plus, s’il vous plaît.' : 'A few more words, please.'}</span>}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <a className="link" href={privacyHref} style={{ fontSize: '.8rem' }}>{fr ? 'Utilisation de vos données' : 'How your data is used'}</a>
        <button type="submit" className="btn">{fr ? 'Préparer le message' : 'Prepare message'}<i>↗</i></button>
      </div>
      {url && <p className="note" role="status">{fr ? 'WhatsApp s’est ouvert. Rien ne s’ouvre ?' : 'WhatsApp opened. Nothing opened?'} <a className="link" href={url} target="_blank" rel="noopener noreferrer">{fr ? 'Ouvrir le message' : 'Open the message'}</a></p>}
    </form>
  );
}
