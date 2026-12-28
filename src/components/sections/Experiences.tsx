import { getTranslations } from "next-intl/server";
import { Decor } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences, openExperience } from "@/content/home";
import { ExperienceCarousel } from "./ExperienceCarousel";

export async function Experiences() {
  const t = await getTranslations("experiences");
  return (
    <section id="experiences" className="relative overflow-hidden py-section">
      <Decor src="/decor/leaf-exp.svg" width={265.968} height={331.512} box={[376.334, 410.204]} rotate={-156.43} style={{ right: -10.3, top: -89 }} className="hidden md:flex" />
      <ExperienceCarousel
        initialOpen={openExperience}
        intro={
          <div className="flex max-w-[680px] flex-col gap-[16px]">
            <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
            <Reveal as="p" className="body-16 font-medium text-body">{t("text")}</Reveal>
          </div>
        }
        items={experiences.map(({ id, image }) => {
          const title = t(`items.${id}.title`);
          return { id, image, title, text: t(`items.${id}.text`), alt: t(`items.${id}.alt`), openLabel: t("open", { title }) };
        })}
        labels={{ previous: t("previous"), next: t("next") }}
      />
    </section>
  );
}
