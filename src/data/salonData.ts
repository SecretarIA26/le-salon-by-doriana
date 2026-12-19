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

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'coloration',
    label: 'Coloration & Lumière',
    subtitle: 'Fondu sur-mesure, ombrés lumineux et nuances haute couture',
    previewImage: 'images/lookbook-ombre.jpg',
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
    previewImage: 'images/ybera-ritual.jpg',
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
    previewImage: 'images/hero-couture.jpg',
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
    previewImage: 'images/lookbook-soin.jpg',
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
    previewImage: 'images/salon-interior.jpg',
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
    title: 'Ombré Champagne & Miel',
    category: 'Coloration Couture',
    priceHint: 'À partir de 90 €',
    image: 'images/lookbook-ombre.jpg',
    aspect: 'aspect-[3/4]',
    note: 'Fondu soyeux multi-tons et ondulations lumineuses.',
  },
  {
    id: 'lb-2',
    title: 'Lissage Miroir Ybera Paris',
    category: 'Rituel Signature',
    priceHint: 'À partir de 270 €',
    image: 'images/ybera-ritual.jpg',
    aspect: 'aspect-[4/5]',
    note: 'Discipline haute parfumerie et brillance liquide.',
  },
  {
    id: 'lb-3',
    title: 'Chignon Bas Sculptural',
    category: 'Mariée & Soirée',
    priceHint: 'À partir de 40 €',
    image: 'images/lookbook-chignon.jpg',
    aspect: 'aspect-[3/4]',
    note: 'Attache couture vaporeuse aux reflets or rose.',
  },
  {
    id: 'lb-4',
    title: 'Rituel Gommage & Masque',
    category: 'Spa Capillaire',
    priceHint: 'À partir de 25 €',
    image: 'images/lookbook-soin.jpg',
    aspect: 'aspect-[4/3]',
    note: 'Détoxification du cuir chevelu et nutrition soyeuse.',
  },
];
