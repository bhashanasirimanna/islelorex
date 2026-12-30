"use client";

import { IconChevronUp } from "@tabler/icons-react";
import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import { ArrowButtons } from "@/components/ui/ArrowButtons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { scrollCards } from "@/lib/scrollCards";

type Item = { id: string; image: string; title: string; text: string; alt: string; openLabel: string };
type Props = { intro: ReactNode; items: Item[]; labels: Record<"previous" | "next", string> };

export function ExperienceCarousel({ intro, items, labels }: Props) {
  // The card showing its description: the one under the mouse, or the one last tapped or opened by keyboard.
  const [open, setOpen] = useState<string | null>(null);
  const id = useId();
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
            <li
              key={item.id}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpen(item.id); }}
              onPointerLeave={(event) => { if (event.pointerType === "mouse") setOpen(null); }}
              onClick={(event) => {
                // A mouse click keeps the card open. A tap, Enter or Space opens and closes it.
                const mouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
                setOpen(!mouse && open === item.id ? null : item.id);
              }}
              onKeyDown={(event) => { if (event.key === "Escape") setOpen(null); }}
              onBlur={() => setOpen((value) => (value === item.id ? null : value))}
              className="group relative h-[580px] w-[min(487.346px,calc(100vw-2*var(--gutter)))] shrink-0 snap-start overflow-hidden"
            >
              <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 487px, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-x-0 top-[302px] bottom-0 bg-linear-to-b from-[#00000000] to-shade to-[84.95%]" />
              <div className="absolute inset-x-[28.47px] bottom-[28.41px] flex items-end justify-between gap-[12px]">
                <h3 className="heading-32 min-w-0 text-white">{item.title}</h3>
                <button
                  type="button" aria-label={item.openLabel} aria-expanded={open === item.id} aria-controls={`${id}-${item.id}`}
                  className="flex h-[48px] w-[56px] shrink-0 items-center justify-center border border-dashed border-white text-white"
                >
                  <IconChevronUp size={24} stroke={1.25} aria-hidden />
                </button>
              </div>
              <div
                id={`${id}-${item.id}`}
                className={`absolute inset-x-0 bottom-0 flex min-h-[268px] flex-col gap-[4.744px] bg-primary-40 px-[24px] py-[16px] -outline-offset-[6px] outline-white group-has-focus-visible:outline-2 ease-[var(--reveal-ease)] motion-safe:transition-[translate,visibility] motion-safe:duration-600 ${open === item.id ? "" : "invisible translate-y-full"}`}
              >
                <p aria-hidden className="font-heading text-[24px] leading-[38.5064px] tracking-[0.9177px] text-white">{item.title}</p>
                <p className="body-16 text-green-10">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
