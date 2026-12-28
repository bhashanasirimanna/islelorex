import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "it", "ru"],
  defaultLocale: "en",
  localePrefix: "always",
  // "/" always goes to /en. Visitors are never redirected by location,
  // browser language or cookie.
  localeDetection: false,
  localeCookie: false,
  // hreflang is set in page metadata and the sitemap instead.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
