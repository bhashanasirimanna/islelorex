"use client";

import { IconChevronUp } from "@tabler/icons-react";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { ArrowButtons } from "@/components/ui/ArrowButtons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { scrollCards } from "@/lib/scrollCards";

type Item = { id: string; image: string; title: string; text: string; alt: string; openLabel: string };
type Props = { initialOpen: string; intro: ReactNode; items: Item[]; labels: Record<"previous" | "next", string> };

export function ExperienceCarousel({ initialOpen, intro, items, labels }: Props) {
  const [open, setOpen] = useState(initialOpen);
  const list = useRef<HTMLUListElement>(null);

  return (
    <div className="relative flex flex-col gap-[48px]">
      <Container className="flex flex-col justify-between gap-[24px] md:flex-row md:items-end">
        {intro}
        <Reveal className="shrink-0"><ArrowButtons previous={labels.previous} next={labels.next} onPrevious={() => scrollCards(list.current, -1)} onNext={() => scrollCards(list.current, 1)} /></Reveal>
      </Container>
      {/* The space above and below gives the cards room to move. */}
      <Reveal kind="row" className="flex w-full flex-col">
        <ul ref={list} className="-my-[var(--reveal-rise)] py-[var(--reveal-rise)] no-scrollbar relative flex snap-x scroll-px-[max(var(--gutter),calc((100vw-1440px)/2+var(--gutter)))] gap-[24px] overflow-x-auto px-[max(var(--gutter),calc((100vw-1440px)/2+var(--gutter)))]">
          {items.map((item) => (
            <li key={item.id} className="relative h-[580px] w-[min(487.346px,calc(100vw-2*var(--gutter)))] shrink-0 snap-start overflow-hidden">
              <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 487px, 100vw" className="object-cover" />
              {open === item.id ? (
                <div className="absolute inset-x-0 bottom-0 flex min-h-[268px] flex-col gap-[4.744px] bg-primary-40 px-[24px] py-[16px]">
                  <h3
                    tabIndex={-1}
                    ref={(node) => {
                      // Keep keyboard focus here after the opening button disappears.
                      if (node && list.current?.dataset.focus === item.id) node.focus({ preventScroll: true });
                    }}
                    className="font-heading text-[24px] leading-[38.5064px] tracking-[0.9177px] text-white"
                  >
                    {item.title}
                  </h3>
                  <p className="body-16 text-green-10">{item.text}</p>
                </div>
              ) : (
                <>
                  <div aria-hidden className="absolute inset-x-0 top-[302px] bottom-0 bg-linear-to-b from-[#00000000] to-shade to-[84.95%]" />
                  <div className="absolute inset-x-[28.47px] bottom-[28.41px] flex items-end justify-between gap-[12px]">
                    <h3 className="heading-32 min-w-0 text-white">{item.title}</h3>
                    <button
                      type="button" aria-label={item.openLabel}
                      onClick={() => {
                        if (list.current) list.current.dataset.focus = item.id;
                        setOpen(item.id);
                      }}
                      className="flex h-[48px] w-[56px] shrink-0 items-center justify-center border border-dashed border-white text-white"
                    >
                      <IconChevronUp size={24} stroke={1.25} aria-hidden />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
