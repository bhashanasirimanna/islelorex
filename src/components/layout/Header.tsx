import { getLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { resolveLink } from "@/lib/links";
import { HeaderClient } from "./HeaderClient";

const languageNames = { en: "English", it: "Italiano", ru: "Русский" };

export async function Header() {
  const locale = await getLocale();
  const [t, common] = await Promise.all([getTranslations("nav"), getTranslations("common")]);
  const to = (key: Parameters<typeof resolveLink>[0]) => resolveLink(key, locale);

  return (
    <HeaderClient
      locale={locale}
      languages={routing.locales.map((code) => ({ code, name: languageNames[code] }))}
      links={{
        home: { label: t("home"), href: to("home") },
        about: { label: t("about"), href: to("about") },
        destination: { label: t("destination"), href: to("destinations") },
        contacts: { label: t("contacts"), href: to("contact") },
        inquire: { label: t("inquire"), href: to("inquire") },
      }}
      tours={[
        { label: t("dayTours"), href: to("dayTours") },
        { label: t("roundTours"), href: to("roundTours") },
        { label: t("tailorMade"), href: to("tailorMade") },
      ]}
      labels={{
        menu: t("label"), tours: t("tours"), open: t("openMenu"), close: t("closeMenu"),
        language: t("language"), logo: common("homeLabel"),
        soundOn: t("soundOn"), soundOff: t("soundOff"),
      }}
    />
  );
}
