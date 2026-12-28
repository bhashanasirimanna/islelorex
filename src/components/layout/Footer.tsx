import {
  IconBrandFacebookFilled, IconBrandInstagram, IconBrandWhatsapp, IconMail, IconMapPin, IconPhone,
} from "@tabler/icons-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { SmartLink } from "@/components/ui/SmartLink";
import { SriLankaTime } from "./SriLankaTime";
import { contact, socialLinks } from "@/content/site";
import type { LinkKey } from "@/content/links";
import { resolveLink } from "@/lib/links";

const socialIcons = { instagram: IconBrandInstagram, facebook: IconBrandFacebookFilled, whatsapp: IconBrandWhatsapp };

export async function Footer() {
  const locale = await getLocale();
  const [t, nav, common] = await Promise.all([getTranslations("footer"), getTranslations("nav"), getTranslations("common")]);

  const columns: { title: string; width: string; links: [string, LinkKey][] }[] = [
    { title: t("quickLinks"), width: "md:w-[164px]", links: [[t("home"), "home"], [t("about"), "about"], [t("destinations"), "destinations"], [t("contact"), "contact"]] },
    { title: t("packages"), width: "md:w-[260px]", links: [[nav("tailorMade"), "tailorMade"], [nav("roundTours"), "roundTours"], [nav("dayTours"), "dayTours"]] },
  ];
  const details = [
    { icon: IconMapPin, text: contact.address },
    { icon: IconPhone, text: contact.phone },
    { icon: IconMail, text: contact.email },
  ].filter((detail) => detail.text);

  return (
    <footer className="relative flex flex-col justify-between overflow-hidden bg-footer text-white xl:h-[699px]">
      <Image src="/images/footer-bg.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-[48px] px-gutter pt-section pb-[64px] xl:flex-row xl:gap-0">
        <div className="flex flex-col gap-[32px] xl:w-[470px]">
          <SmartLink href={resolveLink("home", locale)} label={common("homeLabel")} className="relative block h-[87.56px] w-[201px]">
            <Image src="/brand/footer-logo.svg" alt="" width={201} height={95} className="absolute bottom-0 left-0 h-[94.77px] w-full max-w-none" />
          </SmartLink>
          {details.length > 0 && (
            <ul className="flex flex-col gap-[16px]">
              {details.map(({ icon: Icon, text }) => (
                <li key={text} className="body-16 flex items-center gap-[19px]">
                  <Icon size={24} stroke={1.25} aria-hidden className="shrink-0" />
                  <span className="max-w-[283px]">{text}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-[45px] sm:flex-row">
          {columns.map((column) => (
            <div key={column.title} className={`flex flex-col gap-[31px] ${column.width}`}>
              <h2 className="-my-[6.18px] font-heading text-[18px] leading-[36px] tracking-[0.5px]">{column.title}</h2>
              <ul>
                {column.links.map(([label, key]) => (
                  <li key={key}>
                    <SmartLink href={resolveLink(key, locale)} className="body-16 inline-block text-primary-10">{label}</SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {socialLinks.length > 0 && (
          <ul className="flex gap-[24px] xl:ml-auto">
            {socialLinks.map(({ network, href }) => {
              const Icon = socialIcons[network];
              return <li key={network}><a href={href} aria-label={network}><Icon size={24} stroke={1.5} aria-hidden /></a></li>;
            })}
          </ul>
        )}
      </div>
      <div className="relative border-t border-[#ffffff91]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-[24px] px-gutter py-[32px] font-footer">
          <p className="flex flex-col gap-[2px]">
            <span className="text-[24px] leading-[28px] font-semibold"><SriLankaTime locale={locale} /></span>
            <span className="-my-[1.7085px] text-[16px] leading-[24px] text-footer-muted">{t("time")}</span>
          </p>
          <p className="flex flex-wrap items-center gap-x-[12px] text-[14px] leading-[24px] font-light">
            <SmartLink href={resolveLink("terms", locale)}>{t("terms")}</SmartLink>
            <span aria-hidden className="text-[16px] font-normal">|</span>
            <SmartLink href={resolveLink("privacy", locale)}>{t("privacy")}</SmartLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
