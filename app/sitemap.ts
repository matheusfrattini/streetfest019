import type { MetadataRoute } from "next";
import { urlPublica } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "quem-somos", "eventos", "tag", "contato"]
    .map((caminho) => urlPublica(caminho))
    .filter((url): url is string => Boolean(url))
    .map((url) => ({ url }));
}
