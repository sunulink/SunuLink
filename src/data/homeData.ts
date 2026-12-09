import { Mail, Phone, LucideIcon } from "lucide-react";

export interface HeroImage {
  src: string;
  alt: string;
  type: string;
  text: string;
}

export interface Service {
  id: number;
  title: string;
  image: string;
  description: string;
}

export interface ContactInfo {
  icon: LucideIcon;
  title: string;
  value: string;
  link: string;
}

export interface Testimonial {
  name: string;
  company: string;
  text: string;
  rating: number;
}

export interface Pack {
  slug: string;
  name: string;
  duration: string;
  price: string;
  period?: string;
  tagline: string;
  description: string;
  features: string[];
  icon: "sparkles" | "star" | "crown" | "link-ia-start" | "link-ia-growth" | "link-ia-transformation";
  gradient: string;
  buttonColor?: string;
  badge?: string;
  recommended?: boolean;
}

export const heroImages: HeroImage[] = [
  {
    // Ancienne image conservée temporairement
    // src: "/portfolio/link-ia.JPG",
    // alt: "Intelligence Artificielle",
    // type: "cover",
    // text: "Nous intégrons l'IA au service de votre efficacité et créativité. Nos solutions intelligentes optimisent vos performances et enrichissent votre stratégie.",

    src: "/portfolio/Portrait_festif_au_bureau.png",
    alt: "Nouvelle image du Hero",
    type: "cover",
    text: "Nous intégrons l'IA au service de votre efficacité et créativité. Nos solutions intelligentes optimisent vos performances et enrichissent votre stratégie.",
  },
];

export const services: Service[] = [
  {
    id: 1,
    title: "Stratégie & Conseil",
    image: "/opt/services/service-strategie-conseil.webp",
    description: "Nous construisons avec vous une vision claire et durable de votre communication. De l'analyse à l'action, nous transformons vos ambitions en plans stratégiques mesurables."
  },
  {
    id: 2,
    title: "Création Visuelle & Contenus",
    image: "/opt/services/service-creation-visuelle-contenus.webp",
    description: "Nous donnons forme et émotion à vos idées. Chaque visuel, chaque mot et chaque concept sont pensés pour captiver, inspirer et engager."
  },
  {
    id: 3,
    title: "Branding & Positionnement",
    image: "/opt/services/service-branding-positionnement.webp",
    description: "Nous révélons la force émotionnelle et stratégique de votre marque. De la conception à la mise en œuvre, nous façonnons une identité cohérente et différenciante."
  },
  {
    id: 4,
    title: "Digital, Réseaux & SEO",
    image: "/opt/services/service-digital-reseaux-seo.webp",
    description: "Nous façonnons votre présence digitale avec méthode, créativité et performance. De la conception web à la gestion de vos réseaux, nous bâtissons votre empreinte numérique."
  },
  {
    id: 5,
    title: "Développement Commercial & Partenariats",
    image: "/opt/services/service-developpement-partenariats.webp",
    description: "Nous transformons vos opportunités en résultats concrets. Nos experts développent des stratégies qui renforcent vos ventes et partenariats."
  },
  {
    id: 6,
    title: "Événementiel & Expérientiel",
    image: "/opt/services/service-evenementiel-experientiel2.webp",
    description: "Nous créons des événements qui racontent votre histoire et laissent une empreinte durable dans les esprits. De la conception à la mise en scène, chaque détail compte."
  }
];

export const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "infosunulink@gmail.com",
    link: "mailto:infosunulink@gmail.com",
  },
  {
    icon: Phone,
    title: "Téléphone",
    value: "+221 71 008 59 15",
    link: "tel:+221710085915",
  },
  {
    icon: Phone,
    title: "WhatsApp",
    value: "+221 71 008 59 15",
    link: "https://wa.me/221710085915", 
  },
];

