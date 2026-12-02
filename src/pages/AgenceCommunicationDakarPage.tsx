import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { localLinks } from "./landing/localPages";
import {
  ArrowRight,
  Briefcase,
  Brain,
  Calendar,
  CheckCircle,
  Film,
  Globe,
  Image as ImageIcon,
  Mail,
  MapPin,
  Palette,
  Sparkles,
  TrendingUp,
} from "lucide-react";

/**
 * Page d'atterrissage SEO : « Agence de communication à Dakar ».
 * Contenu fondé uniquement sur les informations publiées sur le site
 * (services, méthode, FAQ). Aucun chiffre ni témoignage inventé.
 */

const services = [
  {
    icon: Briefcase,
    title: "Stratégie & conseil",
    text: "Audit, diagnostic et positionnement pour savoir où aller avant de communiquer.",
    link: "/services",
  },
  {
    icon: Palette,
    title: "Branding & identité visuelle",
    text: "Logo, charte graphique, identité de marque et rebranding.",
    link: "/realisations/logo-identite",
  },
  {
    icon: ImageIcon,
    title: "Communication visuelle & contenus",
    text: "Affiches, supports print, packagings et contenus pour vos réseaux.",
    link: "/realisations/print-affiches",
  },
  {
    icon: Globe,
    title: "Digital, web & SEO",
    text: "Sites internet, référencement, réseaux sociaux et publicité en ligne.",
    link: "/realisations/web-digital",
  },
  {
    icon: Calendar,
    title: "Événementiel",
    text: "Conception et organisation d'événements, activations de marque.",
    link: "/services/evenementiel",
  },
  {
    icon: Film,
    title: "Production audiovisuelle",
    text: "Films institutionnels, spots publicitaires et motion design.",
    link: "/services/audiovisuel",
  },
  {
    icon: TrendingUp,
    title: "Développement commercial",
    text: "Structurer votre prospection et transformer la visibilité en clients.",
    link: "/services",
  },
  {
    icon: Brain,
    title: "IA & automatisation",
    text: "Intégrer l'intelligence artificielle dans votre marketing et vos opérations.",
    link: "/ialinkbusiness",
  },
];

const steps = [
  { n: "01", title: "Audit", text: "Analyse de votre situation, de votre marché et de vos besoins." },
  { n: "02", title: "Stratégie", text: "Un plan d'action sur mesure, aligné avec vos objectifs." },
  { n: "03", title: "Exécution", text: "Mise en œuvre par nos équipes : création, diffusion, production." },
  { n: "04", title: "Mesure", text: "Des indicateurs clairs définis dès le départ et un suivi régulier." },
  { n: "05", title: "Optimisation", text: "Des ajustements continus pour améliorer les résultats." },
];

