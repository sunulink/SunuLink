import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/**
 * Bannière de consentement pour la mesure d'audience (Google Analytics).
 * Par défaut, aucun cookie de mesure n'est déposé (voir index.html :
 * consentement "denied"). Le choix du visiteur est mémorisé sur son appareil.
 */

const STORAGE_KEY = "sunulink-consent-analytics";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const readChoice = (): Choice | null => {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
};

const applyChoice = (choice: Choice) => {
  window.gtag?.("consent", "update", { analytics_storage: choice });
};

export const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = readChoice();
    if (saved) {
      applyChoice(saved);
    } else {
      setVisible(true);
    }
  }, []);

  const decide = (choice: Choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Stockage indisponible : le choix vaut pour cette visite seulement.
    }
    applyChoice(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Préférences de confidentialité"
      className="fixed inset-x-3 bottom-3 z-[60] font-['Lato',sans-serif] sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-md"
    >
      <div className="rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-2xl">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#F6A61A]" aria-hidden="true" />
          <p className="text-sm font-black uppercase tracking-wider text-[#0071BC]">
            Votre confidentialité
          </p>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          Nous utilisons des cookies de mesure d'audience pour comprendre comment notre site est
          utilisé et l'améliorer. Vous pouvez accepter ou refuser, votre choix est respecté.{" "}
          <Link to="/contact" className="font-bold text-[#0071BC] underline-offset-2 hover:underline">
            Une question ?
          </Link>
        </p>
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={() => decide("denied")}
            className="flex-1 rounded-full border border-[#0071BC] px-4 py-2.5 text-sm font-bold text-[#0071BC] transition-colors hover:bg-[#0071BC]/5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#009CDE]/30"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => decide("granted")}
            className="flex-1 rounded-full bg-[#0071BC] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#005a96] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#009CDE]/30"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
