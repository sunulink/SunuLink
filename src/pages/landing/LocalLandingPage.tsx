import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle, Mail, MapPin } from "lucide-react";
import { localLinks, localPages } from "./localPages";
import { expertiseLinksEn, expertiseLinksFr, expertisePages, type ExpertisePage } from "./expertisePages";

const LABELS = {
  fr: {
    quote: "Demander un devis",
    expert: "Parler à un expert",
    faq: "Questions fréquentes",
    ctaText:
      "Parlons de vos objectifs. Nous vous proposons une approche adaptée à votre contexte, à vos délais et à votre budget.",
    whatsapp: "Écrire sur WhatsApp",
    others: "Nos autres expertises",
  },
  en: {
    quote: "Request a quote",
    expert: "Talk to an expert",
    faq: "Frequently asked questions",
    ctaText: "Tell us about your goals. We will suggest an approach that fits your context, timeline and budget.",
    whatsapp: "Message us on WhatsApp",
    others: "Our other services",
  },
};

/** Modèle commun des pages d'atterrissage SEO locales. */
const LocalLandingPage = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/\/$/, "");
  const page: ExpertisePage | undefined =
    localPages.find((p) => p.slug === slug) ?? expertisePages.find((p) => p.slug === slug);
  const lang = page?.lang ?? "fr";

  // Langue de la page pour Google et les lecteurs d'écran.
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = "fr";
    };
  }, [lang]);

  if (!page) return null;
  const t = LABELS[lang];
  const links = lang === "en" ? expertiseLinksEn : [...localLinks, ...expertiseLinksFr];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="min-h-screen bg-white text-slate-700">
      <Header />

      <main className="pt-20">
        {/* HERO */}
        <section className="relative isolate flex min-h-[320px] items-center overflow-hidden bg-[#1178B7] lg:min-h-[480px]">
          <img
            src={page.heroImage}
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
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F59C27] backdrop-blur">
                <MapPin size={16} />
                {page.badge}
              </div>
              <h1 className="mb-4 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                {page.h1} <span className="text-[#F59C27]">{page.h1Accent}</span>
              </h1>
              <p className="mb-6 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">{page.intro}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/devis"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F59C27] px-7 py-3 font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1178B7]"
                >
                  {t.quote} <ArrowRight size={18} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F59C27] hover:bg-[#F59C27]"
                >
                  <Mail size={18} /> {t.expert}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEME / PROMESSE */}
        <section className="px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-5 text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">{page.problemTitle}</h2>
              {page.problem.map((p) => (
                <p key={p.slice(0, 20)} className="mb-4 text-base leading-relaxed text-slate-600 md:text-lg">
                  {p}
                </p>
              ))}
            </div>
            <ul className="grid gap-3">
              {page.promise.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <CheckCircle className="mt-0.5 shrink-0 text-[#F59C27]" size={20} />
                  <span className="font-semibold text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* OFFRE */}
        <section className="bg-slate-50 px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-10 text-center text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">
              {page.offerTitle}
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.offer.map((o, i) => (
                <div key={o.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span
                    className={`mb-4 block h-1.5 w-12 rounded-full ${i % 2 === 0 ? "bg-[#1178B7]" : "bg-[#F59C27]"}`}
                  />
                  <h3 className="mb-2 text-lg font-extrabold text-[#1178B7]">{o.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{o.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ETAPES */}
        <section className="px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-10 text-center text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">
              {page.stepsTitle}
            </h2>
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="mb-3 block text-3xl font-black text-[#F59C27]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mb-2 text-lg font-extrabold text-[#1178B7]">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PREUVE */}
        <section className="bg-slate-50 px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">{page.proof.title}</h2>
            <p className="mb-6 text-base leading-relaxed text-slate-600 md:text-lg">{page.proof.text}</p>
            <Link
              to={page.proof.link}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F59C27] px-7 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1178B7]"
            >
              {page.proof.cta} <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-black leading-tight text-[#1178B7] md:text-4xl">
              {t.faq}
            </h2>
            <div className="space-y-3">
              {page.faq.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-[#F59C27]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-[#1178B7]">
                    {item.q}
                    <span className="text-xl text-[#F59C27] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </section>

        {/* CTA */}
        <section className="px-5 pb-10 sm:px-6">
          <div className="mx-auto max-w-7xl rounded-3xl bg-[#1178B7] px-6 py-10 text-center text-white shadow-xl sm:px-12">
            <h2 className="mb-4 text-3xl font-black md:text-4xl">{page.ctaTitle}</h2>
            <p className="mx-auto mb-6 max-w-2xl text-white/90 md:text-lg">{t.ctaText}</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/devis"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F59C27] px-8 py-3 font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1178B7]"
              >
                {t.quote} <ArrowRight size={18} />
              </Link>
              <a
                href="https://wa.me/221710085915"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-3 font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1178B7]"
              >
                {t.whatsapp}
              </a>
            </div>
          </div>
        </section>

        {/* AUTRES EXPERTISES (maillage interne) */}
        <section className="px-5 pb-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59C27]">{t.others}</p>
            <div className="flex flex-wrap gap-3">
              {links
                .filter((l) => l.to !== page.slug)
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

export default LocalLandingPage;
