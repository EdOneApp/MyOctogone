import type { Localized } from '../i18n/utils';

export interface TechService {
  id: string;
  n: string;
  title: Localized;
  em: Localized;
  text: Localized;
  tags: string[];
}

export const techServices: TechService[] = [
  {
    id: 'site', n: '01',
    title: { fr: 'Sites web qui marquent', en: 'Websites that stand out' },
    em: { fr: 'et qui convertissent.', en: 'and convert.' },
    text: { fr: 'Vitrines, boutiques en ligne, refontes et expériences immersives en 3D. Une direction artistique affirmée, rapide sur mobile.', en: 'Showcase sites, online stores, redesigns and immersive 3D experiences. Bold art direction, fast on mobile.' },
    tags: ['Next.js', 'Astro', '3D / Motion', 'SEO'],
  },
  {
    id: 'mobile', n: '02',
    title: { fr: 'Applications mobiles', en: 'Mobile apps' },
    em: { fr: 'Android & iOS.', en: 'Android & iOS.' },
    text: { fr: 'Applications Flutter avec paiement Mobile Money, géolocalisation, notifications et back-office d’administration.', en: 'Flutter apps with Mobile Money payment, geolocation, notifications and an admin back office.' },
    tags: ['Flutter', 'Mobile Money', 'Temps réel'],
  },
  {
    id: 'webapp', n: '03',
    title: { fr: 'Plateformes & SaaS', en: 'Platforms & SaaS' },
    em: { fr: 'pensés pour durer.', en: 'built to last.' },
    text: { fr: 'Logiciels web multi-utilisateurs, tableaux de bord, APIs et intégrations. Une architecture propre, documentée, prête à grandir.', en: 'Multi-user web software, dashboards, APIs and integrations. Clean, documented architecture ready to scale.' },
    tags: ['Django', 'APIs', 'Clean Architecture'],
  },
  {
    id: 'system', n: '04',
    title: { fr: 'Systèmes sur mesure', en: 'Custom systems' },
    em: { fr: 'à la forme de votre métier.', en: 'shaped to your business.' },
    text: { fr: 'ERP, gestion RH, stocks, scolarité, facturation : des outils internes et des intégrations qui épousent votre organisation.', en: 'ERP, HR, stock, school management, invoicing: internal tools and integrations that fit your organisation.' },
    tags: ['ERP', 'Automatisation', 'Intégrations'],
  },
  {
    id: 'data', n: '05',
    title: { fr: 'Analyse de données', en: 'Data analytics' },
    em: { fr: 'des décisions claires.', en: 'clear decisions.' },
    text: { fr: 'Nettoyage, modélisation, tableaux de bord interactifs, rapports automatisés et prédiction. Vos données deviennent lisibles.', en: 'Cleaning, modelling, interactive dashboards, automated reports and forecasting. Your data becomes readable.' },
    tags: ['Python', 'BI', 'Machine learning'],
  },
  {
    id: 'presence', n: '06',
    title: { fr: 'Présence en ligne', en: 'Online presence' },
    em: { fr: 'être trouvé.', en: 'get found.' },
    text: { fr: 'Fiche Google, référencement local, site professionnel et stratégie d’avis pour que vos clients vous trouvent au bon moment.', en: 'Google Business profile, local SEO, a professional site and a review strategy so customers find you at the right time.' },
    tags: ['Google', 'SEO local', 'Avis'],
  },
  {
    id: 'image', n: '07',
    title: { fr: 'Image de marque', en: 'Brand image' },
    em: { fr: 'une identité cohérente.', en: 'a consistent identity.' },
    text: { fr: 'Logo, charte graphique, visuels, vidéos courtes et personal branding. Une image qui inspire confiance.', en: 'Logo, brand guidelines, visuals, short videos and personal branding. An image that builds trust.' },
    tags: ['Identité', 'Visuels', 'Vidéo'],
  },
  {
    id: 'cloud', n: '08',
    title: { fr: 'Cloud, DevOps & sécurité', en: 'Cloud, DevOps & security' },
    em: { fr: 'en production, sereinement.', en: 'in production, calmly.' },
    text: { fr: 'Hébergement, déploiements automatisés, sauvegardes, supervision et sécurité applicative pour des services toujours disponibles.', en: 'Hosting, automated deployments, backups, monitoring and application security for always-on services.' },
    tags: ['Docker', 'CI/CD', 'Supervision'],
  },
];

export interface Offer {
  id: string;
  name: Localized;
  pitch: Localized;
  includes: Localized[];
  highlight?: boolean;
}

