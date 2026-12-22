export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  prefix?: string;
  duration?: string;
  description: string;
  badge?: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  subtitle: string;
  previewImage: string;
  items: ServiceItem[];
}

export interface ReviewItem {
  id: string;
  author: string;
  date: string;
  rating: number;
  highlight: string;
  quote: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  category: string;
  priceHint: string;
  image: string;
  aspect: string;
  note: string;
  isReal?: boolean;
}

export interface SupplierBrand {
  id: string;
  name: string;
  specialty: string;
  origin: string;
  maisonNote: string;
}

export const SALON_INFO = {
  name: 'Le Salon by Doriana',
  tagline: 'Coiffure Femme & Enfant',
  addressLine1: 'Rue Chêne Hayette 60',
  addressLine2: '7331 Baudour · Saint-Ghislain',
  country: 'Belgique',
  phoneDisplay: '065 80 08 66',
  phoneRaw: '+3265800866',
  vat: 'BE0656640015',
  salonkeeUrl: 'https://salonkee.be/salon/le-salon-by-doriana',
  salonkeeGiftUrl: 'https://salonkee.be/salon/le-salon-by-doriana',
  instagramHandle: '@LESALONBYDORIANA',
  instagramUrl: 'https://www.instagram.com/lesalonbydoriana/',
  facebookLabel: 'LE SALON BY DORIANA',
  facebookUrl: 'https://www.facebook.com/search/top?q=Le%20Salon%20by%20Doriana',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rue+Ch%C3%AAne+Hayette+60+7331+Baudour+Belgique',
  supplierUrl: 'https://colorplus.be/fr/',
  featuredReelUrl: 'https://www.instagram.com/p/C7NAJLRtaBG/',
  teamIntroReelUrl: 'https://www.instagram.com/p/DUYtn7aAi-C/',
  teamPhoto: 'images/real/team-doriana.jpg',
  teamBio:
    'Chez Le Salon by Doriana à Baudour, chaque rendez-vous est un vrai moment de partage, d’écoute et de bonne humeur. Doriana et son équipe associent maîtrise technique (Ombré couture, Balayage lumineux, Lissage Ybera Paris) et accueil chaleureux pour sublimer chaque femme en toute confiance.',
  rating: '4,9',
  reviewCount: 72,
  fiveStarCount: 69,
  hours: [
    { days: 'Lundi — Mercredi', time: 'Fermé', open: false },
    { days: 'Jeudi — Vendredi', time: '09:00 – 18:00', open: true },
    { days: 'Samedi', time: '09:00 – 17:00', open: true },
    { days: 'Dimanche', time: 'Fermé', open: false },
  ],
  essentials: [
    {
      title: 'Parking Privé Gratuit',
      detail: 'Stationnement réservé juste devant le salon pour un accès facile et serein.',
    },
    {
      title: 'Sur Rendez-vous',
      detail: 'Réservation en ligne 24h/24 sur Salonkee ou par téléphone au 065 80 08 66.',
    },
    {
      title: 'Politique 48h',
      detail: 'En cas d’empêchement, merci de nous prévenir au minimum 48h à l’avance.',
    },
    {
      title: 'Règlement en Espèces',
      detail: 'Le salon ne dispose pas de terminal Bancontact ; le règlement s’effectue en espèces.',
    },
  ],
};

