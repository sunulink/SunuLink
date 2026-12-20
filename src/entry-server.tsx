// Rendu côté serveur utilisé uniquement au build (scripts/seo-prerender.mjs) :
// produit le HTML de chaque page pour que Google, Bing et les robots d'IA
// lisent le contenu sans exécuter le JavaScript.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export function render(url: string): string {
  return renderToString(<App router={StaticRouter as never} routerProps={{ location: url }} />);
}