// Alias exporté sous le nom de packsPub pour matcher avec le premier composant PacksSection
export const packsPub: Pack[] = [
  {
    slug: "teranga",
    name: "PACK TERANGA",
    duration: "Engagement recommandé : 3 mois",
    price: "450 000 FCFA",
    period: "/ mois",
    tagline: "Lancer sa communication proprement et efficacement.",
    description: "Le Pack Teranga accompagne les entreprises souhaitant construire une présence digitale professionnelle avec une communication claire, régulière et cohérente.",
    icon: "sparkles",
    gradient: "from-blue-500 to-cyan-500",
    buttonColor: "bg-blue-500 hover:bg-blue-600",
    badge: "Débuter",
    features: [
      "Mini stratégie digitale",
      "Création de contenus premium",
      "Gestion Facebook & Instagram",
      "Calendrier éditorial",
      "Reporting mensuel"
    ]
  },
  {
    slug: "xeewal",
    name: "PACK XEEWAL",
    duration: "Engagement recommandé : 6 mois",
    price: "750 000 FCFA",
    period: "/ mois",
    tagline: "Accélérer sa croissance et renforcer son image.",
    description: "Une solution destinée aux entreprises souhaitant développer leur visibilité, renforcer leur image et construire une audience engagée.",
    icon: "star",
    gradient: "from-orange-500 to-yellow-500",
    buttonColor: "bg-orange-500 hover:bg-orange-600",
    recommended: true,
    badge: "Le plus choisi",
    features: [
      "Stratégie marketing avancée",
      "Création de contenus premium",
      "Gestion multi-réseaux",
      "Shooting contenu",
      "Publicité digitale"
    ]
  },
  {
    slug: "buur",
    name: "PACK BUUR",
    duration: "Engagement recommandé : 12 mois",
    price: "1 750 000 FCFA",
    period: "/ mois",
    tagline: "Dominer son marché et devenir une référence.",
    description: "L’accompagnement ultime pour les entreprises souhaitant externaliser leur direction marketing et construire une marque forte.",
    icon: "crown",
    gradient: "from-purple-600 to-pink-600",
    buttonColor: "bg-purple-600 hover:bg-purple-700",
    badge: "Premium",
    features: [
      "Direction marketing",
      "Production intensive",
      "Gestion complète réseaux sociaux",
      "Automatisation",
      "KPI avancés"
    ]
  }
];

// Conserver l'export "packs" original pour assurer la compatibilité ascendante
export const packs = packsPub;

export const testimonials: Testimonial[] = [
  {
    name: "BDA SERVICE",
    company: "Client de SunuLink Consulting",
    text: "Nous avons eu le plaisir de bénéficier de l’accompagnement de SunuLink Consulting dans le développement et la structuration de notre marque BDA Service. Leur approche professionnelle, leur écoute et leur compréhension de nos besoins nous ont permis de mieux valoriser notre identité et notre positionnement. Une collaboration enrichissante que nous apprécions particulièrement.",
    rating: 5
  },
  {
    name: "BABELLE ACCUEIL",
    company: "Client de SunuLink Consulting",
    text: "SunuLink Consulting nous a accompagnés dans la valorisation de notre marque avec une approche créative et professionnelle. Nous avons particulièrement apprécié leur capacité à comprendre notre vision, à proposer des solutions adaptées et à traduire nos ambitions en une image de marque plus cohérente et attractive.",
    rating: 5
  },
  {
    name: "NATAA",
    company: "Client de SunuLink Consulting",
    text: "Collaborer avec SunuLink Consulting, c’est bénéficier d’une équipe à l’écoute, engagée et orientée vers les résultats. Leur accompagnement, leur créativité et leur volonté de comprendre les enjeux de notre activité constituent de véritables atouts. Nous apprécions cette collaboration et leur professionnalisme.",
    rating: 5
  },
  {
    name: "FRESHUP",
    company: "Client de SunuLink Consulting",
    text: "SunuLink Consulting a su apporter une vision professionnelle à notre projet. Leur accompagnement nous a permis de mieux valoriser notre marque et de disposer d’une communication plus cohérente avec nos ambitions. Nous avons particulièrement apprécié leur créativité, leur disponibilité et leur souci du détail.",
    rating: 5
  },
  {
    name: "FEMEZON",
    company: "Client de SunuLink Consulting",
    text: "Nous avons apprécié l’approche de SunuLink Consulting, qui a su comprendre l’essence de notre projet et proposer des solutions adaptées à notre identité. Leur travail témoigne d’une réelle volonté de qualité et d’une bonne compréhension des enjeux de communication et de positionnement.",
    rating: 5
  },
  {
    name: "ZAMI",
    company: "Client de SunuLink Consulting",
    text: "L’accompagnement de SunuLink Consulting a contribué à donner une meilleure expression visuelle à notre projet. Nous avons particulièrement apprécié leur sens de la créativité, leur professionnalisme et leur capacité à transformer une idée en une proposition concrète et structurée.",
    rating: 5
  },
  {
    name: "SOUFFLE DE VIE",
    company: "Client de SunuLink Consulting",
    text: "SunuLink Consulting a démontré une véritable capacité à comprendre notre vision et à la traduire en une communication adaptée à notre projet. Leur engagement, leur écoute et leur attention aux détails ont été des éléments particulièrement appréciables dans cette collaboration.",
    rating: 5
  },
  {
    name: "FADDECO",
    company: "Client de SunuLink Consulting",
    text: "Nous retenons de notre collaboration avec SunuLink Consulting une approche sérieuse, créative et orientée vers la satisfaction du client. Leur capacité à proposer des solutions adaptées et à accorder de l’importance à chaque détail constitue une réelle valeur ajoutée.",
    rating: 5
  }
];