/** Official professional haircare & coloring brands from Color Plus (colorplus.be/fr/) + Ybera Paris */
export const SUPPLIER_BRANDS: SupplierBrand[] = [
  {
    id: 'ybera',
    name: 'Ybera Paris',
    specialty: 'Lissage Haute Couture',
    origin: 'Paris · Rituel Signature',
    maisonNote: 'Protocole exclusif de lissage et réparation profonde pour une brillance miroir soyeuse sans frisottis.',
  },
  {
    id: 'loreal',
    name: 'L’Oréal Professionnel',
    specialty: 'Blond Studio & Coloration',
    origin: 'Paris · Maison Historique',
    maisonNote: 'Référence mondiale de l’éclaircissement sur-mesure, des blonds perlés lumineux et de la protection de la fibre.',
  },
  {
    id: 'colorwow',
    name: 'Color Wow',
    specialty: 'Dream Coat & Brillance Miroir',
    origin: 'New York · Soin Anti-Humidité',
    maisonNote: 'Finition « glass hair » imperméable à l’humidité pour un brushing soyeux et lumineux longue tenue.',
  },
  {
    id: 'fanola',
    name: 'Fanola',
    specialty: 'No Yellow & Glow Glossy',
    origin: 'Italie · Coloration Experte',
    maisonNote: 'Neutralisation haute précision des reflets chauds pour préserver la pureté des blonds froids et polaires.',
  },
  {
    id: 'inebrya',
    name: 'Inebrya',
    specialty: 'Élixir Kératine & Soins',
    origin: 'Italie · Soins Capillaires',
    maisonNote: 'Rituels nourrissants à la kératine et aux huiles précieuses pour redonner souplesse et éclat aux longueurs.',
  },
  {
    id: 'haircompany',
    name: 'Hair Company',
    specialty: 'Expertise Professionnelle',
    origin: 'Italie · Cosmétique Salon',
    maisonNote: 'Formules techniques dédiées aux salons exigeants pour allier tenue de couleur et confort du cuir chevelu.',
  },
  {
    id: 'orotherapy',
    name: 'Oro Therapy',
    specialty: 'Or Micro-Actif & Argan',
    origin: 'Italie · Or 24K & Argan',
    maisonNote: 'Soins enrichis en or micro-actif 24 carats et huile d’argan bio pour une douceur satinée immédiate.',
  },
  {
    id: 'hairtoxx',
    name: 'Hairtoxx',
    specialty: 'Cryothérapie & Botox Capillaire',
    origin: 'Traitement Reconstructeur',
    maisonNote: 'Soin intense à l’acide hyaluronique et au froid pour régénérer en profondeur les cheveux sensibilisés.',
  },
  {
    id: 'behair',
    name: 'Be Hair',
    specialty: 'Coloration & Rituels Pro',
    origin: 'Italie · Beauté Sur-Mesure',
    maisonNote: 'Nuances riches et lumineuses enrichies en caviar, collagène et kératine pour une brillance durable.',
  },
  {
    id: 'babyliss',
    name: 'BaByliss PRO 4Artists',
    specialty: 'Coiffage Haute Précision',
    origin: 'Outils Haute Performance',
    maisonNote: 'Appareils professionnels à contrôle thermique précis pour des brushings et ondulations wavy respectueux.',
  },
  {
    id: 'keratin',
    name: 'Keratin Structure',
    specialty: 'Réparation Profonde',
    origin: 'Soin Structurant',
    maisonNote: 'Reconstruction ciblée des écailles et renfort de kératine pour des longueurs disciplinées et soyeuses.',
  },
  {
    id: 'framar',
    name: 'Framar',
    specialty: 'Accessoires Coloration Pro',
    origin: 'Canada · Précision Balayage',
    maisonNote: 'Pinceaux et feuilles haute précision plébiscités par les coloristes pour des fondus et ombrés ultra-nets.',
  },
];

