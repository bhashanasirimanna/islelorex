import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Decor } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resolveLink } from "@/lib/links";

export async function YourWay() {
  const [t, locale] = await Promise.all([getTranslations("yourWay"), getLocale()]);
  return (
    <section className="flex flex-col overflow-hidden bg-green-30 xl:mt-[28.34px] xl:min-h-[724px] xl:flex-row">
      <Reveal kind="photo" className="relative overflow-hidden h-[360px] w-full shrink-0 md:h-[560px] xl:h-auto xl:w-[49.1667%]">
        <Image src="/images/your-way.jpg" alt={t("alt")} fill sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover" />
      </Reveal>
      <div className="flex flex-1 px-gutter py-section xl:justify-end desktop:pl-[48px] desktop:pr-[max(88px,calc((100vw-1440px)/2+88px))]">
        <div className="relative flex w-full max-w-[562px] flex-col items-start justify-between gap-[48px] xl:items-end xl:text-right">
          <Decor src="/decor/leaf-solid.svg" width={491} height={612} style={{ left: -60, top: 28 }} />
          <div className="relative flex w-full flex-col gap-[16px]">
            <SectionHeading eyebrow={t("eyebrow")} title={t("title")} eyebrowClass="text-[16px] text-green-20" titleClass="text-white" />
            <Reveal as="p" className="body-16 font-medium text-white">{t("text")}</Reveal>
          </div>
          <Reveal className="relative" inner="flex"><Button href={resolveLink("about", locale)} variant="white" arrow="right">{t("cta")}</Button></Reveal>
        </div>
      </div>
    </section>
  );
}
