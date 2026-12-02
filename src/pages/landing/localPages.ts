/**
 * Pages d'atterrissage SEO locales (vague 1).
 * Contenu fondé uniquement sur les informations déjà publiées sur le site
 * (services, FAQ, délais). Aucun chiffre, client ou témoignage inventé.
 */

export type LocalPage = {
  slug: string;
  badge: string;
  h1: string;
  h1Accent: string;
  intro: string;
  heroImage: string;
  problemTitle: string;
  problem: string[];
  promise: string[];
  offerTitle: string;
  offer: { title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  proof: { title: string; text: string; link: string; cta: string };
  faq: { q: string; a: string }[];
  ctaTitle: string;
};

export const localPages: LocalPage[] = [
  {
    slug: "/creation-logo-dakar",
    badge: "Branding · Dakar",
    h1: "Création de logo et d'identité visuelle à",
    h1Accent: "Dakar",
    intro:
      "Un logo n'est pas un dessin : c'est la première preuve de sérieux que voient vos clients. SunuLink Consulting conçoit à Dakar des logos et des identités visuelles pensés pour durer, cohérents sur tous vos supports.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_03_Marque-Creation.jpg",
    problemTitle: "Une image floue coûte des clients.",
    problem: [
      "Beaucoup d'entreprises démarrent avec un logo fait dans l'urgence, qui ne fonctionne ni en petit, ni en noir et blanc, ni sur une enseigne. Résultat : des supports qui ne se ressemblent pas et une marque qu'on ne reconnaît pas.",
      "Nous partons de votre positionnement, de vos clients et de votre marché pour créer une identité qui vous distingue et inspire confiance.",
    ],
    promise: [
      "Un logo pensé à partir de votre stratégie",
      "Une charte graphique claire pour tous vos supports",
      "Des déclinaisons prêtes à l'emploi : papeterie, réseaux, enseigne",
      "Des fichiers sources livrés pour l'impression et le web",
    ],
    offerTitle: "Ce que nous créons pour vous",
    offer: [
      { title: "Création de logo", text: "Recherche, pistes créatives, ajustements et version finale." },
      { title: "Identité visuelle complète", text: "Couleurs, typographies, éléments graphiques et règles d'usage." },
      { title: "Rebranding", text: "Moderniser une marque existante sans perdre ce qui fait sa valeur." },
      { title: "Déclinaisons", text: "Cartes de visite, papeterie, packaging, supports de salon et réseaux sociaux." },
    ],
    stepsTitle: "Comment se déroule votre projet",
    steps: [
      { title: "Diagnostic", text: "Votre activité, vos clients, vos concurrents et vos ambitions." },
      { title: "Pistes créatives", text: "Plusieurs directions présentées et argumentées." },
      { title: "Ajustements", text: "La piste retenue est affinée avec vous." },
      { title: "Livraison", text: "Logo, charte et fichiers sources prêts à l'emploi." },
    ],
    proof: {
      title: "Voyez nos identités visuelles.",
      text: "Logos, chartes et univers de marque réalisés pour des entreprises au Sénégal.",
      link: "/realisations/logo-identite",
      cta: "Voir les réalisations",
    },
    faq: [
      {
        q: "Combien de temps faut-il pour créer un logo ?",
        a: "Comptez en général 7 à 15 jours ouvrés, selon la complexité du projet et le rythme des validations.",
      },
      {
        q: "Quelle est la différence entre un logo et une identité visuelle ?",
        a: "Le logo est le signe de votre marque. L'identité visuelle réunit le logo, les couleurs, les typographies et les règles qui rendent tous vos supports cohérents.",
      },
      {
        q: "Recevrai-je les fichiers sources ?",
        a: "Oui. Nous livrons les fichiers adaptés à l'impression et au web, ainsi qu'une charte pour bien utiliser votre identité.",
      },
      {
        q: "Travaillez-vous avec des clients hors de Dakar ?",
        a: "Oui. Nous travaillons depuis Dakar avec des clients partout au Sénégal et à l'international, en présentiel ou à distance.",
      },
    ],
    ctaTitle: "Prêt à donner une vraie image à votre marque ?",
  },
  {
    slug: "/creation-site-web-dakar",
    badge: "Web · Dakar",
    h1: "Création de site web à",
    h1Accent: "Dakar",
    intro:
      "Votre site est souvent le premier contact avec un client. SunuLink Consulting crée à Dakar des sites vitrines rapides, clairs et pensés pour être trouvés sur Google et transformer les visiteurs en demandes de devis.",
    heroImage: "/img/service-digital-reseaux-seo.jpg",
    problemTitle: "Un site que personne ne trouve ne rapporte rien.",
    problem: [
      "Un site lent, peu lisible sur téléphone ou absent de Google donne une impression d'entreprise inactive. Et sans appel à l'action clair, même les visiteurs intéressés repartent sans vous contacter.",
      "Nous concevons votre site comme un outil commercial : un message clair, une navigation simple, un référencement soigné et des points de contact visibles.",
    ],
    promise: [
      "Un site adapté au téléphone, à la tablette et à l'ordinateur",
      "Des bases de référencement naturel dès la mise en ligne",
      "Des formulaires et boutons de contact bien placés",
      "Un design cohérent avec votre identité visuelle",
    ],
    offerTitle: "Ce que nous réalisons",
    offer: [
      { title: "Site vitrine", text: "Présenter votre entreprise, vos services et vos réalisations." },
      { title: "Refonte de site", text: "Moderniser un site existant et améliorer ses performances." },
      { title: "Référencement (SEO)", text: "Structure, contenus et balises pour être trouvé sur Google." },
      { title: "Accompagnement", text: "Mise en ligne, prise en main et évolutions." },
    ],
    stepsTitle: "Les étapes de votre site",
    steps: [
      { title: "Cadrage", text: "Objectifs, cibles, pages et contenus nécessaires." },
      { title: "Maquette", text: "Le design des pages clés, validé avec vous." },
      { title: "Développement", text: "Intégration, adaptation mobile et référencement de base." },
      { title: "Mise en ligne", text: "Tests, publication et prise en main." },
    ],
    proof: {
      title: "Découvrez nos projets web.",
      text: "Sites et projets digitaux réalisés par nos équipes.",
      link: "/realisations/web-digital",
      cta: "Voir les réalisations",
    },
    faq: [
      {
        q: "Combien de temps faut-il pour créer un site vitrine ?",
        a: "En général 2 à 4 semaines, selon le nombre de pages et la disponibilité des contenus.",
      },
      {
        q: "Mon site sera-t-il visible sur Google ?",
        a: "Nous intégrons les bases du référencement naturel dès la création. Une bonne position demande ensuite du contenu et du temps : nous pouvons vous accompagner dans la durée.",
      },
      {
        q: "Le site sera-t-il adapté aux téléphones ?",
        a: "Oui. Chaque page est conçue pour s'afficher correctement sur téléphone, tablette et ordinateur.",
      },
      {
        q: "Combien coûte un site web ?",
        a: "Le prix dépend du nombre de pages, des fonctionnalités et des contenus à produire. Nous vous remettons un devis précis après un premier échange.",
      },
    ],
    ctaTitle: "Vous avez un projet de site web ?",
  },
  {
    slug: "/community-management-dakar",
    badge: "Réseaux sociaux · Dakar",
    h1: "Community management et réseaux sociaux à",
    h1Accent: "Dakar",
    intro:
      "Publier ne suffit pas : il faut publier juste, régulièrement, et pour des objectifs clairs. SunuLink Consulting gère les réseaux sociaux des entreprises à Dakar avec une stratégie, des contenus de qualité et un suivi des résultats.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_04_Innovation-Action.jpg",
    problemTitle: "Être présent ne veut pas dire être visible.",
    problem: [
      "Des pages qui publient au hasard, des visuels irréguliers, des messages sans réponse : vos réseaux peuvent nuire à votre image au lieu de la servir.",
      "Nous construisons une ligne éditoriale, produisons des contenus cohérents avec votre marque et animons votre communauté, en mesurant ce qui fonctionne.",
    ],
    promise: [
      "Une ligne éditoriale adaptée à vos objectifs",
      "Des visuels et vidéos aux couleurs de votre marque",
      "Un calendrier de publication tenu",
      "Un rapport régulier sur les résultats",
    ],
    offerTitle: "Ce que nous gérons pour vous",
    offer: [
      { title: "Stratégie social media", text: "Plateformes, cibles, messages et calendrier." },
      { title: "Création de contenus", text: "Visuels, carrousels, vidéos courtes et textes." },
      { title: "Animation", text: "Publication, réponses et modération de votre communauté." },
      { title: "Publicité", text: "Campagnes sponsorisées sur Facebook, Instagram et LinkedIn." },
    ],
    stepsTitle: "Notre méthode",
    steps: [
      { title: "Audit", text: "Analyse de vos comptes et de vos concurrents." },
      { title: "Stratégie", text: "Ligne éditoriale et plan de publication." },
      { title: "Production", text: "Création et publication des contenus." },
      { title: "Mesure", text: "Suivi des résultats et ajustements." },
    ],
    proof: {
      title: "Des packs prêts à démarrer.",
      text: "Boost My Pub propose des packs de communication digitale : Teranga, Xeewal et Buur.",
      link: "/boost-my-pub",
      cta: "Découvrir les packs",
    },
    faq: [
      {
        q: "Sur quels réseaux intervenez-vous ?",
        a: "Principalement Facebook, Instagram et LinkedIn, selon votre cible et vos objectifs.",
      },
      {
        q: "Créez-vous les visuels et les vidéos ?",
        a: "Oui. Nos équipes créatives produisent les visuels, carrousels et vidéos aux couleurs de votre marque.",
      },
      {
        q: "Faites-vous aussi de la publicité en ligne ?",
        a: "Oui, sur Facebook, Instagram, Google et LinkedIn, avec un suivi des résultats.",
      },
      {
        q: "Existe-t-il des offres pour les petites entreprises ?",
        a: "Oui. Les packs Boost My Pub (Teranga, Xeewal, Buur) sont pensés pour démarrer avec un budget maîtrisé.",
      },
    ],
    ctaTitle: "Envie de réseaux sociaux qui travaillent pour vous ?",
  },
  {
    slug: "/marketing-digital-senegal",
    badge: "Marketing digital · Sénégal",
    h1: "Agence de marketing digital au",
    h1Accent: "Sénégal",
    intro:
      "SunuLink Consulting aide les entreprises au Sénégal à être visibles en ligne et à transformer cette visibilité en clients : stratégie digitale, référencement, publicité en ligne et réseaux sociaux.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_02_Marketing-Visibilite.jpg",
    problemTitle: "Dépenser en publicité sans stratégie, c'est perdre de l'argent.",
    problem: [
      "Booster une publication au hasard ou multiplier les canaux sans plan donne peu de résultats. Ce qui compte : savoir qui vous visez, avec quel message, et comment vous mesurez le retour.",
      "Nous construisons un plan digital adapté à votre marché et à votre budget, puis nous le pilotons avec des indicateurs clairs.",
    ],
    promise: [
      "Une stratégie digitale alignée sur vos objectifs commerciaux",
      "Des campagnes ciblées sur les bons canaux",
      "Un référencement naturel qui s'améliore dans le temps",
      "Des rapports clairs, avec des indicateurs utiles",
    ],
    offerTitle: "Nos expertises digitales",
    offer: [
      { title: "Stratégie digitale", text: "Objectifs, cibles, canaux et plan d'action." },
      { title: "Publicité en ligne", text: "Campagnes Facebook, Instagram, Google et LinkedIn." },
      { title: "Référencement (SEO)", text: "Être trouvé sur Google par vos futurs clients." },
      { title: "IA et automatisation", text: "Automatiser une partie de votre marketing avec Link IA Business." },
    ],
    stepsTitle: "Notre approche",
    steps: [
      { title: "Audit", text: "Votre présence en ligne et celle de vos concurrents." },
      { title: "Plan", text: "Canaux, messages, budget et indicateurs." },
      { title: "Exécution", text: "Lancement des actions et des campagnes." },
      { title: "Optimisation", text: "Mesure et ajustements réguliers." },
    ],
    proof: {
      title: "Allez plus loin avec l'IA.",
      text: "Link IA Business automatise votre marketing, vos ventes et vos tâches administratives.",
      link: "/ialinkbusiness",
      cta: "Découvrir Link IA Business",
    },
    faq: [
      {
        q: "Sur quelles plateformes faites-vous de la publicité ?",
        a: "Facebook, Instagram, Google et LinkedIn, selon votre cible.",
      },
      {
        q: "Quel budget prévoir pour le marketing digital ?",
        a: "Il dépend de vos objectifs et de votre marché. Nous proposons des packs pour démarrer et des devis sur mesure.",
      },
      {
        q: "Travaillez-vous en dehors de Dakar ?",
        a: "Oui, partout au Sénégal et à l'international, à distance comme en présentiel.",
      },
      {
        q: "Proposez-vous des formations ?",
        a: "Oui, nous proposons des formations pour rendre vos équipes autonomes sur le digital et l'IA.",
      },
    ],
    ctaTitle: "Prêt à développer votre visibilité en ligne ?",
  },
];

/** Liens croisés entre pages locales (maillage interne). */
export const localLinks = [
  { to: "/agence-communication-dakar", label: "Agence de communication à Dakar" },
  { to: "/creation-logo-dakar", label: "Création de logo à Dakar" },
  { to: "/creation-site-web-dakar", label: "Création de site web à Dakar" },
  { to: "/community-management-dakar", label: "Community management à Dakar" },
  { to: "/marketing-digital-senegal", label: "Marketing digital au Sénégal" },
];