/** Formules d’accompagnement : présentées sans prix, le devis se fait sur mesure. */
export const offers: Offer[] = [
  {
    id: 'lancement',
    name: { fr: 'Lancement', en: 'Launch' },
    pitch: { fr: 'Pour exister en ligne vite et bien.', en: 'To get online fast and well.' },
    includes: [
      { fr: 'Atelier de cadrage et arborescence', en: 'Scoping workshop and sitemap' },
      { fr: 'Site vitrine responsive, bilingue en option', en: 'Responsive showcase site, bilingual as an option' },
      { fr: 'Contact WhatsApp, Google Maps, référencement de base', en: 'WhatsApp contact, Google Maps, basic SEO' },
      { fr: 'Mise en ligne, domaine et HTTPS', en: 'Launch, domain and HTTPS' },
    ],
  },
  {
    id: 'croissance',
    name: { fr: 'Croissance', en: 'Growth' },
    pitch: { fr: 'Pour vendre, gérer et automatiser.', en: 'To sell, manage and automate.' },
    includes: [
      { fr: 'Plateforme web ou application mobile sur mesure', en: 'Custom web platform or mobile app' },
      { fr: 'Paiement Mobile Money, espace client, back-office', en: 'Mobile Money, customer area, back office' },
      { fr: 'Expérience immersive 3D ou motion design', en: 'Immersive 3D experience or motion design' },
      { fr: 'Formation de vos équipes et documentation', en: 'Team training and documentation' },
    ],
    highlight: true,
  },
  {
    id: 'partenaire',
    name: { fr: 'Partenaire', en: 'Partner' },
    pitch: { fr: 'Une équipe technique à vos côtés, chaque mois.', en: 'A tech team by your side, every month.' },
    includes: [
      { fr: 'Maintenance, sauvegardes et supervision', en: 'Maintenance, backups and monitoring' },
      { fr: 'Évolutions planifiées et support prioritaire', en: 'Planned upgrades and priority support' },
      { fr: 'Gestion d’image et des réseaux sociaux', en: 'Brand and social media management' },
      { fr: 'Rapport mensuel d’audience et de performance', en: 'Monthly traffic and performance report' },
    ],
  },
];

export const supportPillars: { title: Localized; text: Localized }[] = [
  { title: { fr: 'Un interlocuteur unique', en: 'One point of contact' }, text: { fr: 'Le même chef de projet du premier appel à la mise en ligne, joignable sur WhatsApp.', en: 'The same project lead from first call to launch, reachable on WhatsApp.' } },
  { title: { fr: 'Des démonstrations régulières', en: 'Regular demos' }, text: { fr: 'Vous voyez votre projet avancer chaque semaine, sur un lien de prévisualisation.', en: 'You see your project progress every week on a preview link.' } },
  { title: { fr: 'Vous restez propriétaire', en: 'You stay the owner' }, text: { fr: 'Code source, nom de domaine et comptes à votre nom, documentation fournie.', en: 'Source code, domain and accounts in your name, documentation included.' } },
  { title: { fr: 'Formation incluse', en: 'Training included' }, text: { fr: 'Vos équipes apprennent à mettre à jour contenus, produits et utilisateurs.', en: 'Your teams learn to update content, products and users.' } },
];

/* -------------------------------------------------------------------- *
 *  Assistant de devis
 * -------------------------------------------------------------------- */
export interface QuoteChoice { id: string; label: Localized }
export interface QuoteQuestion { id: string; label: Localized; multi?: boolean; options: QuoteChoice[] }
export interface QuoteType { id: string; label: Localized; hint: Localized; questions: QuoteQuestion[] }

const L = (fr: string, en: string): Localized => ({ fr, en });
const opt = (id: string, fr: string, en: string): QuoteChoice => ({ id, label: L(fr, en) });

