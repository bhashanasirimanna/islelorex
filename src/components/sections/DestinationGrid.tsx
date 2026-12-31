"use client";

import { IconX } from "@tabler/icons-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowButtons } from "@/components/ui/ArrowButtons";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { centreButton } from "@/lib/scrollCards";

type Item = {
  id: string; image: string; dialogImage: string; filter: string; name: string; text: string; alt: string;
  dialogAlt: string; heading: string; moreLabel: string; paragraphs: string[];
};
type Props = {
  filters: { id: string; label: string }[];
  items: Item[];
  labels: Record<"more" | "filter" | "close" | "previous" | "next", string>;
};

export function DestinationGrid({ filters, items, labels }: Props) {
  const [filter, setFilter] = useState("all");
  const [current, setCurrent] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const visible = filter === "all" ? items : items.filter((item) => item.filter === filter);
  const active = current === null ? null : visible[current];
  const step = (by: number) => setCurrent((index) => ((index ?? 0) + by + visible.length) % visible.length);

  return (
    <div className="flex w-full flex-col gap-[48px] desktop:w-[1263px]">
      {/* Phones and tablets: one line that scrolls sideways to the screen edges. The 4px keeps the focus outline visible. */}
      <Reveal
        role="group" aria-label={labels.filter} onClick={(event) => centreButton(event.target as Element)}
        inner="no-scrollbar -mx-gutter -my-[4px] flex items-center gap-[12px] overflow-x-auto px-gutter py-[4px] md:gap-[17px] xl:m-0 xl:flex-wrap xl:overflow-visible xl:p-0"
      >
        {filters.map(({ id, label }) => (
          <Button key={id} variant={filter === id ? "filterActive" : "filter"} pressed={filter === id} onClick={() => setFilter(id)} className="shrink-0 whitespace-nowrap">{label}</Button>
        ))}
      </Reveal>
      <ul className="grid gap-[24px] md:grid-cols-2 xl:grid-cols-3">
        {visible.map((item, index) => (
          <Reveal as="li" key={item.id} className="h-[482px]" inner="card-hover relative h-full overflow-hidden">
            <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1280px) 405px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-x-0 top-[122.22px] bottom-0 bg-linear-to-b from-[#00000000] to-shade to-[84.95%]" />
            <div className="absolute inset-x-[23.66px] bottom-[23.66px] flex max-w-[357.475px] flex-col items-start gap-[15.771px]">
              <div className="flex flex-col gap-[3.943px]">
                <h3 className="heading-24 text-white">{item.name}</h3>
                <p className="body-16 text-card-text">{item.text}</p>
              </div>
              <Button
                variant="outlineWhite" arrow="up-right" label={item.moreLabel}
                onClick={() => {
                  setCurrent(index);
                  dialog.current?.showModal();
                }}
              >
                {labels.more}
              </Button>
            </div>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialog} aria-labelledby="destination-dialog-title" data-lenis-prevent
        onClose={() => setCurrent(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto max-h-[calc(100dvh-40px)] w-[calc(100%-40px)] max-w-[1151px] overflow-y-auto overscroll-contain bg-white backdrop:bg-shade"
      >
        {active && (
          <div className="relative flex flex-col pb-[32px] xl:min-h-[759px] xl:flex-row">
            <div className="flex shrink-0 flex-col items-center gap-[24px] xl:w-[531px] xl:justify-between">
              <div className="relative h-[260px] w-full md:h-[400px] xl:h-[648px]">
                <Image src={active.dialogImage} alt={active.dialogAlt} fill sizes="(min-width: 1280px) 531px, 100vw" className="object-cover" />
              </div>
              {visible.length > 1 && (
                <ArrowButtons previous={labels.previous} next={labels.next} onPrevious={() => step(-1)} onNext={() => step(1)} />
              )}
            </div>
            <div aria-live="polite" className="flex flex-1 flex-col gap-[16px] px-[20px] pt-[32px] text-center md:px-[48px] xl:pt-[88px]">
              <h2 id="destination-dialog-title" className="heading-32 text-dialog-heading">{active.heading}</h2>
              <div className="body-16 flex flex-col gap-[32px] text-dialog-body">
                {active.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
            <button type="button" aria-label={labels.close} onClick={() => dialog.current?.close()} className="absolute top-[15px] right-[19px] flex size-[66px] items-center justify-center bg-surface text-[#2b2b2b]">
              <IconX size={43} stroke={1.7} aria-hidden />
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
