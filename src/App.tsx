import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import type { ComponentType, ReactNode } from "react";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Import du composant de retour en haut
import { ScrollToTop } from "@/components/ScrollToTop";

// Balises SEO par page (titre, description, canonical, Open Graph)
import Seo from "@/components/Seo";

// Bannière de consentement (mesure d'audience)
import CookieConsent from "@/components/CookieConsent";
import WhatsAppButton from "@/components/WhatsAppButton";

// =========================================================
// IMPORTS DES PAGES STANDARDS
// =========================================================

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import AgenceCommunicationDakarPage from "./pages/AgenceCommunicationDakarPage";
import LocalLandingPage from "./pages/landing/LocalLandingPage";
import ArticlePage from "./pages/ArticlePage";
import BoostMyPubPage from "./pages/BoostMyPubPage";
import BoostMyPubDetailPage from "./pages/BoostMyPubDetailPage";

import BlogPage from "./pages/BlogPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import EbookDetailPage from "./pages/EbookDetailPage";

import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import DevisPage from "./pages/DevisPage";
import NotFound from "./pages/NotFound";

// =========================================================
// IMPORTS IA-LINK-BUSINESS
// =========================================================

import IAlinkbusiness from "./pages/IA-link-business/IAlinkbusiness";
import IAlinkDetail from "./pages/IA-link-business/IAlinkDeatil";
import PackPubIA from "./pages/IA-link-business/PackpubIA";
import PackpubIADetail from "./pages/IA-link-business/PackpubIADetail";

// =========================================================
// IMPORTS DES PAGES DE RÉALISATIONS
// =========================================================

import RealisationsPage from "./pages/RealisationsPage";
import LogoIdentitePage from "./pages/LogoIdentitePage";
import AffichesSupportsPage from "./pages/AffichesSupportsPage";
import BrandingCompletPage from "./pages/BrandingCompletPage";
import PhotoShootingPage from "./pages/PhotoShootingPage";
import DesignPackagingPage from "./pages/DesignPackagingPage";
import VideoAnimationPage from "./pages/VideoAnimationPage";
import WebDigitalPage from "./pages/WebDigitalPage";

// =========================================================
// SERVICES SPÉCIFIQUES
// =========================================================

import SunuLinkProd from "./pages/services/SunuLinkProd";
import SunuLinkEvents from "./pages/services/SunuLinkEvents";

// =========================================================
// FORMULAIRE DE TÉMOIGNAGE CLIENT
// =========================================================

import FormulaireTemoignage from "@/components/temoignages/FormulaireTemoignage";

// =========================================================
// QUERY CLIENT
// =========================================================

const queryClient = new QueryClient();

type RouterLike = ComponentType<{ children?: ReactNode } & Record<string, unknown>>;

// Le routeur est injectable : BrowserRouter dans le navigateur,
// StaticRouter au build (src/entry-server.tsx) pour pré-rendre le HTML de chaque page.
type AppProps = { router?: RouterLike; routerProps?: Record<string, unknown> };

