import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { highlights } from "@/content/home";

/**
 * Size and centre of the turning pattern in each blue panel. In Figma's 717 x 539 panel this gives circles of 717, 540 and 717px.
 * The size follows the panel's width (cqw) or height (cqh), whichever is tighter, so every screen keeps the desktop look.
 */
const corner = "size-[min(100cqw,133cqh)] top-0 -translate-y-[50.9%]";
const pattern = {
  culture: `${corner} left-0 -translate-x-[51.5%]`,
  people: "size-[min(75.3cqw,100cqh)] top-1/2 left-0 -translate-x-[53.9%] -translate-y-1/2",
  nature: `${corner} right-0 translate-x-[52.5%]`,
};
const layout = {
  culture: { row: "xl:flex-row", image: "xl:w-[50.2083%] xl:h-[539px]", text: "" },
  people: { row: "xl:flex-row-reverse", image: "xl:w-[49.9537%] xl:h-[539.5px]", text: "xl:ml-auto" },
  nature: { row: "xl:flex-row", image: "xl:w-[49.9306%] xl:h-[539px]", text: "" },
};

export async function Highlights() {
  const t = await getTranslations("highlights");
  return (
    // Phones and tablets: all photos and blue panels share one height, that of the tallest
    <section className="bg-primary-30 max-xl:grid max-xl:auto-rows-fr">
      {highlights.map(({ id, image }) => (
        <article key={id} className={`max-xl:grid max-xl:grid-rows-[1fr_1fr] xl:flex ${layout[id].row}`}>
          <Reveal kind="photo" className={`relative overflow-hidden min-h-[300px] w-full shrink-0 md:min-h-[480px] xl:min-h-0 ${layout[id].image}`}>
            <Image src={image} alt={t(`${id}.alt`)} fill sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="relative min-w-0 flex-1 overflow-hidden">
            <div aria-hidden className="pointer-events-none absolute inset-0 [container-type:size]">
              <div className={`absolute ${pattern[id]}`}>
                <Image src="/images/circular-pattern.png" alt="" width={540} height={540} sizes="(min-width: 1280px) 717px, 100vw" className="size-full animate-turn opacity-20 motion-reduce:animate-none" />
              </div>
            </div>
            <div className={`relative flex h-full max-w-[648px] flex-col justify-center gap-[24px] px-gutter py-[48px] xl:px-[48px] ${layout[id].text}`}>
              <SectionHeading eyebrow={t(`${id}.eyebrow`)} title={t(`${id}.title`)} eyebrowClass="text-[14px] text-surface" titleClass="text-white" />
              <Reveal as="p" className="body-16 font-medium text-primary-10">{t(`${id}.text`)}</Reveal>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
