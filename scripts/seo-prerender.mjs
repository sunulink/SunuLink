// Après "vite build" : écrit pour chaque page un fichier dist/<route>/index.html
// dont le <head> contient déjà le bon titre, la description, le canonical et
// l'Open Graph. Les robots et les aperçus WhatsApp/LinkedIn/Facebook lisent
// ainsi les bonnes informations sans exécuter le JavaScript.
// Génère aussi dist/sitemap.xml avec toutes les pages indexables.
// Aucune dépendance : Node uniquement.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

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
  ].join("\n    ");
  let html = baseHead.replace(/<\/head>/i, `    ${tags}\n  </head>`);
  // Pages en anglais : langue du document et locale Open Graph.
  if (page.lang === "en") {
    html = html
      .replace(/<html lang="fr">/i, '<html lang="en">')
      .replace(/<meta property="og:locale" content="fr_SN" \/>/i, '<meta property="og:locale" content="en_US" />');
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
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages
    .filter((page) => !page.noindex)
    .map(
      (page) =>
        `  <url>\n    <loc>${site.url}${page.path === "/" ? "/" : page.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${page.priority ?? "0.5"}</priority>\n  </url>`,
    ),
  "</urlset>",
  "",
].join("\n");
writeFileSync(join(dist, "sitemap.xml"), sitemap);

console.log(`SEO : ${pages.length} pages pré-remplies, sitemap.xml à jour.`);
