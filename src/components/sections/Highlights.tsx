import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Decor } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { highlights } from "@/content/home";

const mandala = { width: 717, height: 349 };
const decor = {
  culture: <Decor src="/decor/mandala1.svg" {...mandala} box={[713.685, 781.147]} rotate={-52.45} flip style={{ left: -229, top: -291 }} />,
  people: <Decor src="/decor/mandala2.svg" width={540} height={263} box={[263, 540]} rotate={90} style={{ left: -14, top: 0 }} />,
  nature: <Decor src="/decor/mandala1.svg" {...mandala} box={[712.864, 781.514]} rotate={-127.42} style={{ right: -236, top: -291.5 }} />,
};
const layout = {
  culture: { row: "xl:flex-row", image: "xl:w-[50.2083%] xl:h-[539px]", text: "" },
  people: { row: "xl:flex-row-reverse", image: "xl:w-[49.9537%] xl:h-[539.5px]", text: "xl:ml-auto" },
  nature: { row: "xl:flex-row", image: "xl:w-[49.9306%] xl:h-[539px]", text: "" },
};

export async function Highlights() {
  const t = await getTranslations("highlights");
  return (
    <section className="bg-primary-30">
      {highlights.map(({ id, image }) => (
        <article key={id} className={`flex flex-col ${layout[id].row}`}>
          <Reveal kind="photo" className={`relative overflow-hidden h-[300px] w-full shrink-0 md:h-[480px] ${layout[id].image}`}>
            <Image src={image} alt={t(`${id}.alt`)} fill sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="relative min-w-0 flex-1 overflow-hidden">
            {decor[id]}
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
