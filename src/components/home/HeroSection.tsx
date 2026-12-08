import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import LogoCarousel from "@/components/LogoCarousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { heroImages } from "@/data/homeData";

const fade = (delay: number) => ({ animationDelay: `${delay}ms` });

/** Vitesse d'écriture du slogan (ms par caractère). */
const TYPE_STEP = 38;

/** Écrit un texte lettre par lettre, sans jamais couper un mot en fin de ligne. */
const Typewriter = ({ text, start = 0 }: { text: string; start?: number }) => {
  let index = 0;
  return (
    <span aria-hidden="true">
      {text.split(" ").map((word, w) => {
        const wordStart = index;
        index += word.length + 1;
        return (
          <span key={w} className="inline-block whitespace-nowrap">
            {word.split("").map((char, i) => (
              <span key={i} className="sl-type" style={{ animationDelay: `${start + (wordStart + i) * TYPE_STEP}ms` }}>
                {char}
              </span>
            ))}
            {w < text.split(" ").length - 1 ? "\u00A0" : null}
          </span>
        );
      })}
    </span>
  );
};

export const HeroSection = () => {
  const [showFirstBlock, setShowFirstBlock] = useState(true);
  // Incrémenté à chaque changement de bloc pour rejouer l'animation d'entrée.
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setShowFirstBlock((previous) => !previous);
      setCycle((c) => c + 1);
    }, 10000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      className="relative overflow-hidden pt-[104px] pb-12 sm:pt-[110px]"
      style={{
        background:
          "linear-gradient(115deg, #1178B7 0%, #1178B7 25%, #F59C27 100%)",
      }}
      data-aos="fade-up"
    >
      <div className="container mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* GRILLE PRINCIPALE */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* CÔTÉ GAUCHE : TEXTES ET BOUTONS */}
          <div className="relative z-10 flex min-w-0 flex-col">
            {/* TEXTES ALTERNÉS — TRANSITION FLUIDE */}
            <div className="grid items-start md:min-h-[310px] md:items-center lg:min-h-[350px]">
              {/* BLOC 1 : SUNULINK CONSULTING */}
              <div
                aria-hidden={!showFirstBlock}
                className={`col-start-1 row-start-1 flex flex-col justify-center
                  transition-[opacity,transform,filter]
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-reduce:transition-none
                  ${
                    showFirstBlock
                      ? "translate-y-0 scale-100 opacity-100 blur-0"
                      : "pointer-events-none translate-y-4 scale-[0.985] opacity-0 blur-[2px]"
                  }`}
              >
                <div key={`b1-${cycle}`}>
                  <h1 aria-label="SunuLink Consulting : le lien qui transforme vos ambitions en impact." className="mb-5 text-[2.15rem] font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
                    <span className="sr-only">SunuLink Consulting : </span>
                    <Typewriter text="Le lien qui transforme vos ambitions en" />{" "}
                    <span className="text-[#FFB547]">
                      <Typewriter text="impact." start={38 * TYPE_STEP} />
                    </span>
                    <span aria-hidden="true" className="sl-caret" style={fade(46 * TYPE_STEP)} />
                  </h1>
                  <span
                    aria-hidden="true"
                    className="sl-line mb-5 block h-[3px] w-24 origin-left rounded-full bg-gradient-to-r from-[#F59C27] to-white/70"
                    style={fade(46 * TYPE_STEP + 150)}
                  />

                  <p className="sl-fade max-w-xl text-[1.125rem] font-medium leading-[1.65] text-white/95 [text-wrap:pretty] sm:text-xl" style={fade(46 * TYPE_STEP + 300)}>
                    Nous transformons vos idées en stratégies, vos projets en
                    résultats, et votre présence en véritable impact.
                  </p>
                </div>
              </div>

              {/* BLOC 2 : STRATÉGIE, CRÉATIVITÉ, IMPACT */}
              <div
                aria-hidden={showFirstBlock}
                className={`col-start-1 row-start-1 flex flex-col justify-center
                  transition-[opacity,transform,filter]
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-reduce:transition-none
                  ${
                    !showFirstBlock
                      ? "translate-y-0 scale-100 opacity-100 blur-0"
                      : "pointer-events-none translate-y-4 scale-[0.985] opacity-0 blur-[2px]"
                  }`}
              >
                <div key={`b2-${cycle}`}>
                  <h2 className="mb-4 text-[2.15rem] font-black uppercase leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                    <span className="sl-word block" style={fade(0)}>Stratégie</span>
                    <span className="sl-word block" style={fade(180)}>Créativité</span>
                    <span className="sl-word block text-[#F59C27]" style={fade(360)}>Impact</span>
                  </h2>

                  <p className="sl-fade max-w-xl text-[1.125rem] font-medium leading-[1.65] text-white/95 [text-wrap:pretty] sm:text-xl" style={fade(650)}>
                    Nous vous aidons à développer une stratégie marketing
                    complète, de la création de votre identité visuelle à la
                    mise en place d'une stratégie digitale.
                  </p>
                </div>
              </div>
            </div>

            {/* BOUTONS AUX COULEURS SUNULINK */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto"
              >
                <span className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-[#F59C27] bg-[#F59C27] px-6 py-3 text-center font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#1178B7] hover:bg-[#1178B7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 motion-reduce:transform-none sm:w-auto sm:px-8">
                  Parlons de votre projet
                </span>
              </Link>

              <Link
                to="/services"
                className="w-full sm:w-auto"
              >
                <span className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-[#F59C27] bg-[#1178B7] px-6 py-3 text-center font-extrabold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#F59C27] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 motion-reduce:transform-none sm:w-auto sm:px-8">
                  Découvrir nos services
                </span>
              </Link>
            </div>
          </div>

          {/* CÔTÉ DROIT : CARROUSEL D'IMAGES */}
          <div className="flex min-w-0 w-full items-center justify-center md:justify-end">
            <div className="sl-frame w-full max-w-[440px] rounded-[1.9rem] p-[4px]">
              <Carousel
                opts={{
                  loop: true,
                  align: "start",
                }}
                className="w-full overflow-hidden rounded-3xl ring-1 ring-white/30"
              >
                <CarouselContent className="ml-0">
                  {heroImages.map((img, index) => (
                    <CarouselItem
                      key={index}
                      className="min-w-0 basis-full pl-0"
                    >
                      {/* Ratio 4:5 sur mobile et ordinateur */}
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          draggable={false}
                          className="absolute inset-0 block h-full w-full rounded-3xl object-cover object-center"
                          onError={(event) => {
                            console.error(
                              "Impossible de charger l'image du héros :",
                              img.src
                            );
                            event.currentTarget.style.visibility = "hidden";
                          }}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </div>

        {/* LOGO CAROUSEL */}
        <div className="mt-12 sm:mt-16">
          <LogoCarousel />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
