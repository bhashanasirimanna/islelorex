import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { roundTours } from "@/content/home";
import { resolveLink } from "@/lib/links";
import { TourShowcase } from "./TourShowcase";

export async function RoundTours() {
  const [t, common, locale] = await Promise.all([getTranslations("roundTours"), getTranslations("common"), getLocale()]);
  return (
    <section id="round-tours" className="relative overflow-hidden bg-primary-30 py-section">
      <Image src="/images/round-tours-bg.jpg" alt="" fill sizes="100vw" className="object-cover opacity-13" />
      <Container>
        <TourShowcase
          theme="blue"
          intro={
            <div className="flex w-full flex-col items-start gap-[32px] xl:items-end xl:gap-[48px] xl:text-right">
              <div className="flex w-full flex-col gap-[16px]">
                <SectionHeading eyebrow={t("eyebrow")} title={t("title")} size="56" eyebrowClass="text-[16px] text-white" titleClass="text-white" />
                <Reveal as="p" className="body-18 font-medium text-primary-10">{t("text")}</Reveal>
              </div>
              <Reveal inner="flex"><Button href={resolveLink("allRoundTours", locale)} variant="white" arrow="right">{common("explorePackages")}</Button></Reveal>
            </div>
          }
          tours={roundTours.map(({ id, image, popular = false, duration }) => {
            const title = t(`items.${id}.title`);
            return {
              id, image, popular, title, text: t(`items.${id}.text`), alt: t(`items.${id}.alt`),
              duration: [t("nights", { count: duration.nights }), t("days", { count: duration.days })],
              viewLabel: common("viewTourLabel", { title }), href: resolveLink("tourDetails", locale),
            };
          })}
          labels={{ popular: common("popular"), view: common("viewTour"), previous: t("previous"), next: t("next") }}
        />
      </Container>
    </section>
  );
}
