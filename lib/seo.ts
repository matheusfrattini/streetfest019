/** URL pública do site, incluindo o caminho do repositório quando aplicável. */
const configurada = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const padraoPages = process.env.DEPLOY_TARGET === "pages"
  ? "https://matheusfrattini.github.io/streetfest019"
  : undefined;

export const siteUrl = (configurada || padraoPages)?.replace(/\/+$/, "");

export function urlPublica(caminho = "") {
  return siteUrl ? `${siteUrl}/${caminho.replace(/^\/+|\/+$/g, "")}${caminho ? "/" : ""}` : undefined;
}
