import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mapImage } from "@/content/home";

export async function Intro() {
  const t = await getTranslations("intro");
  return (
    <section className="py-section">
      <Container className="flex flex-col items-center justify-center gap-[48px] xl:flex-row">
        <Reveal className="w-full max-w-[546px] xl:w-[546px] xl:shrink-0">
          <Image src={mapImage} alt={t("mapAlt")} width={1512} height={1512} sizes="(min-width: 640px) 546px, 100vw" className="aspect-square w-full object-cover" />
        </Reveal>
        <div className="flex w-full max-w-[562px] flex-col items-center gap-[24px] text-center desktop:-mx-[20.5px] desktop:w-[562px]">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
          <div className="body-16 flex max-w-[480px] flex-col gap-[32px] font-medium text-body">
            <Reveal as="p">{t("p1")}</Reveal>
            <Reveal as="p">{t("p2")}</Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