export const quoteTypes: QuoteType[] = [
  {
    id: 'site', label: L('Site web', 'Website'), hint: L('Vitrine, e-commerce, refonte, 3D', 'Showcase, e-commerce, redesign, 3D'),
    questions: [
      { id: 'kind', label: L('Quel type de site ?', 'What kind of site?'), options: [opt('vitrine', 'Site vitrine', 'Showcase'), opt('ecommerce', 'Boutique en ligne', 'Online store'), opt('immersif', 'Expérience immersive 3D', 'Immersive 3D experience'), opt('refonte', 'Refonte d’un site existant', 'Redesign')] },
      { id: 'pages', label: L('Combien de pages environ ?', 'How many pages?'), options: [opt('1', '1 page', '1 page'), opt('2-5', '2 à 5', '2 to 5'), opt('6-15', '6 à 15', '6 to 15'), opt('16+', '16 et plus', '16+')] },
      { id: 'features', label: L('Fonctionnalités souhaitées', 'Features'), multi: true, options: [opt('catalogue', 'Catalogue produits', 'Product catalogue'), opt('paiement', 'Paiement Mobile Money / carte', 'Mobile Money / card payment'), opt('whatsapp', 'Commande ou devis WhatsApp', 'WhatsApp orders or quotes'), opt('rdv', 'Prise de rendez-vous', 'Booking'), opt('multilingue', 'Plusieurs langues', 'Multiple languages'), opt('admin', 'Back-office', 'Back office')] },
    ],
  },
  {
    id: 'mobile', label: L('Application mobile', 'Mobile app'), hint: L('Android, iOS, back-office', 'Android, iOS, back office'),
    questions: [
      { id: 'platforms', label: L('Sur quelles plateformes ?', 'Which platforms?'), options: [opt('android', 'Android', 'Android'), opt('ios', 'iOS', 'iOS'), opt('both', 'Android et iOS', 'Android and iOS'), opt('nsp', 'À conseiller', 'Advise me')] },
      { id: 'features', label: L('Fonctionnalités clés', 'Key features'), multi: true, options: [opt('auth', 'Comptes & connexion', 'Accounts & login'), opt('paiement', 'Paiement Mobile Money', 'Mobile Money'), opt('geo', 'Géolocalisation / carte', 'Geolocation / map'), opt('notif', 'Notifications', 'Notifications'), opt('chat', 'Messagerie', 'Chat'), opt('offline', 'Mode hors ligne', 'Offline mode')] },
    ],
  },
  {
    id: 'webapp', label: L('Plateforme ou logiciel', 'Platform or software'), hint: L('SaaS, ERP, outil interne', 'SaaS, ERP, internal tool'),
    questions: [
      { id: 'users', label: L('Combien d’utilisateurs à terme ?', 'How many users eventually?'), options: [opt('<50', 'Moins de 50', 'Under 50'), opt('50-500', '50 à 500', '50 to 500'), opt('500+', 'Plus de 500', 'Over 500')] },
      { id: 'features', label: L('Briques nécessaires', 'Building blocks'), multi: true, options: [opt('roles', 'Rôles & permissions', 'Roles & permissions'), opt('dashboard', 'Tableaux de bord', 'Dashboards'), opt('paiement', 'Paiements / abonnements', 'Payments / subscriptions'), opt('api', 'API / intégrations', 'API / integrations'), opt('exports', 'Exports PDF / Excel', 'PDF / Excel exports'), opt('realtime', 'Temps réel', 'Real time')] },
    ],
  },
  {
    id: 'data', label: L('Données & tableaux de bord', 'Data & dashboards'), hint: L('BI, rapports, prédiction', 'BI, reports, forecasting'),
    questions: [
      { id: 'source', label: L('D’où viennent vos données ?', 'Where is your data?'), multi: true, options: [opt('excel', 'Fichiers Excel', 'Excel files'), opt('db', 'Base de données', 'Database'), opt('erp', 'ERP / logiciel métier', 'ERP / business software'), opt('api', 'API externes', 'External APIs')] },
      { id: 'goal', label: L('Votre objectif', 'Your goal'), options: [opt('dashboard', 'Tableau de bord', 'Dashboard'), opt('reports', 'Rapports automatisés', 'Automated reports'), opt('predict', 'Prédiction', 'Forecasting'), opt('audit', 'Audit de données', 'Data audit')] },
    ],
  },
  {
    id: 'image', label: L('Image & présence en ligne', 'Brand & online presence'), hint: L('Logo, charte, Google, réseaux', 'Logo, guidelines, Google, social'),
    questions: [
      { id: 'services', label: L('Ce qui vous intéresse', 'What you need'), multi: true, options: [opt('logo', 'Logo & charte', 'Logo & guidelines'), opt('gmb', 'Fiche Google', 'Google profile'), opt('seo', 'Référencement local', 'Local SEO'), opt('social', 'Gestion des réseaux', 'Social media management'), opt('video', 'Vidéos courtes', 'Short videos'), opt('visuels', 'Visuels & shooting', 'Visuals & shoot')] },
    ],
  },
  {
    id: 'support', label: L('Maintenance & accompagnement', 'Maintenance & support'), hint: L('Reprise, évolutions, hébergement', 'Takeover, upgrades, hosting'),
    questions: [
      { id: 'existing', label: L('Votre situation', 'Your situation'), options: [opt('site', 'J’ai un site à faire évoluer', 'I have a site to evolve'), opt('app', 'J’ai une application à reprendre', 'I have an app to take over'), opt('hosting', 'Je cherche un hébergement fiable', 'I need reliable hosting'), opt('team', 'Je veux une équipe technique dédiée', 'I want a dedicated tech team')] },
    ],
  },
];

export const quoteBudgets: QuoteChoice[] = [
  opt('<500k', 'Moins de 500 000 FCFA', 'Under 500,000 FCFA'),
  opt('500k-1.5M', '500 000 à 1,5 M FCFA', '500,000 to 1.5M FCFA'),
  opt('1.5M-5M', '1,5 à 5 M FCFA', '1.5 to 5M FCFA'),
  opt('5M+', 'Plus de 5 M FCFA', 'Over 5M FCFA'),
  opt('nsp', 'À définir ensemble', 'To be defined together'),
];

export const quoteDelays: QuoteChoice[] = [
  opt('urgent', 'Urgent (moins de 2 semaines)', 'Urgent (under 2 weeks)'),
  opt('1m', 'Dans le mois', 'Within a month'),
  opt('3m', 'Dans les 3 mois', 'Within 3 months'),
  opt('flex', 'Flexible', 'Flexible'),
];
