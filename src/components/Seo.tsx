import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";
import seoConfig from "@/seo/seo-config.json";

/**
 * Balises SEO par page (titre, description, canonical, Open Graph, robots).
 * Les valeurs viennent de src/seo/seo-config.json, partagé avec le script
 * scripts/seo-prerender.mjs qui écrit les mêmes balises dans le HTML au build.
 */

type RouteMeta = { title: string; description: string; noindex?: boolean };

const { site, routes, ebooks } = seoConfig as {
  site: {
    name: string;
    url: string;
    image: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  routes: Record<string, RouteMeta>;
  ebooks: {
    pathPrefix: string;
    titleSuffix: string;
    descriptionTemplate: string;
    items: Record<string, string>;
  };
};

// Routes existantes sans fiche dédiée : indexables avec les balises par défaut.
const KNOWN_DYNAMIC = [
  "/blog/:slug",
  "/article/:articleSlug",
  "/boost-my-pub/:packSlug",
  "/ialinkbusiness/:serviceTitle",
  "/pack-pub-ia/:packSlugia",
];

const normalize = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

export const getRouteMeta = (pathname: string): RouteMeta => {
  const path = normalize(pathname);
  if (routes[path]) return routes[path];

  if (path.startsWith(ebooks.pathPrefix)) {
    const slug = path.slice(ebooks.pathPrefix.length);
    const title = ebooks.items[slug];
    if (title) {
      return {
        title: `${title}${ebooks.titleSuffix}`,
        description: ebooks.descriptionTemplate.replace("{title}", title),
      };
    }
  }

  if (KNOWN_DYNAMIC.some((pattern) => matchPath(pattern, path))) {
    return { title: site.defaultTitle, description: site.defaultDescription };
  }

  // Adresse inconnue : page 404, à ne pas indexer.
  return {
    title: `Page introuvable · ${site.name}`,
    description: site.defaultDescription,
    noindex: true,
  };
};

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const path = normalize(pathname);
    const url = `${site.url}${path === "/" ? "/" : path}`;
    const image = `${site.url}${site.image}`;

    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("name", "robots", meta.noindex ? "noindex, follow" : "index, follow");
    setCanonical(url);

    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setMeta("name", "twitter:image", image);
  }, [pathname]);

  return null;
};

export default Seo;
