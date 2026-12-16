import type { Localized } from '../i18n/utils';

/**
 * Réalisations du pôle Octogone Technologies.
 * Source : portfolio guedegbe.com (branche honey, src/data/content.ts), repris à l’identique
 * pour le français. Les captures web (≈1272×716) et mobiles (390×844) vivent dans
 * public/images/realisations/.
 */
export type RealGroup = 'immersif' | 'commerce' | 'produit' | 'data' | 'metier';

export interface Realisation {
  slug: string;
  title: string;
  category: Localized;
  summary: Localized;
  description: Localized;
  tags: string[];
  url?: string;
  repo?: boolean;
  /** Le site accepte d’être affiché dans la vue intégrée. */
  live?: boolean;
  image: string;
  mobileImage?: string;
  award?: Localized;
  stats?: { value: string; label: Localized }[];
  groups: RealGroup[];
  featured?: boolean;
}

export const realGroups: { id: 'all' | RealGroup; label: Localized }[] = [
  { id: 'all', label: { fr: 'Tout', en: 'All' } },
  { id: 'immersif', label: { fr: 'Sites immersifs', en: 'Immersive sites' } },
  { id: 'commerce', label: { fr: 'E-commerce', en: 'E-commerce' } },
  { id: 'produit', label: { fr: 'Produits & apps', en: 'Products & apps' } },
  { id: 'data', label: { fr: 'Fintech & data', en: 'Fintech & data' } },
  { id: 'metier', label: { fr: 'Outils métier', en: 'Business tools' } },
];

const img = (n: string) => `images/realisations/${n}`;

