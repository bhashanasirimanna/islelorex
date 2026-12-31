"use client";

import { IconMapPinHeart } from "@tabler/icons-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ArrowButtons } from "@/components/ui/ArrowButtons";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export type TourCard = {
  id: string; title: string; text: string; image: string; alt: string; popular: boolean;
  viewLabel: string; href: string | null; place?: string; duration?: [string, string];
};
type Props = {
  theme: "green" | "blue";
  intro: ReactNode;
  tours: TourCard[];
  labels: Record<"popular" | "view" | "previous" | "next", string>;
};

const themes = {
  green: { row: "xl:flex-row", intro: "", ring: "shadow-[0_0_0_10px_var(--color-green-20)]", arrows: "bg-green-10", badge: "left-[11.38px] top-[13.91px] bg-white text-green-30" },
  blue: { row: "xl:flex-row-reverse", intro: "xl:items-end", ring: "shadow-[0_0_0_10px_var(--color-primary-20)]", arrows: "bg-primary-10", badge: "right-[23.54px] top-[17.19px] bg-primary-10 text-primary-40" },
};

function Card({ tour, featured, theme, labels }: { tour: TourCard; featured?: boolean } & Pick<Props, "theme" | "labels">) {
  const large = featured && tour.duration;
  return (
    <article className={`card-hover flex h-full w-full flex-col bg-white ${featured ? `${themes[theme].ring} xl:w-[511px]` : ""}`}>
      <div className={`relative w-full shrink-0 overflow-hidden ${featured ? "h-[360px] md:h-[493.037px]" : "h-[320px] md:h-[410px]"}`}>
        <Image
          src={tour.image} alt={tour.alt} fill className="object-cover"
          sizes={featured ? "(min-width: 1280px) 511px, 100vw" : "(min-width: 1280px) 405px, (min-width: 768px) 50vw, 100vw"}
        />
        {featured && tour.popular && (
          <p className={`absolute px-[20.227px] py-[10.114px] text-[20.2272px] leading-[30.3407px] font-medium tracking-[0.6321px] ${themes[theme].badge}`}>{labels.popular}</p>
        )}
      </div>
      <div className="flex flex-1 flex-col items-start justify-between gap-[24px] p-[24px]">
        <div className="flex w-full flex-col gap-[3.943px]">
          <h3
            title={featured ? undefined : tour.title}
            className={large ? "text-[24px] leading-[32px] tracking-[0.76267px] text-ink md:text-[30.3407px] md:leading-[40.4543px] md:tracking-[0.96417px]" : `text-[24px] leading-[32px] tracking-[0.76267px] text-ink ${featured ? "" : "truncate"}`}
          >
            {tour.title}
          </h3>
          {tour.place && (
            <p className={`flex items-center gap-[10px] text-[18px] leading-[36px] tracking-[0.5px] text-body ${featured ? "font-medium" : ""}`}>
              <IconMapPinHeart size={24} stroke={1.5} aria-hidden className="shrink-0 text-green-20" />
              {tour.place}
            </p>
          )}
          {tour.duration && (
            <p className={large ? "mt-[1.041px] text-[18px] leading-[36px] tracking-[0.5px] whitespace-pre text-body md:text-[22.7556px] md:leading-[45.5111px] md:tracking-[0.6321px]" : "text-[18px] leading-[36px] font-medium tracking-[0.5px] whitespace-pre text-primary-30"}>
              {tour.duration[0]}{"  "}<span aria-hidden className={large ? "" : "text-line"}>|</span>{"  "}{tour.duration[1]}
            </p>
          )}
          <p className="body-16 line-clamp-2 text-body">{tour.text}</p>
        </div>
        <Button href={tour.href} variant="outlineDark" arrow="right" label={tour.viewLabel}>{labels.view}</Button>
      </div>
    </article>
  );
}

/** The arrows move the next or previous tour into the featured card. */
export function TourShowcase({ theme, intro, tours, labels }: Props) {
  const [start, setStart] = useState(0);
  const ordered = tours.map((_, index) => tours[(start + index) % tours.length]);
  const step = (by: number) => setStart((value) => (value + by + tours.length) % tours.length);
  const [featured, ...others] = ordered;
  const { row, intro: introClass, arrows } = themes[theme];

  return (
    <div className="flex flex-col gap-[38px]">
      <div className={`flex flex-col gap-[38px] xl:justify-between ${row}`}>
        <div className={`flex w-full max-w-[568px] flex-col justify-between gap-[32px] ${theme === "blue" ? "xl:ml-0" : ""} ${introClass}`}>
          {intro}
          {/* Phones and tablets list every card below, so the arrows are for desktop only */}
          <Reveal className="hidden xl:block"><ArrowButtons previous={labels.previous} next={labels.next} onPrevious={() => step(-1)} onNext={() => step(1)} color={arrows} /></Reveal>
        </div>
        <Reveal aria-live="polite" className="xl:shrink-0" inner="h-full">
          <Card key={featured.id} tour={featured} featured theme={theme} labels={labels} />
        </Reveal>
      </div>
      <ul className="grid gap-[24px] md:grid-cols-2 xl:grid-cols-3 desktop:w-[1269px] desktop:gap-[27px]">
        {others.map((tour) => (
          <Reveal as="li" key={tour.id} className="min-w-0" inner="h-full"><Card tour={tour} theme={theme} labels={labels} /></Reveal>
        ))}
      </ul>
    </div>
  );
}
