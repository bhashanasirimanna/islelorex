import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languageAlternates, pageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({ url: pageUrl(locale), alternates: { languages: languageAlternates } }));
}
