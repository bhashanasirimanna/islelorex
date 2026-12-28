import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resolveLink } from "@/lib/links";

export async function TailorMade() {
  const [t, locale] = await Promise.all([getTranslations("tailorMade"), getLocale()]);
  return (
    <section id="tailor-made" className="py-section">
      <Container>
        <div className="mx-auto flex max-w-[646px] flex-col items-center gap-[48px] text-center">
          <div className="flex w-full flex-col gap-[16px]">
            <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
            <Reveal as="p" className="body-16 font-medium text-body">{t("text")}</Reveal>
          </div>
          <Reveal inner="flex"><Button href={resolveLink("tailorMadeForm", locale)} variant="primary" arrow="right">{t("cta")}</Button></Reveal>
        </div>
      </Container>
    </section>
  );
}
