type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  size?: "48" | "56";
  eyebrowClass?: string;
  titleClass?: string;
  className?: string;
};

export function SectionHeading({
  id, eyebrow, title, size = "48", eyebrowClass = "text-[16px] text-primary-30", titleClass = "text-ink", className = "",
}: Props) {
  return (
    <div className={`flex w-full flex-col gap-[2px] ${className}`}>
      <p className={`font-medium leading-[26px] tracking-[0.5px] uppercase ${eyebrowClass}`}>{eyebrow}</p>
      <h2 id={id} className={`${size === "56" ? "heading-56" : "heading-48"} ${titleClass}`}>{title}</h2>
    </div>
  );
}