export const realisations: Realisation[] = [
  {
    slug: 'myoctogone',
    title: 'MyOctogone',
    category: { fr: 'Site du groupe · expérience 3D immersive', en: 'Group website · immersive 3D experience' },
    summary: {
      fr: 'Le site que vous parcourez : loader 3D, une page immersive par filiale et la vitrine complète du pôle tech.',
      en: 'The site you are browsing: 3D loader, one immersive page per subsidiary and the full tech showcase.',
    },
    description: {
      fr: 'Refonte complète du site du groupe Octogone à Abidjan. Loader 3D où le monogramme s’assemble, accueil en octogone interactif, et huit pages immersives, chacune avec une scène 3D liée à son métier : écrans pour la technologie, chantier pour le BTP, port à conteneurs pour la logistique, graphiques pour la finance, champ pour l’agro-alimentaire, route pour le transport, savoir en orbite pour la formation, dôme radar pour la sécurité. Le pôle tech présente toutes les réalisations avec vue intégrée des sites, les services, l’accompagnement et une demande de devis envoyée sur WhatsApp. Astro, React, Three.js, bilingue, responsive, déployé sur GitHub Pages en HTTPS.',
      en: 'Full redesign of the Octogone group website: 3D loader, interactive octagon home, and eight immersive subsidiary pages, each with a 3D scene tied to its trade. The tech division shows every project with live site previews, services, support and a quote request sent over WhatsApp. Astro, React, Three.js, bilingual, responsive, deployed on GitHub Pages.',
    },
    tags: ['Astro', 'React Three Fiber', 'Three.js', 'TypeScript', 'SEO'],
    url: 'https://myoctogone.com/',
    live: true,
    image: img('myoctogone-web.webp'),
    mobileImage: img('myoctogone-mobile.webp'),
    stats: [
      { value: '8', label: { fr: 'Scènes 3D, une par filiale', en: '3D scenes, one per subsidiary' } },
      { value: '26', label: { fr: 'Réalisations présentées', en: 'Projects showcased' } },
      { value: '2', label: { fr: 'Langues', en: 'Languages' } },
    ],
    groups: ['immersif'],
    featured: true,
  },
  {
    slug: 'guedegbe-portfolio',
    title: 'Portfolio Daniel Guedegbe',
    category: { fr: 'Portfolio · direction artistique 3D', en: 'Portfolio · 3D art direction' },
    summary: {
      fr: 'Le portfolio de notre lead développeur : hero 3D, anneau de projets, parcours et devis guidé vers WhatsApp.',
      en: 'Our lead developer’s portfolio: 3D hero, project ring, career path and guided quote to WhatsApp.',
    },
    description: {
      fr: 'Portfolio de Daniel Guedegbe, ingénieur logiciel à Abidjan, dans une direction bordeaux et or. Hero Three.js avec anneaux en verre et sphères dorées, loader, rideau de transition entre les pages, anneau 3D des projets, vue intégrée des sites en direct, parcours professionnel, assistant de devis en plusieurs étapes qui envoie la demande validée sur WhatsApp, et prise de rendez-vous Cal.com. Next.js en export statique, déployé sur GitHub Pages avec domaine personnalisé.',
      en: 'Portfolio of Daniel Guedegbe, software engineer in Abidjan, in a burgundy and gold art direction. Three.js hero, loader, page transitions, 3D project ring, live site previews, career path, multi-step quote wizard sent to WhatsApp and Cal.com booking. Next.js static export on GitHub Pages.',
    },
    tags: ['Next.js', 'Three.js', 'GSAP', 'Cal.com', 'WhatsApp'],
    url: 'https://guedegbe.com/',
    live: true,
    image: img('guedegbe-web.webp'),
    mobileImage: img('guedegbe-mobile.webp'),
    stats: [
      { value: '25', label: { fr: 'Projets présentés', en: 'Projects presented' } },
      { value: '3D', label: { fr: 'Hero & anneau de projets', en: 'Hero & project ring' } },
      { value: 'Devis', label: { fr: 'Assistant vers WhatsApp', en: 'Wizard to WhatsApp' } },
    ],
    groups: ['immersif'],
    featured: true,
  },
  {
    slug: 'sixcordes',
    title: 'Jiphi Music',
    category: { fr: 'Maison d’instruments · expérience web musicale', en: 'Instrument house · musical web experience' },
    summary: {
      fr: 'Maison d’instruments à Abidjan : cordes interactives, sons synthétisés en Web Audio et boutique administrable.',
      en: 'Instrument house in Abidjan: interactive strings, Web Audio sounds and a manageable storefront.',
    },
    description: {
      fr: 'Site et boutique d’une maison d’instruments à Abidjan : direction chaleureuse, cordes interactives et démonstrations sonores synthétisées avec Web Audio. Catalogue administrable (catégories, produits, photos, prix et promotions), commandes avec paiement à la livraison et suivi par référence, galerie, atelier et sélection pour devis WhatsApp. Musique fournie en boucle, contrôle commun avec les instruments et respect de l’arrêt volontaire. API Node/MongoDB déployée séparément, expérience responsive et déploiement GitHub Pages en HTTPS.',
      en: 'Showcase site and storefront for an instrument house in Abidjan: warm art direction, interactive strings and Web Audio demos. Manageable catalogue (categories, products, photos, prices and promotions), cash-on-delivery orders with reference tracking, gallery, workshop and WhatsApp quote basket. Separate Node/MongoDB API, responsive, deployed on GitHub Pages.',
    },
    tags: ['Next.js', 'React', 'GSAP', 'Web Audio', 'Framer Motion'],
    url: 'https://jiphi.markets/',
    live: true,
    image: img('sixcordes-web.webp'),
    mobileImage: img('sixcordes-mobile.webp'),
    stats: [
      { value: '33', label: { fr: 'Références illustratives', en: 'Illustrative items' } },
      { value: '45', label: { fr: 'Pages de contenu', en: 'Content pages' } },
      { value: 'Audio', label: { fr: 'Cordes interactives', en: 'Interactive strings' } },
    ],
    groups: ['immersif'],
    featured: true,
  },
  {
    slug: 'megamonde',
    title: 'Megamonde',
    category: { fr: 'Concessionnaire motos · showroom 3D immersif', en: 'Motorcycle dealer · immersive 3D showroom' },
    summary: {
      fr: 'Concessionnaire de motos à Treichville : logo 3D chromé, globe en pointillés, showroom horizontal et 16 modèles.',
      en: 'Motorcycle dealer in Treichville: chrome 3D logo, dotted globe, horizontal showroom and 16 models.',
    },
    description: {
      fr: 'Site de Megamonde, concessionnaire de motos à Treichville (Abidjan) : « C’est pour tout le monde. » Loader 3D où le logo M s’assemble en chrome, globe 3D en pointillés avec arcs vers Abidjan et showroom horizontal épinglé au défilement. Catalogue filtrable de 16 modèles, du scooter au tricycle en passant par l’électrique, avec fiches techniques, conseiller express, services et entretien, accessoires, carte de Côte d’Ivoire et Google Maps des points de vente. Formulaires vers WhatsApp, bande-son en boucle avec contrôle du son. Responsive et déployé sur GitHub Pages en HTTPS.',
      en: 'Megamonde, motorcycle dealer in Treichville, Abidjan. 3D loader where the M logo assembles in chrome, dotted 3D globe and a pinned horizontal showroom. Filterable 16-model catalogue with spec sheets, quick advisor, services, accessories, maps and WhatsApp forms.',
    },
    tags: ['Next.js', 'React Three Fiber', 'GSAP', 'Three.js', 'Google Maps'],
    url: 'https://megamonde.myoctogone.com/',
    live: true,
    image: img('megamonde-web.webp'),
    mobileImage: img('megamonde-mobile.webp'),
    stats: [
      { value: '16', label: { fr: 'Modèles au catalogue', en: 'Models in catalogue' } },
      { value: '3D', label: { fr: 'Logo, globe & showroom', en: 'Logo, globe & showroom' } },
      { value: '24 mois', label: { fr: 'Garantie mise en avant', en: 'Warranty highlighted' } },
    ],
    groups: ['immersif', 'commerce'],
    featured: true,
  },
  {
    slug: 'akservices',
    title: 'AK Construction Services',
    category: { fr: 'BTP & foncier · expérience 3D immersive', en: 'Construction & land · immersive 3D' },
    summary: {
      fr: 'Construction et immobilier à Abidjan : un lotissement 3D se construit au défilement, plan de lots interactif.',
      en: 'Construction and real estate in Abidjan: a 3D housing estate builds itself as you scroll.',
    },
    description: {
      fr: 'Site d’AK Construction Services, entreprise de construction et d’immobilier à Abidjan : terrains, construction et rénovation. Loader 3D d’un immeuble qui s’assemble, hero 3D où un lotissement se construit au défilement, du terrain nu jusqu’à la remise des clés. Plan de lots interactif, comparateur avant/après des chantiers, présentation des services et formulaires de demande envoyés sur WhatsApp. Logo et charte graphique créés pour la marque. Responsive et déployé sur GitHub Pages en HTTPS.',
      en: 'AK Construction Services, construction and real estate in Abidjan. 3D loader of a tower assembling, a housing estate that builds itself with scroll, interactive lot plan, before/after comparator and WhatsApp forms. Logo and brand guidelines created for the brand.',
    },
    tags: ['Next.js', 'Three.js', 'GSAP', 'Identité visuelle', 'WhatsApp'],
    url: 'https://akservices.myoctogone.com/',
    live: true,
    image: img('akservices-web.webp'),
    mobileImage: img('akservices-mobile.webp'),
    stats: [
      { value: '3D', label: { fr: 'Lotissement construit au défilement', en: 'Estate built on scroll' } },
      { value: 'Lots', label: { fr: 'Plan interactif des terrains', en: 'Interactive lot plan' } },
      { value: 'Marque', label: { fr: 'Logo & charte créés', en: 'Logo & guidelines' } },
    ],
    groups: ['immersif'],
    featured: true,
  },
  {
    slug: 'ynemstore',
    title: 'Ynem Store',
    category: { fr: 'Boutique Apple · e-commerce 3D immersif', en: 'Apple store · immersive 3D e-commerce' },
    summary: {
      fr: 'Produits Apple authentiques : loader 3D du logo, appareils qui se démontent au défilement et commande WhatsApp.',
      en: 'Authentic Apple products: 3D logo loader, devices that come apart on scroll and WhatsApp ordering.',
    },
    description: {
      fr: 'Site de Ynem Store, boutique de produits Apple authentiques au Marché Samsung de Treichville : « Connectez-vous à l’authenticité ». Logo redessiné en vectoriel, loader 3D où les pièces du logo s’emboîtent, bannières 3D et section « Anatomie d’un original » où iPhone, MacBook, Apple Watch et AirPods se démontent pièce par pièce au défilement. Catalogue de 25 produits avec recherche et filtres, fiches avec couleurs, stockages et visionneuse 3D éclatée, panier et commande envoyée sur WhatsApp avec numéro. Visuels produits rendus en 3D, vraies photos clients tirées de TikTok, pages reprise, Authentiques et contact. Responsive et déployé sur GitHub Pages en HTTPS.',
      en: 'Ynem Store, an authentic Apple products shop in Treichville, Abidjan. Redrawn vector logo, 3D logo loader, 3D banners and an “Anatomy of an original” section where iPhone, MacBook, Watch and AirPods come apart on scroll. 25-product catalogue with search and filters, product pages with colours, storage and an exploded 3D viewer, cart and WhatsApp ordering.',
    },
    tags: ['Next.js', 'React Three Fiber', 'Commande WhatsApp', 'GSAP', 'Zustand'],
    url: 'https://ynemstore.myoctogone.com/',
    live: true,
    image: img('ynemstore-web.webp'),
    mobileImage: img('ynemstore-mobile.webp'),
    stats: [
      { value: '25', label: { fr: 'Produits Apple en 6 catégories', en: 'Apple products in 6 categories' } },
      { value: '3D', label: { fr: 'Appareils démontés pièce par pièce', en: 'Devices taken apart piece by piece' } },
      { value: 'WhatsApp', label: { fr: 'Commande avec numéro', en: 'Numbered WhatsApp orders' } },
    ],
    groups: ['immersif', 'commerce'],
    featured: true,
  },
  {
    slug: 'dabaliexpress',
    title: 'Dabali Xpress',
    category: { fr: 'Restauration rapide · commande en ligne 3D', en: 'Fast food · 3D online ordering' },
    summary: {
      fr: 'Fast-food ivoirien : assiette de garba en 3D, carte des neuf restaurants et commande envoyée sur WhatsApp.',
      en: 'Ivorian fast food: 3D garba plate, map of nine restaurants and orders sent over WhatsApp.',
    },
    description: {
      fr: 'Site de Dabali Xpress, première chaîne de fast-food ivoirien : garba, foutou, placali et poulet Makô servis en 10 minutes. Loader 3D où la cuillère et la fourchette du logo se croisent sur l’ellipse rouge, hero 3D d’une assiette de garba qui tourne au rythme du curseur. Menu filtrable avec photos et prix, carte Google Maps des neuf restaurants avec statut ouvert ou fermé en temps réel et géolocalisation du plus proche, panier avec accompagnements et boissons, puis commande envoyée sur le WhatsApp du restaurant. Pages histoire, franchise et recrutement. Responsive et déployé sur GitHub Pages en HTTPS.',
      en: 'Dabali Xpress, the first Ivorian fast-food chain. 3D loader with the logo’s spoon and fork, a 3D garba plate hero, filterable menu, Google Maps of nine restaurants with live open status, cart and WhatsApp ordering.',
    },
    tags: ['Next.js', 'Three.js', 'Commande WhatsApp', 'Google Maps', 'GSAP'],
    url: 'https://dabaliexpress.myoctogone.com/',
    live: true,
    image: img('dabaliexpress-web.webp'),
    mobileImage: img('dabaliexpress-mobile.webp'),
    stats: [
      { value: '10 min', label: { fr: 'Promesse portée par le loader 3D', en: 'Promise told by the 3D loader' } },
      { value: '9', label: { fr: 'Restaurants sur la carte', en: 'Restaurants on the map' } },
      { value: 'WhatsApp', label: { fr: 'Commande en 1 clic', en: 'One-click ordering' } },
    ],
    groups: ['immersif', 'commerce'],
    featured: true,
  },
  {
    slug: 'ivoirebike',
    title: 'Ivoire Bike',
    category: { fr: 'Showroom moto immersif', en: 'Immersive motorcycle showroom' },
    summary: {
      fr: 'Vente de motos : roue et emblème en 3D, vidéos, catalogue filtrable de 21 motos et devis WhatsApp.',
      en: 'Motorcycle sales: 3D wheel and emblem, videos, a filterable 21-bike catalogue and WhatsApp quotes.',
    },
    description: {
      fr: 'Concept de site de visibilité pour une entreprise ivoirienne de vente de motos. Roue de moto et emblème en 3D, vidéos, défilement fluide, transitions et catalogue filtrable. 21 motos et 8 équipements illustratifs, fiches détaillées, sélection pour devis WhatsApp, services atelier et cartes OpenStreetMap sans clé API. Musique en boucle avec contrôle sonore. Prix, avis, chiffres et implantations secondaires sont des exemples à valider. Version responsive déployée sur GitHub Pages en HTTPS.',
      en: 'Visibility site concept for an Ivorian motorcycle dealer: 3D wheel and emblem, videos, smooth scroll and a filterable catalogue of 21 bikes and 8 gear items with WhatsApp quotes and workshop services.',
    },
    tags: ['Next.js', 'React', 'Three.js', 'GSAP', 'Leaflet'],
    url: 'https://ivoirebike.myoctogone.com/',
    live: true,
    image: img('ivoirebike-web.webp'),
    mobileImage: img('ivoirebike-mobile.webp'),
    stats: [
      { value: '29', label: { fr: 'Produits illustratifs', en: 'Illustrative products' } },
      { value: '3D', label: { fr: 'Roue & emblème', en: 'Wheel & emblem' } },
    ],
    groups: ['immersif', 'commerce'],
  },
  {
    slug: 'babijus',
    title: 'BABI JUS',
    category: { fr: 'Site vitrine immersif · boissons ivoiriennes', en: 'Immersive showcase · Ivorian drinks' },
    summary: {
      fr: 'Univers de marque pour des jus ivoiriens : 24 saveurs, bouteilles animées et vues 3D à 360°.',
      en: 'Brand universe for Ivorian juices: 24 flavours, animated bottles and 360° 3D views.',
    },
    description: {
      fr: 'Création d’un univers de marque pour des jus ivoiriens : identité visuelle, packagings et site immersif de 33 pages. Catalogue de 24 saveurs avec recherche et filtres, bouteilles animées au défilement, ingrédients en spirale et vues 3D à 360°. Carte interactive de Côte d’Ivoire avec géolocalisation facultative et points de vente de démonstration clairement signalés. Contact WhatsApp et email, accessibilité et déploiement automatisé sur GitHub Pages.',
      en: 'Brand universe for Ivorian juices: identity, packaging and a 33-page immersive site. 24 flavours with search and filters, scroll-animated bottles, 360° 3D views and an interactive map of Côte d’Ivoire.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'GSAP', 'Three.js', 'Leaflet'],
    url: 'https://babijus.myoctogone.com/',
    live: true,
    image: img('babijus-web.webp'),
    mobileImage: img('babijus-mobile.webp'),
    stats: [
      { value: '24', label: { fr: 'Saveurs présentées', en: 'Flavours' } },
      { value: '33', label: { fr: 'Pages statiques', en: 'Static pages' } },
      { value: '360°', label: { fr: 'Vues produits en 3D', en: '3D product views' } },
    ],
    groups: ['immersif', 'commerce'],
    featured: true,
  },
  {
    slug: 'cacaosat',
    title: 'CacaoSat',
    category: { fr: 'Agritech · satellite & traçabilité', en: 'Agritech · satellite & traceability' },
    summary: {
      fr: 'Traçabilité du cacao ivoirien : terrain 3D procédural, satellite en orbite et cartographie interactive.',
      en: 'Ivorian cocoa traceability: procedural 3D terrain, orbiting satellite and interactive mapping.',
    },
    description: {
      fr: 'Une expérience immersive de la traçabilité du cacao ivoirien : terrain 3D procédural, satellite en orbite, caméra au défilement et cartographie interactive. Vues agent, coopérative et exportateur, lots et rapport GeoJSON avec des données synthétiques clairement séparées de toute certification réelle.',
      en: 'An immersive take on Ivorian cocoa traceability: procedural 3D terrain, orbiting satellite, scroll camera and interactive mapping, with agent, cooperative and exporter views and GeoJSON reports on synthetic data.',
    },
    tags: ['Next.js', 'Three.js', 'Leaflet', 'GeoJSON', 'Satellite'],
    url: 'https://cacaosat.myoctogone.com/',
    live: true,
    image: img('cacaosat-web.webp'),
    mobileImage: img('cacaosat-mobile.webp'),
    groups: ['immersif', 'data'],
  },
  {
    slug: 'salmacreation',
    title: 'Salma Création',
    category: { fr: 'E-commerce maroquinerie', en: 'Leather goods e-commerce' },
    summary: {
      fr: 'Boutique en ligne de maroquinerie en cuir véritable, paiement Mobile Money et boutique physique à Abidjan.',
      en: 'Genuine leather goods online store with Mobile Money payment and a physical shop in Abidjan.',
    },
    description: {
      fr: 'Boutique en ligne de maroquinerie en cuir véritable à Abidjan : sacs d’affaires, sacs à dos et bandoulières à l’allure intemporelle. Catalogue produit avec fiches détaillées, paiement Mobile Money en ligne, mise en avant de la boutique physique (Boulevard Latrille) et livraison à Abidjan et au-delà. Interface Next.js, React, TypeScript et Tailwind CSS, animations soignées du bureau au mobile.',
      en: 'Genuine leather goods store in Abidjan: business bags, backpacks and crossbody bags. Product catalogue, Mobile Money payment, physical shop and delivery. Next.js, React, TypeScript and Tailwind CSS.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Mobile Money'],
    url: 'https://salmacreation.online/',
    image: img('salmacreation-web.webp'),
    mobileImage: img('salmacreation-mobile.webp'),
    stats: [
      { value: '3', label: { fr: 'Familles de produits', en: 'Product families' } },
      { value: '100%', label: { fr: 'Cuir véritable', en: 'Genuine leather' } },
    ],
    groups: ['commerce'],
  },
  {
    slug: 'spaghetti-dabidjan',
    title: 'Spaghetti d’Abidjan',
    category: { fr: 'E-commerce alimentaire', en: 'Food e-commerce' },
    summary: {
      fr: 'Commande et livraison de plats ivoiriens, catalogue par catégories et tunnel de commande fluide.',
      en: 'Ordering and delivery of Ivorian dishes, category catalogue and smooth checkout.',
    },
    description: {
      fr: 'Commande et livraison de plats ivoiriens authentiques. Catalogue dynamique par catégories, filtres par budget et profil, tunnel de commande fluide du choix du plat à la livraison.',
      en: 'Ordering and delivery of authentic Ivorian dishes. Dynamic category catalogue, budget and profile filters, and a smooth checkout from dish to delivery.',
    },
    tags: ['E-commerce', 'Catalogue', 'Panier & commande'],
    url: 'https://spaguettidabidjan.com/',
    image: img('spaghetti-web.webp'),
    mobileImage: img('spaghetti-mobile.webp'),
    groups: ['commerce'],
  },
  {
    slug: 'sportif-africa',
    title: 'Sportif Africa',
    category: { fr: 'E-commerce sportif', en: 'Sports e-commerce' },
    summary: {
      fr: 'Boutique en ligne pour clubs et athlètes : ventes flash, catalogue segmenté et paiement Wave.',
      en: 'Online store for clubs and athletes: flash sales, segmented catalogue and Wave payment.',
    },
    description: {
      fr: 'Boutique en ligne pour clubs, académies et athlètes de Côte d’Ivoire. Ventes flash avec compte à rebours, catalogue segmenté, paiement mobile sécurisé via Wave, livraison à Abidjan.',
      en: 'Online store for clubs, academies and athletes in Côte d’Ivoire. Countdown flash sales, segmented catalogue, secure Wave mobile payment, delivery in Abidjan.',
    },
    tags: ['E-commerce', 'Ventes flash', 'Paiement Wave'],
    url: 'https://sportifafrica.com/',
    image: img('sportif-web.webp'),
    stats: [
      { value: '500+', label: { fr: 'Clubs équipés', en: 'Clubs equipped' } },
      { value: '48h', label: { fr: 'Livraison Abidjan', en: 'Delivery in Abidjan' } },
    ],
    groups: ['commerce'],
  },
  {
    slug: 'edone',
    title: 'Edone',
    category: { fr: 'ERP éducatif', en: 'Education ERP' },
    summary: {
      fr: 'Gestion académique, administrative et financière des établissements. 1er Prix Moov Africa 2025.',
      en: 'Academic, administrative and financial management for schools. 1st Prize Moov Africa 2025.',
    },
    description: {
      fr: 'Gestion complète du cycle académique, administratif et financier d’un établissement : inscriptions, emplois du temps, notes, facturation, communication. Déployé en pilote dans quatre établissements.',
      en: 'Full management of a school’s academic, administrative and financial cycle: enrolment, timetables, grades, billing, communication. Piloted in four schools.',
    },
    tags: ['Django', 'Flutter', 'PostgreSQL'],
    award: { fr: '1er Prix Moov Africa CI StartUp Challenge 2025', en: '1st Prize, Moov Africa CI StartUp Challenge 2025' },
    url: 'https://edone.my/',
    live: true,
    image: img('edone-web.webp'),
    mobileImage: img('edone-mobile.webp'),
    groups: ['metier', 'produit'],
    featured: true,
  },
  {
    slug: 'fne-ivoire',
    title: 'FNE Ivoire',
    category: { fr: 'Facturation électronique', en: 'Electronic invoicing' },
    summary: {
      fr: 'Facturation électronique pour les entreprises ivoiriennes : 25 pages, 8 modules et démonstration de facture.',
      en: 'Electronic invoicing for Ivorian companies: 25 pages, 8 modules and an invoice demo.',
    },
    description: {
      fr: 'Site de présentation Next.js de FNE Ivoire, une plateforme de gestion de la facturation électronique pour les entreprises ivoiriennes. Identité vert profond et citron, 25 pages de contenu, huit modules présentés, parcours PME, cabinets et groupes, guides sourcés et démonstration interactive de facture avec calculs et impression d’un exemple sans valeur fiscale. Contact WhatsApp et déploiement GitHub Pages sur domaine personnalisé.',
      en: 'Next.js presentation site for FNE Ivoire, an electronic invoicing platform for Ivorian companies: 25 pages, eight modules, SME/firm/group journeys, sourced guides and an interactive invoice demo.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Design UI'],
    url: 'https://fne.myoctogone.com/',
    live: true,
    image: img('fne-web.webp'),
    mobileImage: img('fne-mobile.webp'),
    stats: [
      { value: '25', label: { fr: 'Pages de présentation', en: 'Pages' } },
      { value: '8', label: { fr: 'Modules détaillés', en: 'Modules' } },
    ],
    groups: ['metier', 'data'],
  },
  {
    slug: 'xofa',
    title: 'XOFA · BRVM Analytics',
    category: { fr: 'Données financières', en: 'Financial data' },
    summary: {
      fr: 'La bourse de l’UEMOA lisible par tous : cours, 3D, bons plans, simulateur et guide.',
      en: 'The WAEMU stock exchange made readable: prices, 3D, picks, simulator and guide.',
    },
    description: {
      fr: 'La bourse de l’UEMOA, lisible par tous : cours, indices et obligations de la BRVM historisés chaque jour, cote en 3D, carte thermique, comparateur, bons plans calculés, simulateur, fiches des 48 sociétés cotées, annuaire des SGI et SGO, guide du débutant, lexique et un assistant qui répond avec les vraies données du marché.',
      en: 'The WAEMU stock exchange made readable: BRVM prices, indices and bonds recorded every session, a 3D market view, heatmap, comparison tool, computed picks, simulator, profiles of the 48 listed companies, broker directory, beginner guide, glossary and an assistant answering with live market data.',
    },
    tags: ['Next.js', 'Three.js', 'Data viz', 'Fintech'],
    url: 'https://xofa.myoctogone.com/',
    live: true,
    image: img('xofa-web.webp'),
    mobileImage: img('xofa-mobile.webp'),
    groups: ['data'],
  },
  {
    slug: 'momofund',
    title: 'MomoFund',
    category: { fr: 'Fintech · financement participatif', en: 'Fintech · crowdfunding' },
    summary: {
      fr: 'Crowdfunding autour de l’API MTN Mobile Money, 2ᵉ place au Hackathon MTN MTS 2024.',
      en: 'Crowdfunding on the MTN Mobile Money API, 2nd place at the MTN MTS 2024 Hackathon.',
    },
    description: {
      fr: 'Un projet Flutter de financement participatif autour de l’API MTN Mobile Money, distingué au Hackathon MTN MTS 2024. La vitrine Next.js présente trois campagnes fictives, des interfaces web et mobile, un dashboard porteur et un simulateur de contribution sans paiement réel.',
      en: 'A Flutter crowdfunding project built on the MTN Mobile Money API, awarded at the MTN MTS 2024 Hackathon. The Next.js showcase presents three sample campaigns, web and mobile UIs and a contribution simulator.',
    },
    tags: ['Flutter', 'MTN MoMo API', 'Next.js'],
    award: { fr: '2ᵉ place, Hackathon MTN MTS 2024', en: '2nd place, MTN MTS Hackathon 2024' },
    url: 'https://momofund.myoctogone.com/',
    live: true,
    image: img('momofund-web.webp'),
    mobileImage: img('momofund-mobile.webp'),
    groups: ['data', 'produit'],
  },
  {
    slug: 'wave-business-api-sdk',
    title: 'Wave Business API SDK',
    category: { fr: 'Outillage open-source', en: 'Open-source tooling' },
    summary: {
      fr: 'Kit Python publié sur PyPI pour intégrer paiements, payouts et webhooks Wave Business.',
      en: 'Python kit on PyPI to integrate Wave Business payments, payouts and webhooks.',
    },
    description: {
      fr: 'Kit de développement Python publié sur PyPI pour intégrer paiements, payouts et webhooks Wave Business en quelques lignes. Signature HMAC-SHA256 systématique, documentation complète et tests automatisés.',
      en: 'Python SDK on PyPI to integrate Wave Business payments, payouts and webhooks in a few lines. Systematic HMAC-SHA256 signing, full docs and automated tests.',
    },
    tags: ['Python', 'PyPI', 'HMAC-SHA256'],
    url: 'https://github.com/daniel10027/wave-business-api',
    repo: true,
    image: img('wave-web.webp'),
    groups: ['data', 'produit'],
  },
  {
    slug: 'bantoo',
    title: 'BanToo',
    category: { fr: 'Pressing à domicile', en: 'Home laundry service' },
    summary: {
      fr: 'Collecte, lavage et livraison de linge en 24h, suivi du coursier et paiement Mobile Money.',
      en: 'Laundry pickup, cleaning and delivery in 24h, courier tracking and Mobile Money payment.',
    },
    description: {
      fr: 'Plateforme de collecte, lavage, repassage et livraison de linge en 24h à Abidjan, via un réseau de pressings partenaires vérifiés. Suivi du coursier en temps réel, paiement Mobile Money (Wave, Orange Money, MTN MoMo, Moov Money) ou espèces, trois applications liées (client, coursier, pressing).',
      en: 'Laundry pickup, ironing and delivery in 24h in Abidjan through verified partner cleaners. Real-time courier tracking, Mobile Money or cash, and three linked apps (customer, courier, cleaner).',
    },
    tags: ['Flutter', 'Django', 'Mobile Money', 'Suivi temps réel'],
    url: 'https://bantoo.myoctogone.com/',
    live: true,
    image: img('bantoo-web.webp'),
    groups: ['produit'],
  },
  {
    slug: 'allocar',
    title: 'AlloCar',
    category: { fr: 'Mobilité & covoiturage', en: 'Mobility & ride sharing' },
    summary: {
      fr: 'Mobilité à Abidjan : interfaces passager et conducteur, carte interactive et tracés routiers réels.',
      en: 'Mobility in Abidjan: rider and driver interfaces, interactive map and real routes.',
    },
    description: {
      fr: 'Une expérience de mobilité pensée pour Abidjan : interfaces passager et conducteur, tableau de bord web, carte interactive et trois tracés routiers réels. La vitrine Next.js met en scène le projet Flutter, Angular et Flask avec un GIF original et une démonstration de trajets aux données fictives.',
      en: 'A mobility experience designed for Abidjan: rider and driver UIs, web dashboard, interactive map and three real routes, showcasing the Flutter, Angular and Flask project.',
    },
    tags: ['Next.js', 'Flutter', 'Angular', 'Flask', 'Leaflet'],
    url: 'https://allocar.myoctogone.com/',
    live: true,
    image: img('allocar-web.webp'),
    mobileImage: img('allocar-mobile.webp'),
    groups: ['produit'],
  },
  {
    slug: 'voltara',
    title: 'VOLTARA',
    category: { fr: 'Mobilité électrique', en: 'Electric mobility' },
    summary: {
      fr: 'Mobilité et énergie propre : véhicules électriques, swapping de batteries, VTC, livraison et paiement échelonné.',
      en: 'Clean mobility and energy: EVs, battery swapping, ride hailing, delivery and instalment payment.',
    },
    description: {
      fr: 'Plateforme intégrée de mobilité et d’énergie propre : vente et location de véhicules et motos électriques, recharge, swapping de batteries en moins de 2 minutes, VTC (VOLTARA Ride), livraison (VOLTARA Go), solaire et paiement échelonné (VOLTARA Pay) pour les entreprises et particuliers d’Afrique de l’Ouest.',
      en: 'Integrated clean mobility and energy platform: EV and e-bike sales and rental, charging, sub-2-minute battery swapping, ride hailing, delivery, solar and instalment payment across West Africa.',
    },
    tags: ['VTC', 'Énergie / Recharge', 'Paiement échelonné'],
    url: 'https://voltara.myoctogone.com/',
    live: true,
    image: img('voltara-web.webp'),
    groups: ['produit'],
  },
  {
    slug: 'ivolt',
    title: 'IVOLT',
    category: { fr: 'Mobilité électrique', en: 'Electric mobility' },
    summary: {
      fr: 'Véhicules et motos électriques, VTC, stations de charge, battery swapping et solaire à Abidjan.',
      en: 'EVs and e-bikes, ride hailing, charging stations, battery swapping and solar in Abidjan.',
    },
    description: {
      fr: 'Catalogue de véhicules et motos électriques (dont BYD), VTC électrique, livraison à moto, réseau de stations de charge et battery swapping en moins de 3 minutes, installation de bornes et panneaux solaires pour particuliers et entreprises à Abidjan et en Afrique de l’Ouest.',
      en: 'Catalogue of electric cars and motorbikes (including BYD), electric ride hailing, motorbike delivery, charging network and sub-3-minute battery swapping, plus chargers and solar panels.',
    },
    tags: ['VTC', 'Recharge', 'Solaire', 'Battery swapping'],
    url: 'https://ivolt.myoctogone.com/',
    live: true,
    image: img('ivolt-web.webp'),
    groups: ['produit'],
  },
  {
    slug: 'pandatree',
    title: 'PandaTree',
    category: { fr: 'Cartographie & SIG', en: 'Mapping & GIS' },
    summary: {
      fr: 'Patrimoine végétal ivoirien : atlas de six espèces, carte Leaflet et démonstration de reconnaissance de feuille.',
      en: 'Ivorian plant heritage: six-species atlas, Leaflet map and leaf recognition demo.',
    },
    description: {
      fr: 'Projet de gestion, cartographie et reconnaissance du patrimoine végétal ivoirien, avec backend Django/DRF et usages mobiles Flutter. Site immersif Next.js de 25 pages : paysages forestiers, atlas pédagogique de six espèces avec références botaniques, carte Leaflet et douze emplacements fictifs filtrables, parcours de collecte et démonstration locale de prévisualisation de feuille.',
      en: 'Management, mapping and recognition of Ivorian plant heritage with a Django/DRF backend and Flutter apps. 25-page immersive Next.js site with forest landscapes, a six-species atlas, Leaflet map and a leaf preview demo.',
    },
    tags: ['Django', 'Flutter', 'Next.js', 'Leaflet', 'SIG'],
    url: 'https://pandatree.myoctogone.com/',
    live: true,
    image: img('pandatree-web.webp'),
    mobileImage: img('pandatree-mobile.webp'),
    groups: ['immersif', 'data'],
  },
  {
    slug: 'os-iris',
    title: 'Osiris',
    category: { fr: 'ERP · gestion des PME', en: 'ERP · SME management' },
    summary: {
      fr: 'ERP pour PME ivoiriennes : stocks, ventes et comptabilité commerciale, caisse de démonstration.',
      en: 'ERP for Ivorian SMEs: stock, sales and commercial accounting, with a demo till.',
    },
    description: {
      fr: 'Un projet ERP pour les PME ivoiriennes : stocks, ventes et comptabilité commerciale autour de Django et PostgreSQL. Sa vitrine Next.js présente huit modules, des interfaces web et mobile, un tableau de bord interactif et une caisse de démonstration avec des données fictives.',
      en: 'An ERP for Ivorian SMEs: stock, sales and commercial accounting on Django and PostgreSQL. The Next.js showcase presents eight modules, web and mobile UIs, an interactive dashboard and a demo till.',
    },
    tags: ['Django', 'PostgreSQL', 'Next.js', 'ERP'],
    url: 'https://osiris.myoctogone.com/',
    live: true,
    image: img('osiris-web.webp'),
    mobileImage: img('osiris-mobile.webp'),
    groups: ['metier'],
  },
  {
    slug: 'sentinelle-rh',
    title: 'Sentinelle RH',
    category: { fr: 'RH · gestion des présences', en: 'HR · attendance management' },
    summary: {
      fr: 'Présences par RFID, QR code et reconnaissance faciale, tableau de bord multi-sites.',
      en: 'Attendance via RFID, QR code and facial recognition, multi-site dashboard.',
    },
    description: {
      fr: 'Un projet de gestion des présences autour de Django, OpenCV, Redis et Django Channels. La vitrine Next.js présente huit modules, une borne simulée, un tableau de bord multi-sites et un espace employé mobile avec des données fictives et des calculs pédagogiques.',
      en: 'Attendance management built on Django, OpenCV, Redis and Django Channels. The Next.js showcase presents eight modules, a simulated kiosk, a multi-site dashboard and a mobile employee space.',
    },
    tags: ['Django', 'OpenCV', 'Redis', 'Next.js'],
    url: 'https://sentinelle.myoctogone.com/',
    live: true,
    image: img('sentinelle-web.webp'),
    mobileImage: img('sentinelle-mobile.webp'),
    groups: ['metier'],
  },
  {
    slug: 'timestrackers',
    title: 'TimeTracker',
    category: { fr: 'Présences & suivi RH', en: 'Attendance & HR tracking' },
    summary: {
      fr: 'Suivi des présences, retards et absences, simulateur de durées et export CSV.',
      en: 'Attendance, lateness and absence tracking with a duration simulator and CSV export.',
    },
    description: {
      fr: 'Application Django de suivi des présences : entreprises, services, employés, horaires, retards, absences, réclamations et rapports. Site de présentation Next.js avec 25 pages, identité prune et corail, maquettes interactives, simulateur de durées et export CSV illustratif.',
      en: 'Django attendance app: companies, departments, staff, schedules, lateness, absences, claims and reports. 25-page Next.js presentation site with interactive mockups and a duration simulator.',
    },
    tags: ['Django', 'Next.js', 'React', 'TypeScript'],
    url: 'https://times.myoctogone.com/',
    live: true,
    image: img('timetracker-web.webp'),
    mobileImage: img('timetracker-mobile.webp'),
    groups: ['metier'],
  },
  {
    slug: 'ma-resie',
    title: 'Ma Resie',
    category: { fr: 'Immobilier', en: 'Real estate' },
    summary: {
      fr: 'Présentation de logements avec catalogue visuel et filtres par catégories.',
      en: 'Housing showcase with a visual catalogue and category filters.',
    },
    description: {
      fr: 'Plateforme de présentation de logements avec catalogue visuel, filtres par catégories et interface Next.js adaptée aux écrans ordinateur et mobile.',
      en: 'Housing presentation platform with a visual catalogue, category filters and a Next.js interface for desktop and mobile.',
    },
    tags: ['Next.js', 'React', 'Immobilier'],
    url: 'https://ma-resie.vercel.app/',
    live: true,
    image: img('maresie-web.webp'),
    mobileImage: img('maresie-mobile.webp'),
    groups: ['commerce'],
  },
];

export const realisationBySlug = (slug: string) => realisations.find((r) => r.slug === slug);
