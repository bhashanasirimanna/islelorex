import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroImage, heroVideo } from "@/content/home";
import { resolveLink } from "@/lib/links";
import { HeroVideo } from "./HeroVideo";

/** Phone button from Figma (181:1689): 33px high. The invisible edge makes it easier to tap. */
const phoneButton =
  "max-md:relative max-md:h-[33.264px] max-md:px-[16.264px] max-md:py-0 max-md:text-[14px] max-md:leading-[16.264px] max-md:tracking-[0.3388px] max-md:before:absolute max-md:before:-inset-y-[5px] max-md:before:inset-x-0";

export async function Hero() {
  const [t, locale] = await Promise.all([getTranslations("hero"), getLocale()]);
  return (
    // On phones the space above and below the content keeps Figma's 228 : 155 share on every screen height
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-shade text-white max-md:before:min-h-[100px] max-md:before:grow-[228] max-md:after:min-h-[43px] max-md:after:grow-[155] md:pt-[120px] md:pb-[80px] xl:pb-[113px]">
      {heroVideo ? (
        <HeroVideo files={heroVideo} photo={<Image src={heroImage} alt={t("alt")} fill sizes="100vw" className="object-cover object-top" />} />
      ) : (
        <Image src={heroImage} alt={t("alt")} fill preload fetchPriority="high" sizes="100vw" className="object-cover object-top" />
      )}
      <div aria-hidden className="absolute inset-x-0 -top-[3px] bottom-0 bg-linear-to-t from-shade to-[#0000006d] md:to-[#00000000]" />
      <Container className="max-md:px-[24px] desktop:pl-[92px]">
        <Image src="/decor/leaf-hero.svg" alt="" width={30} height={38} loading="eager" className="mx-auto mb-[17px] h-[38px] w-[30px] translate-x-[8.5px] md:hidden" />
        <div className="flex max-w-[509.09px] flex-col gap-[36px] max-md:mx-auto max-md:items-center max-md:text-center md:gap-[32px]">
          <div className="flex flex-col gap-[10.843px] md:gap-[16px]">
            {/* In the message files, <phone> marks the line break on phones and <wide> the one on tablets and desktop */}
            <h1 className="heading-hero whitespace-nowrap max-md:tracking-[0.2865px]">{t.rich("title", { phone: () => <br className="md:hidden" />, wide: () => <br className="max-md:hidden" /> })}</h1>
            <p className="text-[14px] leading-[16.264px] tracking-[0.3388px] md:text-[20px] md:leading-[24px] md:tracking-[0.5px]">{t("subtitle")}</p>
          </div>
          {/* Equal widths: stacked on phones, side by side on tablets. Figma's own widths on desktop. */}
          <div className="grid w-fit gap-[10.843px] md:w-max md:gap-[16px] md:grid-cols-2 xl:flex xl:items-center">
            <Button href={resolveLink("tailorMade", locale)} variant="white" className={phoneButton}>{t("plan")}</Button>
            <Button href={resolveLink("dayTours", locale)} variant="outlineWhite" className={`${phoneButton} max-md:border-[0.678px]`}>{t("explore")}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
