import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Decor } from "@/components/ui/Decor";
import { Arrow } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartLink } from "@/components/ui/SmartLink";
import { destinationFilters, destinations } from "@/content/home";
import { resolveLink } from "@/lib/links";
import { DestinationGrid } from "./DestinationGrid";

export async function Destinations() {
  const [t, locale] = await Promise.all([getTranslations("destinations"), getLocale()]);
  return (
    <section id="destinations" className="relative overflow-hidden bg-white py-section">
      <Decor src="/decor/leaf-outline.svg" width={439.4} height={541.6} box={[663.59, 698.8]} rotate={148.21} flip style={{ right: -43.6, top: -141 }} className="hidden md:flex" />
      <Container className="flex flex-col items-center gap-[48px]">
        <div className="flex w-full flex-col items-start justify-between gap-[24px] md:flex-row md:items-end desktop:w-[1263px]">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} className="max-w-[562px]" />
          <Reveal className="shrink-0" inner="flex"><Button href={resolveLink("allDestinations", locale)} variant="primary" arrow="right">{t("all")}</Button></Reveal>
        </div>
        <DestinationGrid
          filters={[{ id: "all", label: t("filters.all") }, ...destinationFilters.map((id) => ({ id, label: t(`filters.${id}`) }))]}
          items={destinations.map(({ id, image, dialogImage, filter }) => ({
            id, image, dialogImage, filter,
            name: t(`items.${id}.name`),
            text: t(`items.${id}.text`),
            alt: t(`items.${id}.alt`),
            dialogAlt: t.has(`items.${id}.dialogAlt`) ? t(`items.${id}.dialogAlt`) : t(`items.${id}.alt`),
            heading: t("about", { name: t(`items.${id}.name`) }),
            moreLabel: t("moreLabel", { name: t(`items.${id}.name`) }),
            paragraphs: [t(`items.${id}.p1`), t(`items.${id}.p2`)],
          }))}
          labels={{ more: t("more"), filter: t("filterLabel"), close: t("close"), previous: t("previous"), next: t("next") }}
        />
        <Reveal><SmartLink href={resolveLink("allDestinations", locale)} className="label-16 flex items-center gap-[13px] text-ink">
          <span className="flex h-[48px] w-[56px] items-center justify-center bg-surface"><Arrow direction="down" /></span>
          {t("exploreMore")}
        </SmartLink></Reveal>
      </Container>
    </section>
  );
}
