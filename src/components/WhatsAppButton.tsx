import { useEffect, useState } from "react";
import { X } from "lucide-react";

/**
 * Bouton WhatsApp flottant, présent sur toutes les pages.
 * - Un clic ouvre directement la conversation avec SunuLink Consulting (+221 71 008 59 15),
 *   avec un premier message déjà rédigé.
 * - Animation : légère flottaison, ondes douces, étiquette qui se déploie au survol.
 * - Une bulle d'accueil apparaît une seule fois par visite, après quelques secondes.
 */

const WHATSAPP_NUMBER = "221710085915";
const WHATSAPP_MESSAGE =
  "Bonjour SunuLink Consulting, je viens de votre site et j'aimerais parler de mon projet.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const BUBBLE_KEY = "sunulink-wa-bubble-vue";

const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
    <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.67-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-1.98 0-3.92-.53-5.61-1.53l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.87 4.77-10.64 10.64-10.64 5.86 0 10.6 4.77 10.6 10.64 0 5.86-4.74 10.62-10.6 10.62Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
  </svg>
);

export const WhatsAppButton = () => {
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(BUBBLE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    const open = window.setTimeout(() => setShowBubble(true), 6000);
    const close = window.setTimeout(() => setShowBubble(false), 16000);
    try {
      sessionStorage.setItem(BUBBLE_KEY, "1");
    } catch {
      /* stockage indisponible : la bulle s'affiche simplement */
    }
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(close);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[55] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Bulle d'accueil */}
      {showBubble && (
        <div className="sl-wa-bubble pointer-events-auto relative w-[260px] rounded-2xl rounded-br-md border border-[#0071BC]/10 bg-white p-4 pr-9 shadow-[0_18px_40px_-12px_rgba(4,40,70,0.45)]">
          <button
            type="button"
            onClick={() => setShowBubble(false)}
            aria-label="Fermer le message"
            className="absolute right-2 top-2 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#1178B7]"
          >
            <X className="h-4 w-4" />
          </button>
          <p className="text-sm font-extrabold text-[#1178B7]">Un projet en tête ?</p>
          <p className="mt-1 text-[13px] leading-snug text-slate-600">
            Écrivez-nous sur WhatsApp, l'équipe SunuLink Consulting vous répond.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setShowBubble(false)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#F59C27] px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#1178B7]"
          >
            Démarrer la discussion
          </a>
        </div>
      )}

      {/* Bouton principal */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Discuter avec SunuLink Consulting sur WhatsApp"
        className="sl-wa group pointer-events-auto flex items-center"
      >
        <span className="sl-wa-label mr-3 hidden whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-extrabold text-[#1178B7] shadow-lg md:inline-block">
          Discutons sur <span className="text-[#25D366]">WhatsApp</span>
        </span>
        <span className="sl-wa-btn relative flex h-14 w-14 items-center justify-center rounded-full text-white sm:h-16 sm:w-16">
          <span className="sl-wa-ring" aria-hidden="true" />
          <span className="sl-wa-ring sl-wa-ring--2" aria-hidden="true" />
          <WhatsAppIcon className="relative z-10 h-8 w-8 sm:h-9 sm:w-9" />
          <span
            className="absolute right-0.5 top-0.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#F59C27]"
            aria-hidden="true"
          />
        </span>
      </a>
    </div>
  );
};

export default WhatsAppButton;
