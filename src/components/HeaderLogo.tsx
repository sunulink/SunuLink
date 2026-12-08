import { useEffect, useState } from "react";

/**
 * Logo de la barre de menu.
 * Le logo officiel (/logo-7.png) reste affiché tel quel. Par-dessus, la même
 * animation que la vidéo du logo (version After Effects) est rejouée en boucle :
 * construction du logo, puis logo fixe pendant 5 secondes, et ainsi de suite.
 * L'animation ne remplace le logo fixe qu'une fois entièrement chargée.
 * Si l'utilisateur a demandé moins d'animations, seul le logo fixe s'affiche.
 */
const HeaderLogo = () => {
  const [animReady, setAnimReady] = useState(false);
  const [allowMotion, setAllowMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAllowMotion(!query.matches);
  }, []);

  return (
    <span className="relative inline-block h-12">
      <img
        src="/logo-7.png"
        alt="SunuLink Consulting"
        className={`h-12 w-auto transition-opacity duration-300 ${animReady ? "opacity-0" : "opacity-100"}`}
      />
      {allowMotion && (
        <img
          src="/logo-anime.webp"
          alt=""
          aria-hidden="true"
          decoding="async"
          onLoad={() => setAnimReady(true)}
          className={`pointer-events-none absolute max-w-none ${animReady ? "opacity-100" : "opacity-0"}`}
          style={{ left: "-13.5px", top: "-0.7px", width: "161px", height: "auto" }}
        />
      )}
    </span>
  );
};

export default HeaderLogo;