/** Authentic high-resolution photos of Le Salon by Doriana & real client transformations */
export const REAL_SALON_GALLERY = [
  {
    id: 'insta-blond-frange',
    title: 'Blond Perlé & Frange Rideau',
    category: 'Instagram @lesalonbydoriana',
    priceHint: 'Dès 100 €',
    image: 'images/real/insta-1.jpg',
    note: 'Balayage blond lumineux, frange rideau sur-mesure et brushing glamour.',
  },
  {
    id: 'insta-duo-lumiere',
    title: 'Duo Balayage & Ombré Miel',
    category: 'Instagram @lesalonbydoriana',
    priceHint: 'Dès 88 €',
    image: 'images/real/insta-2.jpg',
    note: 'Lisse miroir blond perlé et ondulations miel doré réalisés au salon.',
  },
  {
    id: 'real-ombre',
    title: 'Ombré Wavy Caramel',
    category: 'Réalisation Salon',
    priceHint: 'Dès 90 €',
    image: 'images/real/real-5.jpg',
    note: 'Ondulations souples et mèches caramel fondues sur base brune.',
  },
  {
    id: 'real-ybera',
    title: 'Lissage Miroir Ybera',
    category: 'Lissage Ybera Paris',
    priceHint: 'Dès 270 €',
    image: 'images/real/real-8.jpg',
    note: 'Brillance miroir liquide et discipline extrême signée Doriana.',
  },
  {
    id: 'real-polaire',
    title: 'Blond Polaire Perlé',
    category: 'Balayage & Coulage',
    priceHint: 'Dès 88 €',
    image: 'images/real/real-6.jpg',
    note: 'Voiles de blond froid ultra-fins et patine lumineuse.',
  },
  {
    id: 'real-carre-blond',
    title: 'Carré Blond Couture',
    category: 'Coupe & Balayage',
    priceHint: 'Dès 100 €',
    image: 'images/real/real-7.jpg',
    note: 'Carré graphique ultra-précis et reflets perle.',
  },
  {
    id: 'real-cuivre',
    title: 'Carré Cuivré Lumière',
    category: 'Coloration & Brushing',
    priceHint: 'Dès 35 €',
    image: 'images/real/real-4.jpg',
    note: 'Cuivré flamboyant ultra-glossy et coupe carrée nette.',
  },
  {
    id: 'real-espace',
    title: 'L’Atelier Rose Poudré',
    category: 'Le Salon · Baudour',
    priceHint: '60 Rue Chêne Hayette',
    image: 'images/real/real-1.jpg',
    note: 'Nos miroirs en arche et notre atmosphère douce et lumineuse.',
  },
  {
    id: 'real-bacs',
    title: 'Espace Bacs & Soins',
    category: 'Rituel Spa',
    priceHint: 'Dès 25 €',
    image: 'images/real/real-2.jpg',
    note: 'Détente, gommage cuir chevelu et masques professionnels.',
  },
  {
    id: 'real-accueil',
    title: 'L’Accueil du Salon',
    category: 'Parking Privé Devant',
    priceHint: 'Sur Rendez-vous',
    image: 'images/real/real-3.jpg',
    note: 'Un accueil chaleureux et souriant dès votre arrivée.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'coloration',
    label: 'Coloration & Lumière',
    subtitle: 'Fondu sur-mesure, ombrés lumineux et nuances haute couture',
    previewImage: 'images/real/real-5.jpg',
    items: [
      {
        id: 'ombre-naturel',
        name: 'Ombré sur cheveux naturels',
        prefix: 'À partir de',
        price: '90 €',
        description: 'Éclaircissement fondu d’une douceur absolue pour illuminer une base vierge sans démarcation.',
        badge: 'Signature',
      },
      {
        id: 'ombre-couture',
        name: 'Ombré Couture',
        prefix: 'À partir de',
        price: '135 €',
        description: 'Création de relief multi-dimensionnel, patine sur-mesure et fini soyeux longue tenue.',
        badge: 'Best-Seller',
      },
      {
        id: 'balayage-brushing',
        name: 'Balayage + Coulage + Brushing',
        prefix: 'À partir de',
        price: '88 €',
        description: 'Voiles de lumière ultra-fins, neutralisation éclat et mise en forme aérienne.',
      },
      {
        id: 'balayage-coupe-brushing',
        name: 'Balayage + Coulage + Coupe + Brushing',
        prefix: 'À partir de',
        price: '100 €',
        description: 'La métamorphose complète associant lumière sur-mesure et ligne de coupe architecturale.',
      },
      {
        id: 'couleur-simple',
        name: 'Couleur simple',
        prefix: 'À partir de',
        price: '35 €',
        description: 'Couverture parfaite, reflets vibrants et respect optimal de la fibre capillaire.',
      },
      {
        id: 'coulage',
        name: 'Coulage / Patine Gloss',
        prefix: 'À partir de',
        price: '30 €',
        description: 'Réveille l’éclat d’un blond ou d’un brun tout en apportant un effet miroir instantané.',
      },
      {
        id: 'effet-lumiere',
        name: 'Effet Lumière',
        prefix: 'À partir de',
        price: '30 €',
        description: 'Touches solaires ciblées autour du visage pour un coup d’éclat subtil et naturel.',
      },
    ],
  },
  {
    id: 'ybera',
    label: 'Lissage Ybera Paris',
    subtitle: 'L’excellence du soin lissant haute parfumerie & brillance miroir',
    previewImage: 'images/real/real-8.jpg',
    items: [
      {
        id: 'ybera-lissage',
        name: 'Lissage Ybera Paris + Brushing',
        prefix: 'À partir de',
        price: '270 €',
        description:
          'Protocole exclusif Ybera Paris : discipline intense, réparation profonde de la fibre, brillance miroir 4K et douceur soyeuse pour plusieurs mois.',
        badge: 'Rituel d’Exception',
      },
    ],
  },
  {
    id: 'coupe',
    label: 'Coupe & Brushing',
    subtitle: 'Mouvement fluide, élégance quotidienne et finitions soyeuses',
    previewImage: 'images/real/real-7.jpg',
    items: [
      {
        id: 'brushing',
        name: 'Brushing Signature',
        prefix: 'À partir de',
        price: '18 €',
        description: 'Volume couture, lisse soyeux ou mouvement souple pensé pour durer.',
      },
      {
        id: 'coupe-brushing',
        name: 'Coupe + Brushing',
        prefix: 'À partir de',
        price: '30 €',
        description: 'Diagnostic morphologique, coupe précise et coiffage sublimé selon votre texture.',
        badge: 'Essentiel',
      },
      {
        id: 'wavy',
        name: 'Passage de plaque (Wavy)',
        price: '10 €',
        description: 'Ondulations souples et glamour façon éditorial, idéal en finition.',
      },
    ],
  },
  {
    id: 'chignon',
    label: 'Chignons & Événements',
    subtitle: 'Coiffures d’exception pour mariages, cérémonies et soirées',
    previewImage: 'images/lookbook-chignon.jpg',
    items: [
      {
        id: 'chignon-couture',
        name: 'Chignon Couture',
        prefix: 'À partir de',
        price: '40 €',
        description: 'Chignon bas sculptural, bohème chic ou attache raffinée travaillée mèche par mèche.',
        badge: 'Cérémonie',
      },
    ],
  },
  {
    id: 'soins',
    label: 'Soins & Rituel Spa',
    subtitle: 'Détoxification du cuir chevelu et nutrition intense',
    previewImage: 'images/real/real-2.jpg',
    items: [
      {
        id: 'gommage',
        name: 'Gommage du cuir chevelu',
        prefix: 'À partir de',
        price: '25 €',
        description: 'Exfoliation douce purifiante, oxygénation des racines et moment de lâcher-prise absolu.',
        badge: 'Spa Capillaire',
      },
      {
        id: 'masque-specifique',
        name: 'Masque spécifique',
        price: '10 €',
        description: 'Soin ciblé haute concentration adapté aux besoins précis de vos longueurs.',
      },
      {
        id: 'soin-express',
        name: 'Soin nourrissant',
        price: '5 €',
        description: 'Voile de douceur et de brillance instantanée pour faciliter le démêlage.',
      },
    ],
  },
  {
    id: 'enfants',
    label: 'Enfants (-12 ans)',
    subtitle: 'Douceur, patience et style pour les plus jeunes',
    previewImage: 'images/real/real-1.jpg',
    items: [
      {
        id: 'coupe-garcon',
        name: 'Coupe garçon (12 ans max)',
        price: '15 €',
        description: 'Coupe soignée et moderne réalisée avec bienveillance.',
      },
      {
        id: 'coupe-enfant',
        name: 'Coupe enfant (12 ans max)',
        price: '25 €',
        description: 'Coupe féminine douce et adaptée aux cheveux d’enfants.',
      },
      {
        id: 'coupe-enfant-brushing',
        name: 'Coupe enfant + Brushing (12 ans max)',
        price: '30 €',
        description: 'Coupe et coiffage soyeux comme les grandes.',
      },
    ],
  },
];

