/**
 * Fond des hauts de page SEO : bleu de la marque et anneaux reliés (l'idée du lien).
 * Aucun texte dans le fond, pour que le titre reste parfaitement lisible.
 */
const HeroBackdrop = () => (
  <div className="absolute inset-0 z-0 overflow-hidden bg-[#0071BC]" aria-hidden="true">
    <div className="absolute inset-0 bg-gradient-to-r from-[#0071BC] via-[#0071BC] to-[#009CDE]" />
    <svg
      className="absolute right-[-90px] top-1/2 hidden h-[85%] max-h-[440px] -translate-y-1/2 min-[1180px]:block"
      viewBox="0 0 560 480"
      fill="none"
    >
      <circle cx="210" cy="240" r="130" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="34" />
      <circle cx="370" cy="240" r="130" stroke="#F6A61A" strokeOpacity="0.9" strokeWidth="34" />
      <path d="M210 110a130 130 0 0 1 130 130" stroke="#4DB9E6" strokeWidth="34" />
    </svg>
  </div>
);

export default HeroBackdrop;
