"use client";

import { IconStar } from "@tabler/icons-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowButtons } from "@/components/ui/ArrowButtons";
import { Reveal } from "@/components/ui/Reveal";
import { startAutoScroll } from "@/lib/autoScroll";
import { scrollCards } from "@/lib/scrollCards";

type Item = { id: string; name: string; avatar?: string; rating: number; text: string; ratingLabel: string };

export function StoryCarousel({ items, labels }: { items: Item[]; labels: Record<"previous" | "next", string> }) {
  const area = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const auto = useRef<ReturnType<typeof startAutoScroll>>(null);
  const placed = useRef(false);
  // The cards are repeated so the row can move without an end. One set means no automatic movement.
  const [sets, setSets] = useState(1);
  const count = items.length;

  useEffect(() => {
    const row = list.current;
    if (!row) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const card = row.firstElementChild;
      if (!card) return;
      const step = Number.parseFloat(getComputedStyle(card).width) + Number.parseFloat(getComputedStyle(row).columnGap);
      setSets(reduced.matches || count < 3 ? 1 : 1 + Math.ceil(row.clientWidth / (step * count) + 0.5));
    };
    const size = new ResizeObserver(measure);
    size.observe(row);
    reduced.addEventListener("change", measure);
    return () => {
      size.disconnect();
      reduced.removeEventListener("change", measure);
    };
  }, [count]);

  useEffect(() => {
    const row = list.current;
    if (!row || !area.current) return;
    const cards = row.children as HTMLCollectionOf<HTMLElement>;
    const setWidth = sets > 1 ? cards[count].offsetLeft - cards[0].offsetLeft : 0;

    // Figma starts with the middle card centred and part of a card on each side. Phones start at the first card.
    if (!placed.current && window.matchMedia("(min-width: 768px)").matches) {
      const middle = cards[Math.floor(count / 2)];
      const left = middle.offsetLeft - cards[0].offsetLeft + Number.parseFloat(getComputedStyle(row).paddingLeft) + (middle.offsetWidth - row.clientWidth) / 2;
      row.scrollLeft = left < 0 ? left + setWidth : left;
    }
    if (sets === 1) return;
    placed.current = true;
    const running = startAutoScroll(row, area.current, setWidth);
    auto.current = running;
    return () => {
      running.stop();
      auto.current = null;
    };
  }, [sets, count]);

  const move = (by: 1 | -1) => {
    auto.current?.prepare(by);
    scrollCards(list.current, by);
  };

  return (
    <div ref={area} className="relative mt-[48px] flex flex-col items-center gap-[48px]">
      <Reveal kind="row" className="flex w-full flex-col">
        <ul ref={list} tabIndex={0} className={`no-scrollbar flex w-full justify-[safe_center] gap-[24px] overflow-x-auto -my-[var(--reveal-rise)] px-gutter py-[calc(10px+var(--reveal-rise))] ${sets === 1 ? "snap-x" : ""}`}>
          {Array.from({ length: sets }, (_, set) => items.map((item) => (
            <li key={`${set}-${item.id}`} aria-hidden={set > 0 || undefined} className="flex w-[min(405px,calc(100vw-2*var(--gutter)))] shrink-0 snap-center flex-col gap-[21px] bg-green-10 p-[24px]">
              <div className="flex items-end gap-[24px]">
                {item.avatar ? (
                  <Image src={item.avatar} alt="" width={70} height={70} className="size-[70px] shrink-0 rounded-[1000px] object-cover" />
                ) : (
                  <span aria-hidden className="flex size-[70px] shrink-0 items-center justify-center rounded-[1000px] bg-green-20 text-[24px] leading-[32px] font-medium text-ink">
                    {item.name.trim().charAt(0).toUpperCase()}
                  </span>
                )}
                <div className="flex flex-col gap-[5px]">
                  <h3 className="text-[20px] leading-[32px] font-medium tracking-[0.76267px] text-ink">{item.name}</h3>
                  <div role="img" aria-label={item.ratingLabel} className="flex gap-[4px] text-green-30">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <IconStar key={star} size={20} stroke={1.5} fill={star <= item.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                </div>
              </div>
              <blockquote className="body-16 px-[11px] py-[12px] text-body italic">&quot;{item.text}&quot;</blockquote>
            </li>
          )))}
        </ul>
      </Reveal>
      <Reveal><ArrowButtons previous={labels.previous} next={labels.next} onPrevious={() => move(-1)} onNext={() => move(1)} /></Reveal>
    </div>
  );
}