export const VERIFIED_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Catherine',
    date: '22 Nov. 2026',
    rating: 5,
    highlight: '« Elles ont littéralement sauvé mes cheveux »',
    quote:
      'Plus de deux ans que je leur confie mes cheveux et je ne changerais pour rien au monde ! Des filles exceptionnelles, talentueuses, qui ont littéralement sauvé mes cheveux et compris mes envies. Chaque rendez-vous est une bouffée de fraîcheur, de rires et de bonne humeur.',
  },
  {
    id: 'rev-2',
    author: 'Gloria',
    date: '4 Déc. 2026',
    rating: 5,
    highlight: '« Ombré magnifiquement réussi »',
    quote:
      'Ombré magnifiquement réussi, j’ai toujours exactement ce que je demande et je ne suis jamais déçue. L’ambiance est toujours au top !',
  },
  {
    id: 'rev-3',
    author: 'Camille',
    date: '23 Nov. 2026',
    rating: 5,
    highlight: '« À l’écoute de nos envies et de nos besoins »',
    quote:
      'Toujours un merveilleux moment passé avec l’équipe du salon ! On vient autant pour se faire chouchouter que pour profiter de votre spontanéité. On en ressort avec le sourire et un résultat au top.',
  },
  {
    id: 'rev-4',
    author: 'Geneviève',
    date: '15 Nov. 2026',
    rating: 5,
    highlight: '« Équipe professionnelle et sympathique »',
    quote:
      'Si vous cherchez une équipe professionnelle, attentive et chaleureuse, je vous conseille vivement ce salon. J’y vais depuis plusieurs mois et je ne suis jamais déçue.',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Blond Perlé & Frange Rideau',
    category: 'Instagram @lesalonbydoriana',
    priceHint: 'À partir de 100 €',
    image: 'images/real/insta-1.jpg',
    aspect: 'aspect-[3/4]',
    note: 'Balayage lumineux, frange rideau sur-mesure et brushing glamour.',
    isReal: true,
  },
  {
    id: 'lb-2',
    title: 'Duo Balayage & Ombré Miel',
    category: 'Instagram @lesalonbydoriana',
    priceHint: 'À partir de 88 €',
    image: 'images/real/insta-2.jpg',
    aspect: 'aspect-[4/5]',
    note: 'Lisse miroir blond perlé et ondulations miel doré réalisés au salon.',
    isReal: true,
  },
  {
    id: 'lb-3',
    title: 'Lissage Miroir Ybera',
    category: 'Rituel Signature',
    priceHint: 'À partir de 270 €',
    image: 'images/real/real-8.jpg',
    aspect: 'aspect-[3/4]',
    note: 'Discipline haute couture et brillance miroir liquide.',
    isReal: true,
  },
  {
    id: 'lb-4',
    title: 'Ombré Wavy Caramel',
    category: 'Réalisation Salon',
    priceHint: 'À partir de 90 €',
    image: 'images/real/real-5.jpg',
    aspect: 'aspect-[4/3]',
    note: 'Fondu soyeux multi-tons et ondulations lumineuses.',
    isReal: true,
  },
];
