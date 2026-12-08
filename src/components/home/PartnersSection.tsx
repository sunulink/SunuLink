import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { collaborateurs } from "@/data/homeData";

export const PartnersSection = () => {
  return (
    <section className="py-12 md:py-20 px-4 md:px-6 bg-white">
      <div className="container mx-auto max-w-7xl">
        <div className="grain-texture bg-gradient-hero rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 shadow-2xl" data-aos="fade-up">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 md:mb-12 gap-4">
            <div className="text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-3 md:mb-4 text-white leading-tight">
                DES COLLABORATIONS <span className="text-secondary">FRUCTUEUSES</span>
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-white/90">
                Découvrez et rencontrez nos partenaires
              </p>
            </div>
            <div className="w-full md:w-auto">
              <Link to="/contact" className="block md:inline-block">
                <Button className="w-full md:w-auto bg-white text-sunuBlue hover:bg-sunuOrange hover:text-white font-bold px-6 md:px-8 py-3 md:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap">
                  Un partenariat ?
                </Button>
              </Link>
            </div>
          </div>

          {/* Partners Logos Grid */}
          <div className="relative overflow-hidden rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-sm p-4 sm:p-6 md:p-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
              {collaborateurs.map((collab, index) => (
                <div
                  key={index}
                  className="sl-logo-frame rounded-xl md:rounded-2xl p-[3px] hover:scale-105 hover:-translate-y-1.5 transition-transform duration-500 animate-fade-in"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: 'both'
                  }}
                >
                  {/* Pour ajouter d'autres images ou logos de partenaires, rendez-vous src/data/homeData */}
                  <div className="flex h-28 items-center justify-center rounded-[calc(0.75rem-3px)] bg-white p-3 shadow-md sm:h-32 md:h-36 md:rounded-[calc(1rem-3px)] md:p-4">
                    <img
                      src={collab.logo}
                      alt={collab.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain [filter:contrast(1.12)_saturate(1.15)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
