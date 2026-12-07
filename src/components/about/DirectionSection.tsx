import { Link } from "react-router-dom";
import { ArrowRight, Compass, Handshake, Quote, Sprout, Target } from "lucide-react";

/**
 * Présentation institutionnelle du Directeur Général.
 * Chiffres repris du parcours déclaré par Birahim Basse (7 ans, 350+ projets) :
 * aucun résultat client inventé.
 */
const reperes = [
  { valeur: "7 ans", libelle: "d'expérience en communication" },
  { valeur: "350+", libelle: "projets de marque et de communication" },
  { valeur: "2025", libelle: "création de SunuLink à Dakar" },
];

const piliers = [
  {
    icon: Compass,
    titre: "La vision",
    texte:
      "Faire de SunuLink un cabinet de référence au Sénégal, puis en Afrique : un partenaire capable d'accompagner une PME comme une institution avec le niveau d'exigence des grandes agences internationales.",
  },
  {
    icon: Target,
    titre: "La philosophie",
    texte:
      "La communication n'est pas une décoration. Chaque logo, chaque campagne, chaque contenu doit servir un objectif précis : se faire connaître, rassurer, vendre ou fidéliser. Nous commençons toujours par comprendre avant de créer.",
  },
  {
    icon: Handshake,
    titre: "L'engagement envers nos clients",
    texte:
      "Un interlocuteur identifié, des propositions argumentées et un suivi régulier. Nous disons ce que nous pensons, même lorsque ce n'est pas la réponse attendue : c'est ainsi que se construit une relation de confiance durable.",
  },
  {
    icon: Sprout,
    titre: "Transformer les entreprises africaines",
    texte:
      "Beaucoup d'entreprises africaines ont un excellent produit mais une image qui ne leur rend pas justice. Notre rôle : les aider à se structurer, à adopter le digital et l'intelligence artificielle, et à s'imposer sur leur marché comme à l'international.",
  },
];

const DirectionSection = () => (
  <section id="direction" className="bg-white px-4 py-16 sm:px-6 md:py-20">
    <div className="mx-auto max-w-7xl">
      <h2
        className="mb-10 px-2 text-center text-2xl font-black leading-tight text-[#1178B7] sm:text-3xl md:mb-14 md:text-4xl lg:text-5xl"
        data-aos="fade-up"
      >
        LA DIRECTION GÉNÉRALE
        <br />
        <span className="text-[#F59C27]">UNE VISION, UN ENGAGEMENT</span>
      </h2>

      {/* Portrait institutionnel */}
      <div className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/70 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative min-h-[380px] bg-sunuBlue sm:min-h-[460px]">
          <img
            src="/img/Birahim_DG.JPG"
            alt="Birahim Basse, Fondateur et Directeur Général de SunuLink Consulting"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b4f7a]/95 via-[#0b4f7a]/60 to-transparent p-6 pt-24 text-white sm:p-8 sm:pt-28">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F59C27]">
              Fondateur & Directeur Général
            </p>
            <h3 className="mt-1 text-3xl font-black sm:text-4xl">Birahim Basse</h3>
          </div>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
          <Quote className="mb-4 h-10 w-10 text-[#F59C27]" aria-hidden="true" />
          <blockquote className="text-xl font-black leading-snug text-slate-900 sm:text-2xl lg:text-[1.7rem]">
            Une entreprise africaine n'a pas à choisir entre ses racines et l'excellence. Notre rôle est de l'aider à avoir les deux.
          </blockquote>

          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            Graphiste et consultant en communication, Birahim Basse a accompagné des marques pendant sept ans avant de fonder SunuLink Consulting à Dakar. Il dirige aujourd'hui un cabinet qui réunit conseil stratégique, création et technologie, avec une conviction : une marque bien construite est un levier de croissance, pas une dépense.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6">
            {reperes.map((r) => (
              <div key={r.libelle}>
                <dt className="sr-only">{r.libelle}</dt>
                <dd className="text-2xl font-black text-[#1178B7] sm:text-3xl">{r.valeur}</dd>
                <dd className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm">{r.libelle}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Les quatre engagements de la direction */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10">
        {piliers.map(({ icon: Icon, titre, texte }) => (
          <article
            key={titre}
            className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F59C27] hover:bg-white hover:shadow-lg sm:p-7"
            data-aos="fade-up"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sunuBlue to-sunuCyan text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mb-2 text-xl font-black text-[#1178B7]">{titre}</h3>
            <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base">{texte}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-sunuBlue px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md transition-all duration-300 hover:bg-sunuOrange hover:shadow-lg"
        >
          Échanger avec la direction
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

export default DirectionSection;