const App = ({ router: Router = BrowserRouter as RouterLike, routerProps = {} }: AppProps) => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <Router {...routerProps}>
          <ScrollToTop />
          <Seo />
          <CookieConsent />
          <WhatsAppButton />

          <Routes>
            {/* =====================================================
                PAGES PRINCIPALES
            ===================================================== */}

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<AboutPage />} />

            <Route path="/services" element={<ServicesPage />} />

            <Route path="/agence-communication-dakar" element={<AgenceCommunicationDakarPage />} />
            <Route path="/creation-logo-dakar" element={<LocalLandingPage />} />
            <Route path="/creation-site-web-dakar" element={<LocalLandingPage />} />
            <Route path="/community-management-dakar" element={<LocalLandingPage />} />
            <Route path="/marketing-digital-senegal" element={<LocalLandingPage />} />
            <Route path="/agence-communication-afrique" element={<LocalLandingPage />} />
            <Route path="/cabinet-conseil-strategique-afrique" element={<LocalLandingPage />} />
            <Route path="/intelligence-artificielle-entreprises" element={<LocalLandingPage />} />
            <Route path="/referencement-seo-international" element={<LocalLandingPage />} />
            <Route path="/en/digital-marketing-agency-africa" element={<LocalLandingPage />} />
            <Route path="/en/branding-agency-africa" element={<LocalLandingPage />} />
            <Route path="/en/strategic-consulting-africa" element={<LocalLandingPage />} />
            <Route path="/en/ai-consulting-africa" element={<LocalLandingPage />} />
            <Route path="/en/video-event-production-africa" element={<LocalLandingPage />} />

            <Route path="/contact" element={<ContactPage />} />

            <Route path="/devis" element={<DevisPage />} />

            <Route path="/faq" element={<FAQPage />} />

            {/* =====================================================
                RESSOURCES & EXPERTISES
            =====================================================

                Nouvelle architecture :
                /ressources
                    ↓
                BlogPage
                    ↓
                /ressources/:slug
                    ↓
                EbookDetailPage
            ===================================================== */}

            <Route
              path="/ressources"
              element={<BlogPage />}
            />

            <Route
              path="/ressources/:slug"
              element={<EbookDetailPage />}
            />

            {/* =====================================================
                ANCIEN SYSTÈME ARTICLES / BLOG
                Conservé pour compatibilité
            ===================================================== */}

            <Route
              path="/article/:articleSlug"
              element={<ArticlePage />}
            />

            <Route
              path="/blog"
              element={<BlogPage />}
            />

            <Route
              path="/blog/:slug"
              element={<BlogDetailPage />}
            />

            {/* =====================================================
                TÉMOIGNAGES CLIENTS
            ===================================================== */}

            <Route
              path="/temoignages/nouveau"
              element={<FormulaireTemoignage />}
            />

            {/* =====================================================
                BOOST MY PUB
            ===================================================== */}

            <Route
              path="/boost-my-pub"
              element={<BoostMyPubPage />}
            />

            <Route
              path="/boost-my-pub/:packSlug"
              element={<BoostMyPubDetailPage />}
            />

            {/* =====================================================
                IA LINK BUSINESS
            ===================================================== */}

            <Route
              path="/ialinkbusiness"
              element={<IAlinkbusiness />}
            />

            <Route
              path="/ialinkbusiness/:serviceTitle"
              element={<IAlinkDetail />}
            />

            <Route
              path="/pack-pub-ia"
              element={<PackPubIA />}
            />

            <Route
              path="/pack-pub-ia/:packSlugia"
              element={<PackpubIADetail />}
            />

            {/* =====================================================
                SERVICES DÉDIÉS
            ===================================================== */}

            <Route
              path="/services/audiovisuel"
              element={<SunuLinkProd />}
            />

            <Route
              path="/services/evenementiel"
              element={<SunuLinkEvents />}
            />

            {/* =====================================================
                RÉALISATIONS
            ===================================================== */}

            <Route
              path="/realisations"
              element={<RealisationsPage />}
            />

            <Route
              path="/realisations/logo-identite"
              element={<LogoIdentitePage />}
            />

            <Route
              path="/realisations/print-affiches"
              element={<AffichesSupportsPage />}
            />

            <Route
              path="/realisations/branding-complet"
              element={<BrandingCompletPage />}
            />

            <Route
              path="/realisations/photo-shooting"
              element={<PhotoShootingPage />}
            />

            <Route
              path="/realisations/design-packaging"
              element={<DesignPackagingPage />}
            />

            <Route
              path="/realisations/video-animation"
              element={<VideoAnimationPage />}
            />

            <Route
              path="/realisations/web-digital"
              element={<WebDigitalPage />}
            />

            {/* =====================================================
                PAGE 404
            ===================================================== */}

            <Route
              path="*"
              element={<NotFound />}
            />
          </Routes>
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
