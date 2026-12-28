import { Arrow } from "./Icons";

type Props = {
  previous: string;
  next: string;
  onPrevious: () => void;
  onNext: () => void;
  color?: string;
  className?: string;
};

export function ArrowButtons({ previous, next, onPrevious, onNext, color = "bg-surface", className = "" }: Props) {
  const button = `flex h-[48px] w-[56px] shrink-0 items-center justify-center px-[16px] py-[12px] text-ink ${color}`;
  return (
    <div className={`flex items-center gap-[12px] ${className}`}>
      <button type="button" aria-label={previous} onClick={onPrevious} className={button}><Arrow direction="left" /></button>
      <button type="button" aria-label={next} onClick={onNext} className={button}><Arrow /></button>
    </div>
  );
}