export const collaborateurs = [
  // 6 Nouveaux ajouts de la zone jaune
  { name: "Le Kossou", logo: "/opt/collaborateurs/LOGO-LE-KOSSOU.webp" },
  { name: "Agence Babelle", logo: "/opt/collaborateurs/Babelle-Logo-violet.webp" },
  { name: "BDA Services", logo: "/opt/collaborateurs/BDA-Logo-couleur.webp" },
  { name: "NATAA", logo: "/opt/collaborateurs/LOGO-NATAA.webp" },
  { name: "De Bouche Bée", logo: "/opt/collaborateurs/logo-de-bouche-bae.webp" },
  { name: "Faddeco", logo: "/opt/collaborateurs/logo-faddeco.webp" },

  // 6 Logos existants du dossier
  { name: "Femezon", logo: "/opt/collaborateurs/femezon-logo.webp" },
  { name: "Royal Baobab", logo: "/opt/collaborateurs/LOGO-KING-MOUSSA.webp" },
  { name: "Zami", logo: "/opt/collaborateurs/logo-zami.webp" },
  { name: "Souffle de Vie", logo: "/opt/collaborateurs/LOGO-SOFFLE-DE-VIE.webp" },
  { name: "SenHorti Group", logo: "/opt/collaborateurs/LOGO-SenHorti-Group.webp" },
  { name: "FREHUP", logo: "/opt/collaborateurs/LOGO-FREHUP.webp" }
];

export const portfolioImages = [
  { src: "/portfolio/1.png", alt: "Design graphique 1", category: "branding" },
  { src: "/portfolio/2.png", alt: "Design graphique 2", category: "branding" },
];

export const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/19oMyxQApw/?mibextid=LQQJ4d",
    icon: "/facebook-176-svgrepo-com.svg",
    iconSize: "w-4 h-4"
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/sunulink-consulting/",
    icon: "/linkedin-svgrepo-com.svg",
    iconSize: "w-4 h-4"
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/sunulink_consulting?igsh=MTh6dndrcGlja2lrNQ%3D%3D&utm_source=qr",
    icon: "/instagram-svgrepo-com.svg",
    iconSize: "w-5 h-5"
  }
];

export const packsIA: Pack[] = [
  {
    slug: "link-ia-start",
    name: "LINK IA START",
    duration: "Engagement recommandé : 3 mois",
    price: "500 000 FCFA",
    period: "/ mois",
    tagline: "Structurer son entreprise et automatiser l’essentiel.",
    description: "Solution pour PME et startups souhaitant intégrer progressivement l’intelligence artificielle.",
    icon: "link-ia-start",
    gradient: "from-blue-500 to-cyan-500",
    buttonColor: "bg-blue-500 hover:bg-blue-600",
    recommended: false,
    badge: "IA Initial",
    features: [
      "Audit IA",
      "CRM simple",
      "Automatisation des tâches",
      "Assistant IA",
      "Formation équipe"
    ]
  },
  {
    slug: "link-ia-growth",
    name: "LINK IA GROWTH",
    duration: "Engagement recommandé : 6 mois",
    price: "900 000 FCFA",
    period: "/ mois",
    tagline: "Automatiser ses processus pour accélérer.",
    description: "Solution destinée aux entreprises en croissance souhaitant automatiser plusieurs fonctions clés.",
    icon: "link-ia-growth",
    gradient: "from-orange-500 to-yellow-500",
    buttonColor: "bg-orange-500 hover:bg-orange-600",
    recommended: true,
    badge: "Recommandé",
    features: [
      "CRM avancé",
      "Marketing automation",
      "Chatbot intelligent",
      "Analyse de données",
      "Processus automatisés"
    ]
  },
  {
    slug: "link-ia-transformation",
    name: "LINK IA TRANSFORMATION",
    duration: "Grandes entreprises",
    price: "Sur devis",
    period: "",
    tagline: "Transformer votre entreprise grâce à l’IA.",
    description: "Solution stratégique destinée aux entreprises et institutions souhaitant intégrer l’intelligence artificielle dans leur fonctionnement global.",
    icon: "link-ia-transformation",
    gradient: "from-purple-600 to-pink-600",
    buttonColor: "bg-purple-600 hover:bg-purple-700",
    recommended: false,
    badge: "Corporate",
    features: [
      "Audit IA 360°",
      "Stratégie IA",
      "Transformation processus",
      "Data & KPI",
      "Accompagnement direction"
    ]
  }
];
