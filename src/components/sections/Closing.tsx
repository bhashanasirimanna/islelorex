import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resolveLink } from "@/lib/links";

export async function Closing() {
  const [t, common, locale] = await Promise.all([getTranslations("closing"), getTranslations("common"), getLocale()]);
  return (
    <section className="py-section">
      <Container className="flex flex-col items-center gap-[10px]">
        <Image src="/decor/leaf-cta.svg" alt="" width={61} height={76} className="h-[76px] w-[60.977px]" />
        <div className="flex max-w-[798px] flex-col items-center gap-[48px] text-center desktop:w-[798px]">
          <div className="flex w-full flex-col gap-[16px]">
            <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
            <p className="body-16 font-medium text-body">{t("text")}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-[12px]">
            <Button href={resolveLink("allPackages", locale)} variant="outlineDark" arrow="right">{common("explorePackages")}</Button>
            <Button href={resolveLink("contact", locale)} variant="primary" arrow="right">{t("cta")}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