const faq = [
  {
    q: "Où se trouve SunuLink Consulting ?",
    a: "SunuLink Consulting est une agence de communication basée à Dakar, au Sénégal. Nous accompagnons des clients à Dakar, partout au Sénégal et à l'international, en présentiel ou à distance.",
  },
  {
    q: "Quels services propose votre agence de communication ?",
    a: "Stratégie et conseil, branding et identité visuelle, communication visuelle et contenus, digital, web et SEO, développement commercial, événementiel, production audiovisuelle, et IA et automatisation.",
  },
  {
    q: "Comment se déroule une collaboration ?",
    a: "Diagnostic, proposition et devis, validation, exécution, livraison, puis suivi. Chaque étape est formalisée pour garantir la qualité du travail.",
  },
  {
    q: "Combien coûte une agence de communication à Dakar ?",
    a: "Cela dépend de vos objectifs et de l'ampleur du projet. Nous proposons des packs de communication (Teranga, Xeewal, Buur) et des devis sur mesure pour tous nos autres services.",
  },
  {
    q: "Travaillez-vous avec les start-ups et les PME ?",
    a: "Oui. Nous accompagnons start-ups, PME, entreprises, institutions et organisations, à tous les stades de leur développement.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const AgenceCommunicationDakarPage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      <main className="pt-20">
        {/* HERO */}
        <section className="relative isolate flex min-h-[320px] items-center overflow-hidden bg-[#1178B7] lg:min-h-[520px]">
          <img
            src="/img/Hero_Blog_SunuLink_Pub_01_Strategie-Communication.jpg"
            alt=""
            aria-hidden="true"
            loading="eager"
            className="absolute inset-0 z-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 z-10 bg-gradient-to-r from-[#1178B7]/95 via-[#1178B7]/85 to-[#1178B7]/30"
            aria-hidden="true"
          />
          <div className="container relative z-20 mx-auto w-full max-w-7xl px-5 py-10 sm:px-6 lg:py-16">
            <div className="max-w-3xl" data-aos="fade-up">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F59C27] backdrop-blur">
                <MapPin size={16} />
                Dakar, Sénégal
              </div>
              <h1 className="mb-4 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                Agence de communication à <span className="text-[#F59C27]">Dakar</span>
              </h1>
              <p className="mb-6 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">
                SunuLink Consulting est un cabinet de conseil stratégique et une agence de
                communication 360° basée à Dakar. Nous aidons les entreprises, les institutions et
                les organisations à se rendre visibles, crédibles et choisies.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/devis"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F59C27] px-7 py-3 font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1178B7] focus:outline-none focus:ring-4 focus:ring-[#F59C27]/40"
                >
                  Demander un devis
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F59C27] hover:bg-[#F59C27] focus:outline-none focus:ring-4 focus:ring-white/40"
                >
                  <Mail size={18} />
                  Parler à un expert
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* POURQUOI UNE AGENCE 360 */}
        <section className="px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59C27]">
                Une agence 360°
              </p>
              <h2 className="mb-5 text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">
                Un seul partenaire, de la stratégie à la mise en œuvre.
              </h2>
              <p className="mb-4 text-base leading-relaxed text-slate-600 md:text-lg">
                Beaucoup d'entreprises à Dakar communiquent sans plan : un logo d'un côté, des
                publications de l'autre, un site qui ne ramène pas de clients. Le résultat, c'est
                une image floue et des efforts qui ne se cumulent pas.
              </p>
              <p className="text-base leading-relaxed text-slate-600 md:text-lg">
                Chez SunuLink, nous partons de vos objectifs, puis nous construisons une
                communication cohérente sur tous les canaux : identité de marque, digital,
                contenus, événements et image. Chaque action a une fonction et se mesure.
              </p>
            </div>
            <ul className="grid gap-3">
              {[
                "Une stratégie avant les visuels",
                "Une image de marque cohérente sur tous vos supports",
                "Des actions pensées pour attirer, convaincre et fidéliser",
                "Une connaissance du marché sénégalais et africain",
                "Des indicateurs de suivi définis dès le départ",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <CheckCircle className="mt-0.5 shrink-0 text-[#F59C27]" size={20} />
                  <span className="font-semibold text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-slate-50 px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59C27]">
                Nos services à Dakar
              </p>
              <h2 className="text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">
                Toutes les expertises de la communication, réunies.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ icon: Icon, title, text, link }, i) => (
                <Link
                  key={title}
                  to={link}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F59C27] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#F59C27]/30"
                >
                  <span
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white transition-colors duration-300 group-hover:bg-[#F59C27] ${
                      i % 2 === 0 ? "bg-[#1178B7]" : "bg-[#F59C27]"
                    }`}
                  >
                    <Icon size={22} />
                  </span>
                  <h3 className="mb-2 text-lg font-extrabold text-slate-800">{title}</h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">{text}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[#1178B7]">
                    En savoir plus <ArrowRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* METHODE */}
        <section className="px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59C27]">
                Notre méthode
              </p>
              <h2 className="text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">
                Cinq étapes pour une communication qui produit des résultats.
              </h2>
            </div>
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((step) => (
                <li key={step.n} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="mb-3 block text-3xl font-black text-[#F59C27]">{step.n}</span>
                  <h3 className="mb-2 text-lg font-extrabold text-[#1178B7]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* OFFRES */}
        <section className="px-5 pb-12 sm:px-6 md:pb-16">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-[#1178B7] p-8 text-white shadow-xl">
              <Sparkles className="mb-4 text-[#F59C27]" size={28} />
              <h2 className="mb-3 text-2xl font-black">Boost My Pub</h2>
              <p className="mb-6 leading-relaxed text-white/90">
                Des packs de communication digitale clés en main pour développer votre visibilité :
                Teranga, Xeewal et Buur, selon votre ambition.
              </p>
              <Link
                to="/boost-my-pub"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F59C27] px-6 py-3 font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#1178B7]"
              >
                Découvrir les packs <ArrowRight size={18} />
              </Link>
            </div>
            <div className="rounded-3xl border-2 border-[#1178B7] bg-white p-8 shadow-xl">
              <Brain className="mb-4 text-[#F59C27]" size={28} />
              <h2 className="mb-3 text-2xl font-black text-[#1178B7]">Link IA Business</h2>
              <p className="mb-6 leading-relaxed text-slate-600">
                Des solutions d'intelligence artificielle pour automatiser votre marketing, vos
                ventes et vos tâches administratives.
              </p>
              <Link
                to="/ialinkbusiness"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1178B7] px-6 py-3 font-bold text-white transition-all duration-300 hover:bg-[#F59C27]"
              >
                Découvrir Link IA Business <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* REALISATIONS */}
        <section className="bg-slate-50 px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">
              Nos réalisations parlent pour nous.
            </h2>
            <p className="mb-6 text-base leading-relaxed text-slate-600 md:text-lg">
              Identités visuelles, packagings, campagnes, vidéos, sites web : découvrez les projets
              menés pour nos clients au Sénégal.
            </p>
            <Link
              to="/realisations"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F59C27] px-7 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1178B7]"
            >
              Voir nos réalisations <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">
              Questions fréquentes
            </h2>
            <div className="space-y-3">
              {faq.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-[#F59C27]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-slate-800">
                    {item.q}
                    <span className="text-xl text-[#F59C27] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        </section>

        {/* CTA */}
        <section className="px-5 pb-10 sm:px-6">
          <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-br from-[#1178B7] to-[#1178B7] px-6 py-10 text-center text-white shadow-xl sm:px-12">
            <h2 className="mb-4 text-3xl font-black md:text-4xl">
              Vous avez un projet de communication à Dakar ?
            </h2>
            <p className="mx-auto mb-6 max-w-2xl text-white/90 md:text-lg">
              Parlons de vos objectifs. Nous vous proposons une approche adaptée à votre contexte,
              à vos délais et à votre budget.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/devis"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F59C27] px-8 py-3 font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1178B7]"
              >
                Demander un devis <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/221710085915"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-3 font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1178B7]"
              >
                Écrire sur WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* AUTRES EXPERTISES (maillage interne) */}
        <section className="px-5 pb-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59C27]">Nos expertises à Dakar</p>
            <div className="flex flex-wrap gap-3">
              {localLinks
                .filter((l) => l.to !== "/agence-communication-dakar")
                .map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-[#1178B7] hover:text-[#1178B7]"
                  >
                    {l.label}
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AgenceCommunicationDakarPage;
