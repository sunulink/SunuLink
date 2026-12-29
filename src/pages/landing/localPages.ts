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
  /** Offre d'appel affichée sous les boutons. */
  heroNote?: string;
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
    h1: "Agence de création de site web à",
    h1Accent: "Dakar",
    intro:
      "Votre site est souvent le premier contact avec un client. SunuLink Consulting crée à Dakar des sites vitrines rapides, clairs et pensés pour être trouvés sur Google et transformer les visiteurs en demandes de devis.",
    heroNote: "Diagnostic offert de 30 min",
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
    h1: "Agence de marketing digital à Dakar et au",
    h1Accent: "Sénégal",
    intro:
      "SunuLink Consulting aide les entreprises au Sénégal à être visibles en ligne et à transformer cette visibilité en clients : stratégie digitale, référencement, publicité en ligne et réseaux sociaux.",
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
  {
    slug: "/agence-marketing-dakar",
    badge: "Marketing · Dakar",
    h1: "Agence de marketing à",
    h1Accent: "Dakar",
    intro:
      "Avant de communiquer, il faut savoir à qui l'on vend, quoi, et pourquoi le client vous choisirait. SunuLink Consulting aide les entreprises de Dakar à clarifier leur offre, à cibler les bons clients et à structurer leurs ventes.",
    heroNote: "Diagnostic offert de 30 min",
    problemTitle: "Un bon produit ne se vend pas tout seul.",
    problem: [
      "Prix difficile à défendre, offre qui ressemble à celle du voisin, clients qui viennent surtout par le bouche-à-oreille : le problème n'est pas toujours la publicité. Il se trouve souvent plus haut, dans le positionnement.",
      "Nous commençons par là. Une fois la cible et la promesse claires, chaque campagne a une raison d'être et un résultat à atteindre.",
    ],
    promise: [
      "Une cible définie avec précision",
      "Une offre expliquée en une phrase",
      "Un plan d'action classé par priorité",
      "Des indicateurs choisis avant de dépenser",
    ],
    offerTitle: "Ce que nous prenons en charge",
    offer: [
      { title: "Étude et positionnement", text: "Votre marché, vos concurrents et la place à prendre." },
      { title: "Construction de l'offre", text: "Promesse, contenu et arguments de vente." },
      { title: "Plan marketing", text: "Canaux, calendrier, budget et indicateurs." },
      { title: "Développement commercial", text: "Prospection, suivi des contacts et fidélisation." },
    ],
    stepsTitle: "Du diagnostic aux premières ventes",
    steps: [
      { title: "Diagnostic", text: "Ce qui marche, ce qui bloque et ce qui manque." },
      { title: "Choix", text: "La cible, le message et les actions prioritaires." },
      { title: "Lancement", text: "Mise en œuvre des campagnes et des outils de vente." },
      { title: "Bilan", text: "Lecture des résultats et décisions pour la suite." },
    ],
    proof: {
      title: "Des projets menés au Sénégal.",
      text: "Marques, campagnes, packagings et supports de vente : découvrez le travail de nos équipes.",
      link: "/realisations",
      cta: "Voir les réalisations",
    },
    faq: [
      {
        q: "Que fait une agence de marketing ?",
        a: "Elle vous aide à choisir vos clients, à construire une offre qui leur correspond et à organiser les actions qui amènent les ventes. La publicité n'est qu'une partie de ce travail.",
      },
      {
        q: "Mon entreprise est petite : est-ce utile ?",
        a: "Oui. Avec un budget limité, choisir la bonne cible et les bons canaux compte encore plus. Nous accompagnons start-ups, PME, entreprises et institutions.",
      },
      {
        q: "Combien coûte une agence de marketing à Dakar ?",
        a: "Le tarif dépend de vos objectifs et de l'ampleur du travail. Vous recevez un devis après un premier échange.",
      },
      {
        q: "Pouvez-vous aussi réaliser les supports ?",
        a: "Oui. Identité visuelle, site web, contenus, vidéos et événements peuvent être pris en charge par nos équipes.",
      },
    ],
    ctaTitle: "On regarde ensemble ce qui freine vos ventes ?",
  },
  {
    slug: "/agence-marketing-communication-dakar",
    badge: "Marketing et communication · Dakar",
    h1: "Agence de marketing et communication à",
    h1Accent: "Dakar",
    intro:
      "Le marketing décide quoi vendre et à qui. La communication le fait savoir. SunuLink Consulting réunit les deux à Dakar, pour que votre stratégie et votre image avancent dans le même sens.",
    heroNote: "Diagnostic offert de 30 min",
    problemTitle: "Quand l'un promet ce que l'autre n'a pas prévu.",
    problem: [
      "Un prestataire pour la stratégie, un autre pour les visuels, un troisième pour les réseaux : chacun fait sa partie, et personne ne porte le résultat. Le client, lui, reçoit trois messages différents.",
      "Nous travaillons à partir d'un seul plan. Le même message se retrouve sur votre site, vos affiches, vos réseaux et dans la bouche de vos commerciaux.",
    ],
    promise: [
      "Un seul interlocuteur pour les deux métiers",
      "Un message identique sur tous les supports",
      "Un calendrier commun aux ventes et aux campagnes",
      "Un bilan qui relie les actions aux résultats",
    ],
    offerTitle: "Quand faire appel à nous",
    offer: [
      { title: "Lancer un produit", text: "Offre, nom, visuels et campagne de lancement." },
      { title: "Relancer une marque", text: "Nouveau positionnement et nouvelle image." },
      { title: "Réussir un événement", text: "Organisation, invitations, contenus et relais." },
      { title: "Tenir l'année", text: "Un plan annuel et une équipe pour le réaliser." },
    ],
    stepsTitle: "Une campagne, étape par étape",
    steps: [
      { title: "Brief", text: "Votre objectif, votre cible, votre délai et votre budget." },
      { title: "Concept", text: "L'idée et le message qui guideront tous les supports." },
      { title: "Production", text: "Visuels, vidéos, pages web et supports imprimés." },
      { title: "Diffusion et bilan", text: "Mise en ligne, suivi et enseignements." },
    ],
    proof: {
      title: "Voyez nos campagnes et nos supports.",
      text: "Affiches, supports imprimés et campagnes réalisés pour nos clients.",
      link: "/realisations/print-affiches",
      cta: "Voir les réalisations",
    },
    faq: [
      {
        q: "Quelle est la différence entre marketing et communication ?",
        a: "Le marketing étudie le marché et construit l'offre : cible, prix, distribution. La communication transmet le message : image, contenus, campagnes. L'un sans l'autre perd en efficacité.",
      },
      {
        q: "Peut-on vous confier seulement une partie ?",
        a: "Oui. Vous pouvez commencer par une campagne, une identité visuelle ou un plan, puis élargir si le travail vous convient.",
      },
      {
        q: "Travaillez-vous avec une équipe interne déjà en place ?",
        a: "Oui. Nous pouvons compléter votre équipe, l'aider sur la stratégie ou prendre en charge la production.",
      },
      {
        q: "Intervenez-vous en dehors de Dakar ?",
        a: "Oui, partout au Sénégal et à l'international, en présentiel ou à distance.",
      },
    ],
    ctaTitle: "Un lancement ou une campagne en préparation ?",
  },
  {
    slug: "/agence-digitale-dakar",
    badge: "Digital · Dakar",
    h1: "Agence digitale à",
    h1Accent: "Dakar",
    intro:
      "Site web, réseaux sociaux, Google, automatisation : SunuLink Consulting est une agence de communication digitale basée à Dakar. Nous relions vos outils en ligne pour qu'un visiteur puisse devenir un contact, puis un client.",
    heroNote: "Diagnostic offert de 30 min",
    problemTitle: "Votre communication digitale tient-elle ensemble ?",
    problem: [
      "Une page Facebook active, un site oublié, des messages WhatsApp sans suivi : beaucoup d'entreprises ont les outils, mais pas le chemin qui les relie. Le client s'intéresse, puis se perd.",
      "Nous dessinons ce parcours avec vous, du premier contact à la demande de devis, puis nous construisons ou corrigeons chaque étape.",
    ],
    promise: [
      "Un parcours client simple, du réseau social au devis",
      "Un site qui s'affiche bien sur téléphone",
      "Des demandes qui ne se perdent plus",
      "Des chiffres lisibles pour décider",
    ],
    offerTitle: "Nos métiers du digital",
    offer: [
      { title: "Sites web", text: "Création et refonte de sites vitrines." },
      { title: "Réseaux sociaux", text: "Stratégie, contenus et animation de vos pages." },
      { title: "Google et publicité", text: "Référencement naturel et campagnes en ligne." },
      { title: "IA et automatisation", text: "Réponses, relances et tâches répétitives allégées." },
    ],
    stepsTitle: "Par où commencer",
    steps: [
      { title: "État des lieux", text: "Site, réseaux, fiche Google et suivi des contacts." },
      { title: "Parcours", text: "Le chemin que doit suivre votre futur client." },
      { title: "Mise en place", text: "Création, corrections et connexion des outils." },
      { title: "Suivi", text: "Mesure des contacts reçus et améliorations." },
    ],
    proof: {
      title: "Découvrez nos projets digitaux.",
      text: "Sites et projets web réalisés par nos équipes.",
      link: "/realisations/web-digital",
      cta: "Voir les réalisations",
    },
    faq: [
      {
        q: "Que fait une agence digitale ?",
        a: "Elle crée et relie les outils en ligne d'une entreprise : site, réseaux sociaux, référencement, publicité et automatisation. Le but est d'obtenir des contacts, pas seulement des vues.",
      },
      {
        q: "Faut-il un site web si j'ai déjà une page Facebook ?",
        a: "Les deux se complètent. La page fait connaître votre activité ; le site vous appartient, apparaît sur Google et rassure les clients professionnels.",
      },
      {
        q: "L'IA est-elle accessible à une PME ?",
        a: "Oui. On peut commencer par une tâche précise, comme répondre aux questions fréquentes ou relancer des devis. C'est l'objet de Link IA Business.",
      },
      {
        q: "Formez-vous les équipes ?",
        a: "Oui, nous proposons des formations pour rendre vos équipes autonomes sur le digital et l'IA.",
      },
    ],
    ctaTitle: "Faisons le point sur votre présence en ligne.",
  },
];

/** Liens croisés entre pages locales (maillage interne). */
export const localLinks = [
  { to: "/agence-communication-dakar", label: "Agence de communication à Dakar" },
  { to: "/agence-marketing-dakar", label: "Agence de marketing à Dakar" },
  { to: "/agence-marketing-communication-dakar", label: "Marketing et communication à Dakar" },
  { to: "/agence-digitale-dakar", label: "Agence digitale à Dakar" },
  { to: "/creation-logo-dakar", label: "Création de logo à Dakar" },
  { to: "/creation-site-web-dakar", label: "Création de site web à Dakar" },
  { to: "/community-management-dakar", label: "Community management à Dakar" },
  { to: "/marketing-digital-senegal", label: "Marketing digital au Sénégal" },
];
