import type { LocalPage } from "./localPages";

/**
 * Pages d'expertise SEO (vague 2) : Afrique et international, en français et en anglais.
 * Elles regroupent les 50 mots-clés du brief SEO par thème : une vraie page utile
 * par groupe de recherches proches, pas une page par mot-clé.
 * Aucun chiffre, client ou témoignage inventé : preuves = projets publiés sur le site.
 */

export type ExpertisePage = LocalPage & { lang?: "fr" | "en" };

export const expertisePages: ExpertisePage[] = [
  // ───────────── FRANÇAIS ─────────────
  {
    slug: "/agence-communication-afrique",
    lang: "fr",
    badge: "Communication 360° · Afrique",
    h1: "Agence de communication 360° en Afrique et à",
    h1Accent: "l'international",
    intro:
      "SunuLink Consulting est une agence de communication 360° basée à Dakar. Nous accompagnons les entreprises et les institutions qui veulent une image solide au Sénégal, en Afrique francophone et auprès de partenaires internationaux.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_01_Strategie-Communication.jpg",
    problemTitle: "Une communication éclatée ne porte pas loin.",
    problem: [
      "Un prestataire pour le logo, un autre pour les réseaux, un troisième pour l'événement : les messages se contredisent et la marque perd en crédibilité, surtout face à des partenaires étrangers qui jugent sur la cohérence.",
      "Notre approche 360° réunit stratégie, création, digital, production et événementiel autour d'un seul fil conducteur : vos objectifs.",
    ],
    promise: [
      "Une stratégie de communication alignée sur vos objectifs commerciaux",
      "Un seul interlocuteur pour tous vos canaux",
      "Des messages adaptés à chaque marché, du Sénégal à l'international",
      "Un suivi des actions avec des indicateurs clairs",
    ],
    offerTitle: "Une communication intégrée, de la stratégie à l'action",
    offer: [
      { title: "Stratégie de communication", text: "Diagnostic, positionnement, messages clés et plan d'action par marché." },
      { title: "Communication corporate", text: "Image institutionnelle, supports de présentation, relations avec vos parties prenantes." },
      { title: "Digital et réseaux sociaux", text: "Site web, référencement, contenus et campagnes en ligne." },
      { title: "Production et événementiel", text: "Vidéos, motion design, salons, lancements et activations de marque." },
    ],
    stepsTitle: "Notre méthode",
    steps: [
      { title: "Diagnostic", text: "Votre marque, vos publics, vos marchés et vos concurrents." },
      { title: "Stratégie", text: "Un plan de communication priorisé, avec budget et indicateurs." },
      { title: "Création et diffusion", text: "Les supports et campagnes produits par nos équipes." },
      { title: "Mesure", text: "Des résultats suivis et des actions ajustées." },
    ],
    proof: {
      title: "Des marques construites de bout en bout.",
      text: "Identité, supports, site web et déclinaisons terrain : découvrez nos projets complets.",
      link: "/realisations/branding-complet",
      cta: "Voir les réalisations",
    },
    faq: [
      {
        q: "Qu'est-ce qu'une agence de communication 360° ?",
        a: "C'est une agence qui pilote l'ensemble de votre communication : stratégie, image de marque, digital, contenus, production et événementiel, avec une vision d'ensemble cohérente.",
      },
      {
        q: "Travaillez-vous avec des entreprises hors du Sénégal ?",
        a: "Oui. Nous pouvons accompagner des entreprises d'autres pays d'Afrique ou d'ailleurs à distance, avec des échanges en visioconférence et des outils de travail partagés.",
      },
      {
        q: "Pouvez-vous intervenir sur une seule partie de notre communication ?",
        a: "Oui. Vous pouvez nous confier un projet précis, comme une identité visuelle ou une campagne, puis élargir la collaboration si vous le souhaitez.",
      },
    ],
    ctaTitle: "Donnons de la portée à votre communication.",
  },
  {
    slug: "/cabinet-conseil-strategique-afrique",
    lang: "fr",
    badge: "Conseil stratégique · Afrique",
    h1: "Cabinet de conseil stratégique pour les entreprises en",
    h1Accent: "Afrique",
    intro:
      "SunuLink Consulting accompagne les dirigeants qui veulent structurer leur entreprise, clarifier leur stratégie et développer leurs ventes. Un cabinet de conseil basé à Dakar, tourné vers l'Afrique et l'international.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_04_Innovation-Action.jpg",
    problemTitle: "Grandir sans cap, c'est s'épuiser.",
    problem: [
      "Beaucoup d'entreprises ont un bon produit mais avancent sans stratégie écrite : des offres floues, une prospection au coup par coup et un dirigeant qui porte tout seul.",
      "Nous vous aidons à poser un cap clair, à organiser votre développement commercial et à transformer vos ambitions en plan d'action mesurable.",
    ],
    promise: [
      "Un diagnostic honnête de votre situation",
      "Une stratégie d'entreprise claire et priorisée",
      "Un plan de développement commercial concret",
      "Un accompagnement dans la mise en œuvre",
    ],
    offerTitle: "Nos domaines de conseil",
    offer: [
      { title: "Stratégie d'entreprise", text: "Vision, positionnement, offres et priorités à 12 ou 24 mois." },
      { title: "Développement commercial", text: "Cibles, prospection, argumentaire, suivi des opportunités et partenariats." },
      { title: "Structuration", text: "Organisation, processus, rôles et tableaux de bord." },
      { title: "Accompagnement stratégique", text: "Un regard extérieur régulier aux côtés de la direction." },
    ],
    stepsTitle: "Comment nous travaillons",
    steps: [
      { title: "Écoute", text: "Entretiens avec la direction et analyse de votre activité." },
      { title: "Diagnostic", text: "Forces, faiblesses, opportunités et risques." },
      { title: "Plan d'action", text: "Des priorités, des responsables, des échéances et des indicateurs." },
      { title: "Suivi", text: "Des points réguliers pour ajuster et avancer." },
    ],
    proof: {
      title: "Conseil et exécution, sous le même toit.",
      text: "Notre force : la stratégie que nous recommandons, nos équipes savent aussi la mettre en œuvre.",
      link: "/services",
      cta: "Découvrir nos services",
    },
    faq: [
      {
        q: "À qui s'adresse votre accompagnement stratégique ?",
        a: "Aux PME, startups, entreprises en croissance et institutions qui veulent structurer leur développement et mieux vendre.",
      },
      {
        q: "En quoi un cabinet de conseil est-il différent d'une agence ?",
        a: "Le conseil définit la direction : stratégie, priorités et organisation. L'agence produit les actions. SunuLink réunit les deux pour éviter les plans qui restent sur le papier.",
      },
      {
        q: "Intervenez-vous en dehors du Sénégal ?",
        a: "Oui, nos missions peuvent se dérouler à distance, avec des déplacements à prévoir selon le projet.",
      },
    ],
    ctaTitle: "Prêt à donner un cap clair à votre entreprise ?",
  },
  {
    slug: "/intelligence-artificielle-entreprises",
    lang: "fr",
    badge: "IA & automatisation · Link IA Business",
    h1: "Solutions d'intelligence artificielle pour les",
    h1Accent: "entreprises",
    intro:
      "Avec Link IA Business, SunuLink Consulting aide les entreprises à intégrer l'intelligence artificielle et l'automatisation dans leur quotidien : moins de tâches répétitives, plus de temps pour vos clients.",
    heroImage: "/img/hero-link-ia-business-officiel.PNG",
    problemTitle: "L'IA n'est utile que si elle sert votre activité.",
    problem: [
      "Beaucoup d'entreprises testent des outils d'IA sans résultat concret, faute de méthode : pas de processus clair, pas de formation, pas de mesure.",
      "Nous partons de vos processus réels pour choisir les automatisations qui font gagner du temps ou de l'argent, puis nous formons vos équipes.",
    ],
    promise: [
      "Un audit de vos processus et des opportunités d'automatisation",
      "Des outils adaptés à votre taille et à votre budget",
      "Une attention à la sécurité et à la confidentialité des données",
      "Des équipes formées et autonomes",
    ],
    offerTitle: "Ce que l'IA peut faire pour vous",
    offer: [
      { title: "Audit IA", text: "Cartographie de vos tâches et priorités d'automatisation." },
      { title: "Automatisation des processus", text: "Relances, reporting, gestion documentaire, qualification des demandes." },
      { title: "Assistants et chatbots", text: "Réponses aux clients et aide à vos équipes, au quotidien." },
      { title: "Transformation digitale", text: "CRM, données, tableaux de bord et accompagnement de la direction." },
    ],
    stepsTitle: "Notre démarche",
    steps: [
      { title: "Audit", text: "Vos processus, vos outils et vos contraintes." },
      { title: "Priorisation", text: "Les automatisations au meilleur rapport gain/effort." },
      { title: "Mise en place", text: "Configuration, tests et ajustements." },
      { title: "Formation et suivi", text: "Vos équipes prennent la main, nous mesurons les gains." },
    ],
    proof: {
      title: "Découvrez les packs Link IA Business.",
      text: "Start, Growth ou Transformation : des formules adaptées à chaque étape de votre entreprise.",
      link: "/ialinkbusiness",
      cta: "Voir Link IA Business",
    },
    faq: [
      {
        q: "Faut-il être une grande entreprise pour utiliser l'IA ?",
        a: "Non. Nos packs Link IA Start sont conçus pour les PME et startups qui veulent commencer par l'essentiel.",
      },
      {
        q: "Que devient la confidentialité de nos données ?",
        a: "Chaque solution est évaluée sur sa sécurité et sa confidentialité avant d'être recommandée. Nous privilégions des outils adaptés à vos contraintes.",
      },
      {
        q: "Proposez-vous des formations ?",
        a: "Oui, la formation de vos équipes fait partie de nos accompagnements pour que vous restiez autonomes.",
      },
    ],
    ctaTitle: "Prêt à faire travailler l'IA pour vous ?",
  },
  {
    slug: "/referencement-seo-international",
    lang: "fr",
    badge: "SEO · Sénégal, Afrique, international",
    h1: "Référencement naturel au Sénégal, en Afrique et à",
    h1Accent: "l'international",
    intro:
      "Être trouvé sur Google par les bons clients, dans la bonne langue et dans le bon pays. SunuLink Consulting optimise votre site et vos contenus pour le référencement local et international.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_02_Marketing-Visibilite.jpg",
    problemTitle: "Un beau site invisible ne vend rien.",
    problem: [
      "Titres identiques, pages mal structurées, contenu en une seule langue : beaucoup de sites africains passent à côté des recherches de leurs futurs clients.",
      "Nous travaillons la technique, le contenu et la notoriété de votre site pour qu'il apparaisse sur les recherches qui comptent pour votre activité.",
    ],
    promise: [
      "Un audit SEO clair, avec des priorités",
      "Des pages optimisées pour les recherches de vos clients",
      "Une stratégie multilingue pour vos marchés cibles",
      "Un suivi dans Google Search Console",
    ],
    offerTitle: "Nos services de référencement",
    offer: [
      { title: "Audit SEO", text: "Technique, contenu, mots-clés et concurrence." },
      { title: "SEO local", text: "Fiche Google, pages locales et cohérence de vos coordonnées." },
      { title: "SEO international", text: "Versions linguistiques, balises hreflang et pages par marché." },
      { title: "Contenus optimisés", text: "Pages d'expertise et articles utiles qui répondent aux questions de vos clients." },
    ],
    stepsTitle: "Notre méthode SEO",
    steps: [
      { title: "Audit", text: "L'état de votre site et de votre visibilité." },
      { title: "Mots-clés", text: "Les recherches de vos clients, marché par marché." },
      { title: "Optimisation", text: "Technique, structure et contenus." },
      { title: "Suivi", text: "Positions, trafic et demandes de contact." },
    ],
    proof: {
      title: "Des sites pensés pour être trouvés.",
      text: "Découvrez nos réalisations web et digitales.",
      link: "/realisations/web-digital",
      cta: "Voir nos sites",
    },
    faq: [
      {
        q: "En combien de temps voit-on les résultats du référencement ?",
        a: "Les premiers effets apparaissent souvent après quelques semaines, mais il faut généralement plusieurs mois pour se positionner sur des recherches concurrentielles.",
      },
      {
        q: "Qu'est-ce que le référencement international ?",
        a: "C'est l'optimisation d'un site pour plusieurs pays ou langues, afin que Google montre la bonne version à chaque visiteur.",
      },
      {
        q: "Garantissez-vous la première place sur Google ?",
        a: "Non, et personne ne peut le garantir honnêtement. Nous nous engageons sur une méthode, des actions et un suivi transparent des résultats.",
      },
    ],
    ctaTitle: "Prêt à être trouvé par vos futurs clients ?",
  },

  // ───────────── ENGLISH ─────────────
  {
    slug: "/en/digital-marketing-agency-africa",
    lang: "en",
    badge: "Digital marketing · Africa",
    h1: "Digital marketing agency in",
    h1Accent: "Africa",
    intro:
      "SunuLink Consulting is an integrated marketing communications agency based in Dakar, Senegal. We help companies grow their visibility and generate leads in West Africa and beyond, through websites, SEO, social media and online advertising.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_02_Marketing-Visibilite.jpg",
    problemTitle: "Being online is not the same as being visible.",
    problem: [
      "Many companies post on social media and run a website without a clear plan, so the effort rarely turns into new clients.",
      "We build a digital strategy around your business goals, then deliver the website, content, campaigns and reporting to make it work.",
    ],
    promise: [
      "A digital strategy built around your business goals",
      "Websites that are fast, mobile-friendly and built for Google",
      "Social media management and online advertising",
      "Clear monthly reporting",
    ],
    offerTitle: "Our digital marketing services",
    offer: [
      { title: "Website design & development", text: "Fast, mobile-first websites designed to convert visitors into leads." },
      { title: "SEO", text: "Local and international search engine optimisation, in French and English." },
      { title: "Social media management", text: "Strategy, content creation, community management and paid campaigns." },
      { title: "Integrated campaigns", text: "One consistent message across digital, print, video and events." },
    ],
    stepsTitle: "How we work",
    steps: [
      { title: "Audit", text: "Your brand, audience, competitors and current results." },
      { title: "Strategy", text: "Channels, messages, budget and KPIs." },
      { title: "Execution", text: "Website, content and campaigns delivered by our team." },
      { title: "Reporting", text: "Results tracked and actions adjusted every month." },
    ],
    proof: {
      title: "See our digital work.",
      text: "Websites and digital projects delivered for companies in Senegal.",
      link: "/realisations/web-digital",
      cta: "View our projects",
    },
    faq: [
      {
        q: "Do you work with international clients?",
        a: "Yes. We can support companies outside Senegal remotely, using video calls and shared project tools.",
      },
      {
        q: "Do you work in English?",
        a: "Yes. We work in French and English, and can produce content in both languages.",
      },
      {
        q: "Can you manage only part of our digital marketing?",
        a: "Yes. You can start with one service, such as a website or social media management, and expand later.",
      },
    ],
    ctaTitle: "Ready to grow your business online?",
  },
  {
    slug: "/en/branding-agency-africa",
    lang: "en",
    badge: "Branding · Africa",
    h1: "Branding agency in",
    h1Accent: "Africa",
    intro:
      "SunuLink Consulting designs brand identities and brand strategies for companies in Senegal, West Africa and beyond. From logo design to complete corporate branding, we build brands that look credible and stay consistent.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_03_Marque-Creation.jpg",
    problemTitle: "Your brand is your first proof of trust.",
    problem: [
      "A rushed logo and inconsistent materials make a company look smaller than it is, especially to international partners.",
      "We start from your positioning and your market to create a brand identity that sets you apart and works on every touchpoint.",
    ],
    promise: [
      "A brand strategy based on your positioning",
      "A logo and visual identity designed to last",
      "Brand guidelines for every medium",
      "Print-ready and web-ready source files",
    ],
    offerTitle: "Our branding services",
    offer: [
      { title: "Brand strategy", text: "Positioning, brand platform, messaging and naming support." },
      { title: "Logo design", text: "Research, creative routes, refinements and final artwork." },
      { title: "Brand identity design", text: "Colours, typography, graphic elements and usage rules." },
      { title: "Corporate branding", text: "Stationery, signage, packaging, vehicles and digital assets." },
    ],
    stepsTitle: "Our branding process",
    steps: [
      { title: "Discovery", text: "Your business, clients, competitors and ambitions." },
      { title: "Creative routes", text: "Several directions, presented and explained." },
      { title: "Refinement", text: "The chosen route is developed with you." },
      { title: "Delivery", text: "Logo, guidelines and source files ready to use." },
    ],
    proof: {
      title: "Brands we have built.",
      text: "Logos, identities and complete brand roll-outs for companies in Senegal.",
      link: "/realisations/logo-identite",
      cta: "View our branding work",
    },
    faq: [
      {
        q: "How long does a branding project take?",
        a: "A logo usually takes 7 to 15 working days, depending on complexity and feedback. A complete identity takes longer.",
      },
      {
        q: "What is the difference between a logo and a brand identity?",
        a: "The logo is your brand's signature. The brand identity brings together the logo, colours, typography and rules that keep all your materials consistent.",
      },
      {
        q: "Can you rebrand an existing company?",
        a: "Yes. We modernise existing brands while keeping what gives them value.",
      },
    ],
    ctaTitle: "Ready to build a brand that inspires trust?",
  },
  {
    slug: "/en/strategic-consulting-africa",
    lang: "en",
    badge: "Strategic consulting · Africa",
    h1: "Strategic and business consulting in",
    h1Accent: "Africa",
    intro:
      "SunuLink Consulting is a strategic consulting firm based in Dakar. We help business leaders clarify their strategy, structure their organisation and grow their sales in Africa and internationally.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_04_Innovation-Action.jpg",
    problemTitle: "Growth needs a clear direction.",
    problem: [
      "Many companies have a strong product but grow without a written strategy: unclear offers, ad hoc prospecting and a CEO carrying everything alone.",
      "We help you set a clear course, organise business development and turn ambition into a measurable action plan.",
    ],
    promise: [
      "An honest diagnosis of your situation",
      "A clear, prioritised business strategy",
      "A practical business development plan",
      "Support during implementation",
    ],
    offerTitle: "Our consulting services",
    offer: [
      { title: "Business strategy", text: "Vision, positioning, offers and 12 to 24-month priorities." },
      { title: "Business development", text: "Target clients, prospecting, sales pitch and partnerships." },
      { title: "Corporate communication", text: "Institutional image and stakeholder communication." },
      { title: "Strategic advisory", text: "Regular outside perspective alongside your leadership team." },
    ],
    stepsTitle: "How we work",
    steps: [
      { title: "Listening", text: "Interviews with leadership and analysis of your business." },
      { title: "Diagnosis", text: "Strengths, weaknesses, opportunities and risks." },
      { title: "Action plan", text: "Priorities, owners, deadlines and KPIs." },
      { title: "Follow-up", text: "Regular reviews to adjust and move forward." },
    ],
    proof: {
      title: "Advice and execution under one roof.",
      text: "The strategy we recommend, our teams can also deliver.",
      link: "/services",
      cta: "Explore our services",
    },
    faq: [
      {
        q: "Who do you work with?",
        a: "SMEs, start-ups, growing companies and institutions that want to structure their growth and sell better.",
      },
      {
        q: "How is a consulting firm different from an agency?",
        a: "Consulting sets the direction: strategy, priorities and organisation. An agency delivers the actions. SunuLink combines both so plans do not stay on paper.",
      },
      {
        q: "Do you work outside Senegal?",
        a: "Yes. Engagements can be run remotely, with travel depending on the project.",
      },
    ],
    ctaTitle: "Ready to give your company a clear direction?",
  },
  {
    slug: "/en/ai-consulting-africa",
    lang: "en",
    badge: "AI & automation · Link IA Business",
    h1: "AI consulting and automation in",
    h1Accent: "Africa",
    intro:
      "Through Link IA Business, SunuLink Consulting helps companies adopt artificial intelligence and business process automation: fewer repetitive tasks, more time for your clients.",
    heroImage: "/img/hero-link-ia-business-officiel.PNG",
    problemTitle: "AI only matters if it serves your business.",
    problem: [
      "Many companies try AI tools without real results, because there is no clear process, no training and no measurement.",
      "We start from your actual workflows to choose the automations that save time or money, then train your teams.",
    ],
    promise: [
      "An audit of your processes and automation opportunities",
      "Tools suited to your size and budget",
      "Attention to data security and confidentiality",
      "Trained, autonomous teams",
    ],
    offerTitle: "Our AI business solutions",
    offer: [
      { title: "AI audit", text: "Mapping your tasks and automation priorities." },
      { title: "Business process automation", text: "Follow-ups, reporting, document management and lead qualification." },
      { title: "AI assistants & chatbots", text: "Customer answers and day-to-day support for your teams." },
      { title: "Digital transformation", text: "CRM, data, dashboards and leadership support." },
    ],
    stepsTitle: "Our approach",
    steps: [
      { title: "Audit", text: "Your processes, tools and constraints." },
      { title: "Prioritisation", text: "Automations with the best gain-to-effort ratio." },
      { title: "Implementation", text: "Set-up, testing and adjustments." },
      { title: "Training & follow-up", text: "Your teams take over, we measure the gains." },
    ],
    proof: {
      title: "Discover Link IA Business.",
      text: "Start, Growth or Transformation: packages for every stage of your company.",
      link: "/ialinkbusiness",
      cta: "View Link IA Business",
    },
    faq: [
      {
        q: "Do we need to be a large company to use AI?",
        a: "No. Our Link IA Start package is designed for SMEs and start-ups that want to begin with the essentials.",
      },
      {
        q: "What about data confidentiality?",
        a: "Every solution is assessed for security and confidentiality before we recommend it.",
      },
      {
        q: "Do you provide training?",
        a: "Yes. Training your teams is part of our support, so you stay autonomous.",
      },
    ],
    ctaTitle: "Ready to put AI to work for your business?",
  },
  {
    slug: "/en/video-event-production-africa",
    lang: "en",
    badge: "Video & events · Africa",
    h1: "Video production and event management in",
    h1Accent: "Africa",
    intro:
      "With SunuLink Prod and SunuLink Events, SunuLink Consulting produces corporate videos, motion design and brand experiences in Senegal: content and events that tell your story and leave a lasting impression.",
    heroImage: "/img/Hero_Blog_SunuLink_Pub_01_Strategie-Communication.jpg",
    problemTitle: "People remember what they see and experience.",
    problem: [
      "A product launch, a conference or a brand film is a rare chance to make an impression. Poor organisation or weak visuals waste it.",
      "We handle concept, production and delivery so your message comes across clearly, on screen and on site.",
    ],
    promise: [
      "A creative concept aligned with your message",
      "Video and motion design produced in-house",
      "End-to-end event organisation",
      "Content you can reuse on all your channels",
    ],
    offerTitle: "Our production and event services",
    offer: [
      { title: "Corporate video", text: "Brand films, testimonials, product videos and social media formats." },
      { title: "Motion design", text: "Animated explainers and visual identities in motion." },
      { title: "Corporate events", text: "Launches, conferences, trade shows and brand activations." },
      { title: "Event coverage", text: "Photo and video coverage to extend your event online." },
    ],
    stepsTitle: "From idea to delivery",
    steps: [
      { title: "Brief", text: "Your goals, audience, message and constraints." },
      { title: "Concept", text: "Creative direction, script or event plan." },
      { title: "Production", text: "Filming, editing, logistics and coordination." },
      { title: "Delivery", text: "Final files and post-event reporting." },
    ],
    proof: {
      title: "Watch our videos.",
      text: "Brand videos and motion design produced by our team.",
      link: "/realisations/video-animation",
      cta: "Watch our videos",
    },
    faq: [
      {
        q: "Do you produce videos for social media?",
        a: "Yes. We produce vertical and horizontal formats adapted to each platform.",
      },
      {
        q: "Can you manage an event from start to finish?",
        a: "Yes. We can handle concept, logistics, production and on-site coordination.",
      },
      {
        q: "Where do you operate?",
        a: "We are based in Dakar, Senegal. For projects elsewhere, please contact us to discuss logistics.",
      },
    ],
    ctaTitle: "Ready to make your next project memorable?",
  },
];

/** Liens discrets vers les pages d'expertise, par langue. */
export const expertiseLinksFr = [
  { to: "/agence-communication-afrique", label: "Agence de communication en Afrique" },
  { to: "/cabinet-conseil-strategique-afrique", label: "Cabinet de conseil stratégique" },
  { to: "/intelligence-artificielle-entreprises", label: "Intelligence artificielle pour entreprises" },
  { to: "/referencement-seo-international", label: "Référencement SEO international" },
  { to: "/en/digital-marketing-agency-africa", label: "Our services in English" },
];

export const expertiseLinksEn = [
  { to: "/en/digital-marketing-agency-africa", label: "Digital marketing agency in Africa" },
  { to: "/en/branding-agency-africa", label: "Branding agency in Africa" },
  { to: "/en/strategic-consulting-africa", label: "Strategic consulting in Africa" },
  { to: "/en/ai-consulting-africa", label: "AI consulting in Africa" },
  { to: "/en/video-event-production-africa", label: "Video & event production in Africa" },
  { to: "/agence-communication-afrique", label: "Version française" },
];
