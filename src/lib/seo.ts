import { site, socialLinks } from "@/content/site";
import { routing, type Locale } from "@/i18n/routing";

export const pageUrl = (locale: string) => `${site.url}/${locale}`;

export const languageAlternates = {
  ...Object.fromEntries(routing.locales.map((locale) => [locale, pageUrl(locale)])),
  "x-default": pageUrl(routing.defaultLocale),
};

export const ogLocales: Record<Locale, string> = { en: "en_US", it: "it_IT", ru: "ru_RU" };

/** Confirmed facts only. Contact details, prices and ratings are left out on purpose. */
export function structuredData(locale: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}${site.logo}`,
        ...(socialLinks.length > 0 && { sameAs: socialLinks.map((link) => link.href) }),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: pageUrl(locale),
        inLanguage: locale,
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };
}
