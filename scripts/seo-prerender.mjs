// Après "vite build" : écrit pour chaque page un fichier dist/<route>/index.html
// dont le <head> contient déjà le bon titre, la description, le canonical et
// l'Open Graph. Les robots et les aperçus WhatsApp/LinkedIn/Facebook lisent
// ainsi les bonnes informations sans exécuter le JavaScript.
// Génère aussi dist/sitemap.xml avec toutes les pages indexables.
// Aucune dépendance : Node uniquement.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const config = JSON.parse(readFileSync(join(root, "src/seo/seo-config.json"), "utf8"));
const { site, routes, ebooks } = config;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const pages = Object.entries(routes).map(([path, meta]) => ({ path, ...meta }));
for (const [slug, title] of Object.entries(ebooks.items)) {
  pages.push({
    path: `${ebooks.pathPrefix}${slug}`,
    title: `${title}${ebooks.titleSuffix}`,
    description: ebooks.descriptionTemplate.replace("{title}", title),
    priority: "0.5",
  });
}

const template = readFileSync(join(dist, "index.html"), "utf8");

// Rendu serveur (vite build --ssr src/entry-server.tsx --outDir dist-ssr) :
// si le module existe, le contenu de chaque page est écrit dans <div id="root">.
const ssrEntry = join(root, "dist-ssr", "entry-server.js");
let renderApp = null;
if (existsSync(ssrEntry)) {
  try {
    ({ render: renderApp } = await import(pathToFileURL(ssrEntry).href));
  } catch (error) {
    console.warn(`SEO : rendu serveur indisponible (${error.message}). Balises seules.`);
  }
}
const rendered = { ok: 0, failed: [] };

// Paires de pages équivalentes FR/EN (hreflang), déclarées dans seo-config.json.
const alternates = config.alternates ?? [];
const alternatesFor = (path) => alternates.find((pair) => pair.fr === path || pair.en === path);

// Pages de service : reçoivent des données structurées « Service ».
const servicePrefixes = config.servicePages ?? [];
const isServicePage = (path) => servicePrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

const absolute = (path) => `${site.url}${path === "/" ? "/" : path}`;

const jsonLdFor = (page) => {
  if (page.path === "/" || page.noindex) return [];
  const blocks = [];
  const segments = page.path.split("/").filter(Boolean);
  const englishHome = page.lang === "en" && routes["/en"];
  const crumbs = [{ name: englishHome ? "Home" : "Accueil", path: englishHome ? "/en" : "/" }];
  let current = "";
  segments.forEach((segment, index) => {
    current += `/${segment}`;
    if (index === segments.length - 1) {
      crumbs.push({ name: page.title.split(" · ")[0].split(" | ")[0], path: current });
    } else if (routes[current]) {
      crumbs.push({ name: routes[current].title.split(" · ")[0].split(" | ")[0], path: current });
    }
  });
  const uniqueCrumbs = crumbs.filter((crumb, index) => index === 0 || crumb.path !== crumbs[0].path);
  blocks.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: uniqueCrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  });
  if (isServicePage(page.path)) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.title.split(" · ")[0].split(" | ")[0],
      description: page.description,
      url: absolute(page.path),
      inLanguage: page.lang === "en" ? "en" : "fr",
      provider: { "@id": `${site.url}/#organisation` },
      areaServed: [
        { "@type": "Country", name: page.lang === "en" ? "Senegal" : "Sénégal" },
        { "@type": "Place", name: page.lang === "en" ? "West Africa" : "Afrique de l'Ouest" },
        { "@type": "Place", name: page.lang === "en" ? "Africa" : "Afrique" },
      ],
    });
  }
  return blocks;
};

// Retire du modèle les balises que l'on réécrit page par page.
const baseHead = template
  .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
  .replace(/<meta\s+name="description"[^>]*>\s*/i, "")
  .replace(/<meta\s+name="robots"[^>]*>\s*/i, "")
  .replace(/<link\s+rel="canonical"[^>]*>\s*/i, "")
  .replace(/<meta\s+property="og:(title|description|url)"[^>]*>\s*/gi, "")
  .replace(/<meta\s+name="twitter:(title|description)"[^>]*>\s*/gi, "");

const renderPage = (page) => {
  const url = `${site.url}${page.path === "/" ? "/" : page.path}`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${page.noindex ? "noindex, follow" : "index, follow"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ];
  const pair = alternatesFor(page.path);
  if (pair) {
    tags.push(
      `<link rel="alternate" hreflang="fr" href="${absolute(pair.fr)}" />`,
      `<link rel="alternate" hreflang="en" href="${absolute(pair.en)}" />`,
      `<link rel="alternate" hreflang="x-default" href="${absolute(pair.fr)}" />`,
    );
  }
  for (const block of jsonLdFor(page)) {
    tags.push(`<script type="application/ld+json">${JSON.stringify(block).replace(/</g, "\\u003c")}</script>`);
  }
  let html = baseHead.replace(/<\/head>/i, `    ${tags.join("\n    ")}\n  </head>`);
  // Pages en anglais : langue du document et locale Open Graph.
  if (page.lang === "en") {
    html = html
      .replace(/<html lang="fr">/i, '<html lang="en">')
      .replace(/<meta property="og:locale" content="fr_SN" \/>/i, '<meta property="og:locale" content="en_US" />');
  }
  if (renderApp && !page.noindex) {
    try {
      const body = renderApp(page.path);
      if (body && body.length > 0) {
        html = html.replace(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
        rendered.ok += 1;
      }
    } catch (error) {
      rendered.failed.push(`${page.path} (${error.message})`);
    }
  }
  return html;
};

for (const page of pages) {
  const html = renderPage(page);
  const file =
    page.path === "/" ? join(dist, "index.html") : join(dist, page.path.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// Page 404 (servie par Vercel pour les adresses inconnues).
writeFileSync(
  join(dist, "404.html"),
  renderPage({
    path: "/404",
    title: `Page introuvable · ${site.name}`,
    description: site.defaultDescription,
    noindex: true,
  }),
);

const today = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...pages
    .filter((page) => !page.noindex)
    .map(
      (page) => {
        const pair = alternatesFor(page.path);
        const links = pair
          ? `\n    <xhtml:link rel="alternate" hreflang="fr" href="${absolute(pair.fr)}" />\n    <xhtml:link rel="alternate" hreflang="en" href="${absolute(pair.en)}" />\n    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(pair.fr)}" />`
          : "";
        return `  <url>\n    <loc>${absolute(page.path)}</loc>${links}\n    <lastmod>${today}</lastmod>\n    <priority>${page.priority ?? "0.5"}</priority>\n  </url>`;
      },
    ),
  "</urlset>",
  "",
].join("\n");
writeFileSync(join(dist, "sitemap.xml"), sitemap);

console.log(`SEO : ${pages.length} pages pré-remplies, sitemap.xml à jour.`);
console.log(`SEO : contenu pré-rendu pour ${rendered.ok} pages.`);
if (rendered.failed.length) {
  console.warn(`SEO : rendu impossible pour ${rendered.failed.length} pages :\n  ${rendered.failed.join("\n  ")}`);
}
