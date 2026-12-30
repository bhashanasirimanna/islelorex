import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroImage, heroVideo } from "@/content/home";
import { resolveLink } from "@/lib/links";
import { HeroVideo } from "./HeroVideo";

/** Borrowed YouTube video for `npm run dev` only, until heroVideo has our own files. */
async function getPreview() {
  if (heroVideo === null && process.env.NODE_ENV === "development") {
    return (await import("./HeroVideoPreview")).HeroVideoPreview;
  }
  return null;
}

export async function Hero() {
  const Preview = await getPreview();
  const [t, locale] = await Promise.all([getTranslations("hero"), getLocale()]);
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-[120px] pb-[56px] text-white md:pb-[80px] xl:pb-[113px]">
      {/* <Image src={heroImage} alt={t("alt")} fill preload fetchPriority="high" sizes="100vw" className="object-cover object-top" /> */}
      {heroVideo && <HeroVideo files={heroVideo} labels={{ play: t("playVideo"), pause: t("pauseVideo") }} />}
      {Preview && <Preview />}
      <div aria-hidden className="absolute inset-x-0 -top-[3px] bottom-0 bg-linear-to-t from-shade to-[#00000000]" />
      <Container className="desktop:pl-[92px]">
        <div className="flex max-w-[509.09px] flex-col gap-[32px]">
          <div className="flex flex-col gap-[16px]">
            <h1 className="heading-hero">{t("title")}</h1>
            <p className="text-[20px] leading-[24px] tracking-[0.5px]">{t("subtitle")}</p>
          </div>
          <div className="flex flex-wrap items-center gap-[16px] xl:w-max">
            <Button href={resolveLink("tailorMade", locale)} variant="white">{t("plan")}</Button>
            <Button href={resolveLink("dayTours", locale)} variant="outlineWhite">{t("explore")}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
