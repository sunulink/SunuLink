import { useEffect, useRef } from "react";

// Logos de partenaires/clients Aller vers le dossier /public/partners... pour en ajouter ici du plus récent au plus ancien
const partnerLogos = [
  { name: "Akhmadounah Cafe", logo: "/opt/partners/Akhmadounah-Cafe_logo.webp" },
  { name: "Agence Babelle", logo: "/opt/partners/Babelle-Logo-violet.webp" },
  { name: "Vide Boubou", logo: "/opt/partners/logo-vide-boubou.webp" },
  { name: "BDA SERVICE", logo: "/opt/partners/BDA-Logo-couleur.webp" },
  { name: "FreshUP", logo: "/opt/partners/LOGO-FREHUP.webp" },
  { name: "MEER JUS", logo: "/opt/partners/LOGO-MEER-JUS.webp" },
  { name: "NATAA", logo: "/opt/partners/LOGO-NATAA.webp" },
  { name: "FADDECO", logo: "/opt/partners/LOGO-FADDECO.webp" },
  { name: "KING MOUSSA", logo: "/opt/partners/LOGO-KING-MOUSSA.webp" },
  { name: "MISS MBOURACKE", logo: "/opt/partners/LOGO-MISS-MBOURACKE.webp" },
  { name: "NGELNA", logo: "/opt/partners/LOGO-NGELNA.webp" },
  { name: "OUMOUL BACHAR", logo: "/opt/partners/LOGO-OUMOUL-BACHAR.webp" },
  { name: "SCI LA PROMOBILIERE", logo: "/opt/partners/LOGO-SCI-LA-PROMOBILIERE.webp" },
  { name: "Souffle de Vie", logo: "/opt/partners/LOGO-SOFFLE-DE-VIE.webp" },
  { name: "SenHorti Group", logo: "/opt/partners/LOGO-SenHorti-Group.webp" },
  { name: "Le Kossou", logo: "/opt/partners/LOGO-LE-KOSSOU.webp" },
  { name: "ZAL Multiservice", logo: "/opt/partners/LOGO-ZAL-multiservice.webp" },
  { name: "Bouche Bae", logo: "/opt/partners/Logo-de-Bouche-Bae.webp" },
  { name: "Femezon", logo: "/opt/partners/femezon-logo-1.webp" },
  { name: "GIE TELEMARCK", logo: "/opt/partners/logo-GIE-TELEMARCK-2k.webp" },
];

const LogoCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.6; // Vitesse fluide et élégante

    const scroll = () => {
      scrollPosition += scrollSpeed;
      if (scrollPosition >= scrollContainer.scrollWidth / 3) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
      requestAnimationFrame(scroll);
    };

    const animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const duplicatedLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos];

  return (
    <div className="w-full overflow-hidden py-2">
      <div
        ref={scrollRef}
        className="flex gap-4 md:gap-6 overflow-hidden py-4"
        style={{ scrollBehavior: "auto" }}
      >
        {duplicatedLogos.map((partner, index) => (
          <div
            key={index}
            className="flex-shrink-0 bg-white rounded-xl p-3 flex items-center justify-center h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 shadow-sm hover:scale-110 hover:-translate-y-1 transition-all duration-500"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoCarousel;
