import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Closing } from "@/components/sections/Closing";
import { DayTours } from "@/components/sections/DayTours";
import { Destinations } from "@/components/sections/Destinations";
import { Experiences } from "@/components/sections/Experiences";
import { GuestStories } from "@/components/sections/GuestStories";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { Intro } from "@/components/sections/Intro";
import { RoundTours } from "@/components/sections/RoundTours";
import { TailorMade } from "@/components/sections/TailorMade";
import { YourWay } from "@/components/sections/YourWay";
import { site } from "@/content/site";
import { routing, type Locale } from "@/i18n/routing";
import { languageAlternates, ogLocales, pageUrl, structuredData } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("meta");
  const title = t("title");
  const description = t("description");
  const image = { url: "/images/og.jpg", width: 1200, height: 630, alt: t("ogAlt") };
  return {
    title,
    description,
    alternates: { canonical: pageUrl(locale), languages: languageAlternates },
    openGraph: {
      type: "website", siteName: site.name, url: pageUrl(locale), title, description, images: [image],
      locale: ogLocales[locale],
      alternateLocale: routing.locales.filter((other) => other !== locale).map((other) => ogLocales[other]),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(locale)).replace(/</g, "\\u003c") }} />
      <Hero />
      <Intro />
      <Highlights />
      <Destinations />
      <DayTours />
      <RoundTours />
      <TailorMade />
      <YourWay />
      <Experiences />
      <GuestStories />
      <Closing />
    </>
  );
}
