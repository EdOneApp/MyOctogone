import type { Localized } from '../i18n/utils';

/** Direction immersive de chaque filiale : couleur, scène 3D, récit et méthode. */
export interface Universe {
  n: string;
  accent: string;
  /** Deuxième teinte, pour les dégradés et les lumières de la scène. */
  accent2: string;
  /** Grand mot affiché derrière la scène. */
  word: Localized;
  /** Phrase d’accroche de la page. */
  headline: Localized;
  /** Ce que fait la scène 3D, affiché en légende. */
  sceneCaption: Localized;
  manifesto: Localized;
  process: { title: Localized; text: Localized }[];
}

export const universe: Record<string, Universe> = {
  technologies: {
    n: '01',
    accent: '#6C8CFF',
    accent2: '#FBB040',
    word: { fr: 'CODE', en: 'CODE' },
    headline: { fr: 'Des produits numériques qui tiennent la charge.', en: 'Digital products that hold the load.' },
    sceneCaption: {
      fr: 'Nos réalisations en orbite. Bougez la souris, faites défiler.',
      en: 'Our work in orbit. Move your mouse, scroll.',
    },
    manifesto: {
      fr: 'Un site, une application ou une plateforme ne vaut que par sa capacité à servir longtemps après sa livraison. Nous concevons, nous livrons, puis nous restons à vos côtés.',
      en: 'A website, an app or a platform is only worth what it delivers long after launch. We design, we ship, then we stay by your side.',
    },
    process: [
      { title: { fr: 'Diagnostic', en: 'Diagnosis' }, text: { fr: 'Un échange pour comprendre votre métier, vos utilisateurs et vos contraintes.', en: 'A conversation to understand your business, users and constraints.' } },
      { title: { fr: 'Cadrage & devis', en: 'Scope & quote' }, text: { fr: 'Périmètre, planning et budget écrits noir sur blanc, sans surprise.', en: 'Scope, schedule and budget in writing, with no surprises.' } },
      { title: { fr: 'Design & build', en: 'Design & build' }, text: { fr: 'Maquettes validées, développement par étapes, démonstrations régulières.', en: 'Approved mockups, staged development, regular demos.' } },
      { title: { fr: 'Mise en ligne & suivi', en: 'Launch & care' }, text: { fr: 'Déploiement, formation de vos équipes, maintenance et évolutions.', en: 'Deployment, team training, maintenance and upgrades.' } },
    ],
  },
  btp: {
    n: '02',
    accent: '#FF8A3D',
    accent2: '#FBB040',
    word: { fr: 'BÂTIR', en: 'BUILD' },
    headline: { fr: 'Du plan à la remise des clés.', en: 'From blueprint to handover.' },
    sceneCaption: {
      fr: 'Le bleu de plan devient béton : faites défiler pour monter les étages.',
      en: 'The blueprint turns to concrete: scroll to raise the floors.',
    },
    manifesto: {
      fr: 'Un ouvrage se juge sur trente ans. Nous construisons avec des méthodes contrôlées, des équipes formées à la sécurité et un suivi budgétaire partagé avec le maître d’ouvrage.',
      en: 'A structure is judged over thirty years. We build with controlled methods, safety-trained crews and budget tracking shared with the client.',
    },
    process: [
      { title: { fr: 'Études', en: 'Studies' }, text: { fr: 'Relevés, études de sol, plans d’exécution et métrés.', en: 'Surveys, soil studies, construction drawings and quantities.' } },
      { title: { fr: 'Gros œuvre', en: 'Structure' }, text: { fr: 'Fondations, structure et maçonnerie sous contrôle qualité.', en: 'Foundations, frame and masonry under quality control.' } },
      { title: { fr: 'Second œuvre & VRD', en: 'Finishing & utilities' }, text: { fr: 'Réseaux, finitions, voiries et aménagements.', en: 'Networks, finishing, roads and landscaping.' } },
      { title: { fr: 'Réception', en: 'Handover' }, text: { fr: 'Levée des réserves, dossier des ouvrages, garanties.', en: 'Snag clearance, as-built files, warranties.' } },
    ],
  },
  logistique: {
    n: '03',
    accent: '#2EC4B6',
    accent2: '#FBB040',
    word: { fr: 'FLUX', en: 'FLOW' },
    headline: { fr: 'Chaque conteneur à sa place, chaque colis à l’heure.', en: 'Every container in place, every parcel on time.' },
    sceneCaption: {
      fr: 'Le terminal s’anime : conteneurs empilés, navires en approche.',
      en: 'The terminal comes alive: stacked containers, ships inbound.',
    },
    manifesto: {
      fr: 'La logistique est une promesse tenue des milliers de fois par jour. Nous la rendons visible, mesurée et prévisible, du quai de Vridi au dernier kilomètre.',
      en: 'Logistics is a promise kept thousands of times a day. We make it visible, measured and predictable, from the Vridi quay to the last mile.',
    },
    process: [
      { title: { fr: 'Transit', en: 'Forwarding' }, text: { fr: 'Réservation fret, documents et dédouanement.', en: 'Freight booking, documents and customs.' } },
      { title: { fr: 'Entreposage', en: 'Storage' }, text: { fr: 'Réception, stockage sec ou froid, inventaire tournant.', en: 'Receiving, dry or cold storage, cycle counts.' } },
      { title: { fr: 'Préparation', en: 'Picking' }, text: { fr: 'Préparation de commandes et colisage tracés.', en: 'Tracked order picking and packing.' } },
      { title: { fr: 'Livraison', en: 'Delivery' }, text: { fr: 'Tournées optimisées et preuve de livraison numérique.', en: 'Optimised routes and digital proof of delivery.' } },
    ],
  },
  finance: {
    n: '04',
    accent: '#57E39A',
    accent2: '#FBB040',
    word: { fr: 'CAPITAL', en: 'CAPITAL' },
    headline: { fr: 'Des chiffres qui racontent une trajectoire.', en: 'Numbers that tell a trajectory.' },
    sceneCaption: {
      fr: 'Les courbes se dessinent, les pièces s’empilent au rythme du défilement.',
      en: 'Curves draw themselves, coins stack as you scroll.',
    },
    manifesto: {
      fr: 'Financer, c’est rendre un projet lisible. Nous structurons les opérations, nous parlons le langage des banques et nous gardons le cap sur la création de valeur.',
      en: 'Financing means making a project legible. We structure deals, speak the banks’ language and keep the focus on value creation.',
    },
    process: [
      { title: { fr: 'Analyse', en: 'Analysis' }, text: { fr: 'Diagnostic financier, besoins et capacité de remboursement.', en: 'Financial diagnosis, needs and repayment capacity.' } },
      { title: { fr: 'Modélisation', en: 'Modelling' }, text: { fr: 'Business plan, scénarios et plan de financement.', en: 'Business plan, scenarios and financing plan.' } },
      { title: { fr: 'Levée', en: 'Raising' }, text: { fr: 'Dossier, roadshow bancaire et négociation.', en: 'Deal book, bank roadshow and negotiation.' } },
      { title: { fr: 'Pilotage', en: 'Monitoring' }, text: { fr: 'Tableaux de bord et reporting aux partenaires.', en: 'Dashboards and partner reporting.' } },
    ],
  },
  'agro-alimentaire': {
    n: '05',
    accent: '#B5D334',
    accent2: '#FBB040',
    word: { fr: 'TERRE', en: 'SOIL' },
    headline: { fr: 'De la parcelle au rayon, une filière qui pousse droit.', en: 'From plot to shelf, a value chain that grows straight.' },
    sceneCaption: {
      fr: 'Le champ pousse sous vos yeux, le soleil suit le défilement.',
      en: 'The field grows before your eyes, the sun follows your scroll.',
    },
    manifesto: {
      fr: 'La valeur agricole se perd entre le champ et le marché. Nous structurons les filières pour qu’elle revienne aux producteurs, aux transformateurs et aux consommateurs.',
      en: 'Agricultural value leaks between field and market. We structure value chains so it returns to growers, processors and consumers.',
    },
    process: [
      { title: { fr: 'Producteurs', en: 'Growers' }, text: { fr: 'Contrats, appui technique et préfinancement de campagne.', en: 'Contracts, technical support and campaign pre-financing.' } },
      { title: { fr: 'Collecte', en: 'Collection' }, text: { fr: 'Pesée, qualité et traçabilité des lots dès le bord champ.', en: 'Weighing, quality and lot traceability from the field edge.' } },
      { title: { fr: 'Transformation', en: 'Processing' }, text: { fr: 'Unités de transformation et conditionnement.', en: 'Processing units and packaging.' } },
      { title: { fr: 'Marché', en: 'Market' }, text: { fr: 'Distribution locale, marques propres et export régional.', en: 'Local distribution, own brands and regional export.' } },
    ],
  },
  transport: {
    n: '06',
    accent: '#F25CA2',
    accent2: '#FBB040',
    word: { fr: 'ROUTE', en: 'ROAD' },
    headline: { fr: 'Des trajets sûrs, à l’heure, mesurés.', en: 'Safe, punctual, measured journeys.' },
    sceneCaption: {
      fr: 'La ligne roule en continu : bus, navettes et camions suivis en temps réel.',
      en: 'The line runs nonstop: buses, shuttles and trucks tracked live.',
    },
    manifesto: {
      fr: 'Un réseau de transport se gagne sur la régularité. Télématique, maintenance préventive et conducteurs formés : chaque kilomètre est suivi.',
      en: 'A transport network is won on reliability. Telematics, preventive maintenance and trained drivers: every kilometre is tracked.',
    },
    process: [
      { title: { fr: 'Étude de besoins', en: 'Needs study' }, text: { fr: 'Flux, horaires, points d’arrêt et volumes.', en: 'Flows, schedules, stops and volumes.' } },
      { title: { fr: 'Plan de transport', en: 'Transport plan' }, text: { fr: 'Lignes, rotations et dimensionnement de la flotte.', en: 'Lines, rotations and fleet sizing.' } },
      { title: { fr: 'Exploitation', en: 'Operations' }, text: { fr: 'Conducteurs, billettique et supervision en direct.', en: 'Drivers, ticketing and live supervision.' } },
      { title: { fr: 'Amélioration', en: 'Improvement' }, text: { fr: 'Indicateurs de ponctualité, coût au kilomètre, sécurité.', en: 'Punctuality, cost per km and safety indicators.' } },
    ],
  },
  formation: {
    n: '07',
    accent: '#A78BFA',
    accent2: '#FBB040',
    word: { fr: 'SAVOIR', en: 'LEARN' },
    headline: { fr: 'Former des talents qui font tourner l’économie.', en: 'Training the talent that keeps the economy running.' },
    sceneCaption: {
      fr: 'Les savoirs gravitent autour du livre ouvert. Survolez pour les attirer.',
      en: 'Knowledge orbits the open book. Hover to draw it in.',
    },
    manifesto: {
      fr: 'On apprend en faisant. Nos parcours s’appuient sur les projets réels du groupe pour que chaque apprenant reparte avec des compétences directement employables.',
      en: 'People learn by doing. Our tracks rely on the group’s real projects so every learner leaves with job-ready skills.',
    },
    process: [
      { title: { fr: 'Positionnement', en: 'Assessment' }, text: { fr: 'Évaluation du niveau et des objectifs de chacun.', en: 'Assessing each learner’s level and goals.' } },
      { title: { fr: 'Parcours', en: 'Track' }, text: { fr: 'Programme sur mesure, présentiel ou à distance.', en: 'Tailored programme, in person or online.' } },
      { title: { fr: 'Pratique', en: 'Practice' }, text: { fr: 'Cas réels, projets encadrés et mises en situation.', en: 'Real cases, supervised projects and simulations.' } },
      { title: { fr: 'Certification', en: 'Certification' }, text: { fr: 'Évaluation finale, attestation et suivi d’insertion.', en: 'Final assessment, certificate and placement follow-up.' } },
    ],
  },
  securite: {
    n: '08',
    accent: '#FF4D5E',
    accent2: '#FBB040',
    word: { fr: 'VEILLE', en: 'WATCH' },
    headline: { fr: 'Protéger, détecter, intervenir. Jour et nuit.', en: 'Protect, detect, respond. Day and night.' },
    sceneCaption: {
      fr: 'Le dôme de surveillance balaie le site. Les points rouges sont des alertes levées.',
      en: 'The surveillance dome sweeps the site. Red dots are alerts being cleared.',
    },
    manifesto: {
      fr: 'La sûreté ne se voit que lorsqu’elle manque. Nous combinons agents formés, supervision 24 h sur 24 et technologies du groupe pour des dispositifs mesurables.',
      en: 'Security is only noticed when it fails. We combine trained officers, 24/7 supervision and the group’s technology for measurable protection.',
    },
    process: [
      { title: { fr: 'Audit', en: 'Audit' }, text: { fr: 'Analyse des risques et des vulnérabilités du site.', en: 'Site risk and vulnerability analysis.' } },
      { title: { fr: 'Dispositif', en: 'Setup' }, text: { fr: 'Agents, caméras, contrôle d’accès dimensionnés.', en: 'Right-sized officers, cameras and access control.' } },
      { title: { fr: 'Supervision', en: 'Monitoring' }, text: { fr: 'Centre de télésurveillance et levée de doute vidéo.', en: 'Monitoring centre and video verification.' } },
      { title: { fr: 'Rapport', en: 'Reporting' }, text: { fr: 'Main courante numérique et indicateurs mensuels.', en: 'Digital logbook and monthly indicators.' } },
    ],
  },
};
