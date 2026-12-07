import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle } from "lucide-react";

/**
 * Trois cas clients réels mis en avant sur l'accueil (preuves).
 * Textes fondés sur les projets publiés (site et chaîne YouTube) :
 * aucun chiffre ni résultat inventé.
 */
const casClients = [
  {
    client: "BDA Service",
    secteur: "Décoration & mobilier d'intérieur",
    mission: "Identité visuelle et déploiement de marque",
    detail: "Logo, charte, enseigne, papeterie, packaging et véhicule : une marque cohérente sur tous ses points de contact.",
    image: "/portfolio/cas-clients/bda.jpg",
    alt: "Showroom BDA Service aux couleurs de sa nouvelle identité visuelle",
    lien: "/realisations/logo-identite",
  },
  {
    client: "Agence Babelle",
    secteur: "Accueil événementiel",
    mission: "Site web et déclinaisons de l'identité",
    detail: "Un site pensé pour ordinateur et mobile, prolongé sur le terrain : roll-up, badges, comptoir d'accueil et papeterie.",
    image: "/portfolio/cas-clients/babelle.jpg",
    alt: "Site de l'Agence Babelle présenté sur un ordinateur portable",
    lien: "/realisations/web-digital",
  },
  {
    client: "NATAA",
    secteur: "Cosmétique naturelle",
    mission: "Identité visuelle et univers de marque",
    detail: "Une identité premium et une gamme de visuels publicitaires au service de la marque.",
    image: "/portfolio/cas-clients/nataa.jpg",
    alt: "Gamme NATAA présentée dans son univers de marque",
    lien: "/realisations/branding-complet",
  },
];

const CasClientsSection = () => (
  <section className="bg-white px-4 py-12 sm:px-6 sm:py-16">
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-sunuOrange sm:text-sm">
            Cas clients
          </p>
          <h2 className="text-2xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            Des marques que nous avons <span className="text-sunuBlue">construites</span>
          </h2>
        </div>
        <Link
          to="/realisations/video-animation"
          className="inline-flex w-fit items-center gap-2 text-sm font-bold text-sunuBlue transition-colors hover:text-sunuOrange"
        >
          <PlayCircle className="h-5 w-5" aria-hidden="true" />
          Voir les cas clients en vidéo
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {casClients.map((c) => (
          <Link
            key={c.client}
            to={c.lien}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sunuOrange hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-sunuOrange/30"
          >
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <img
                src={c.image}
                alt={c.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-sunuOrange">
                {c.secteur}
              </p>
              <h3 className="text-xl font-black text-slate-900">{c.client}</h3>
              <p className="mt-1 text-sm font-bold text-sunuBlue">{c.mission}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{c.detail}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-sunuBlue group-hover:text-sunuOrange">
                Voir le projet <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default CasClientsSection;
