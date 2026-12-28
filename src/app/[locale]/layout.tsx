import type { Metadata, Viewport } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { dmSans, forum, inter, presque } from "@/lib/fonts";
import { motionVars } from "@/lib/motion";
import "../globals.css";

export const metadata: Metadata = { metadataBase: new URL(site.url), applicationName: site.name };
export const viewport: Viewport = { themeColor: "#011e23" };

export const dynamicParams = false;
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children }: { children: ReactNode }) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("common")]);
  return (
    <html lang={locale} className={`${presque.variable} ${forum.variable} ${inter.variable} ${dmSans.variable} antialiased`} style={motionVars}>
      <body>
        <a href="#main" className="label-16 fixed top-[8px] left-[8px] z-[60] -translate-y-[80px] bg-white px-[24px] py-[12px] text-ink focus:translate-y-0">{t("skip")}</a>
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
