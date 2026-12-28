import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dayTours } from "@/content/home";
import { resolveLink } from "@/lib/links";
import { TourShowcase } from "./TourShowcase";

export async function DayTours() {
  const [t, common, locale] = await Promise.all([getTranslations("dayTours"), getTranslations("common"), getLocale()]);
  return (
    <section id="day-tours" className="relative overflow-hidden bg-green-30 py-section">
      <div aria-hidden className="absolute inset-x-0 top-[9px] bottom-0 opacity-17">
        <Image src="/images/day-tours-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <Container>
        <TourShowcase
          theme="green"
          intro={
            <div className="flex w-full flex-col items-start gap-[32px] xl:gap-[48px]">
              <div className="flex flex-col gap-[16px]">
                <SectionHeading eyebrow={t("eyebrow")} title={t("title")} size="56" eyebrowClass="text-[16px] text-white" titleClass="text-white" />
                <Reveal as="p" className="body-18 font-medium text-green-10">{t("text")}</Reveal>
              </div>
              <Reveal inner="flex"><Button href={resolveLink("allDayTours", locale)} variant="white" arrow="right">{common("explorePackages")}</Button></Reveal>
            </div>
          }
          tours={dayTours.map(({ id, image, popular = false }) => {
            const title = t(`items.${id}.title`);
            return {
              id, image, popular, title, place: t(`items.${id}.place`), text: t(`items.${id}.text`), alt: t(`items.${id}.alt`),
              viewLabel: common("viewTourLabel", { title }), href: resolveLink("tourDetails", locale),
            };
          })}
          labels={{ popular: common("popular"), view: common("viewTour"), previous: t("previous"), next: t("next") }}
        />
      </Container>
    </section>
  );
}
