/**
 * Logo SunuLink animé pour la barre de menu.
 * Au chargement : le symbole se dessine, « SunuLink » apparaît de gauche à droite,
 * puis « CONSULTING » se resserre en place.
 * Ensuite, toutes les 5 secondes : le symbole se redessine et un reflet doré
 * traverse le logo. Le logo reste toujours lisible.
 * Les calques sont découpés dans /logo-7.png (mêmes dimensions : 842 × 299).
 */
const AnimatedLogo = ({ className = "" }: { className?: string }) => (
  <span
    role="img"
    aria-label="SunuLink Consulting"
    className={`sl-logo relative inline-block aspect-[842/299] ${className}`}
  >
    <img src="/logo-anim-mot.png" alt="" aria-hidden="true" className="sl-logo-mot absolute inset-0 h-full w-full" />
    <img src="/logo-anim-consulting.png" alt="" aria-hidden="true" className="sl-logo-consulting absolute inset-0 h-full w-full" />
    <img src="/logo-anim-symbole.png" alt="" aria-hidden="true" className="sl-logo-symbole absolute inset-0 h-full w-full" />
    <span aria-hidden="true" className="sl-logo-shine absolute inset-0" />
  </span>
);

export default AnimatedLogo;
