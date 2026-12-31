import type { ReactNode } from "react";
import { Arrow } from "./Icons";
import { SmartLink } from "./SmartLink";

// Figma draws borders inside the 48px box, so bordered buttons use 11/23px
// padding plus a 1px border to give the same 12/24px inset.
const base = "label-16 inline-flex max-w-full items-center justify-center gap-[10px] text-center";
const filled = "px-[24px] py-[12px]";
const outlined = "border px-[23px] py-[11px]";
const variants = {
  white: `${filled} bg-white text-ink`,
  primary: `${filled} bg-primary-30 text-white`,
  navCta: `${outlined} border-nav-cta bg-nav-cta text-white`,
  outlineWhite: `${outlined} border-white text-white`,
  outlineDark: `${outlined} border-ink text-ink`,
  filter: `${outlined} border-green-20 text-ink`,
  filterActive: `${filled} bg-green-30 text-white`,
};

type Common = {
  variant: keyof typeof variants;
  arrow?: "right" | "up-right";
  label?: string;
  className?: string;
  children: ReactNode;
};
type AsLink = Common & { href: string | null };
type AsButton = Common & { onClick: () => void; pressed?: boolean };

export function Button(props: AsLink | AsButton) {
  const { variant, arrow, label, className = "", children } = props;
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <Arrow direction={arrow} />}
    </>
  );
  if ("href" in props) {
    return <SmartLink href={props.href} label={label} className={classes}>{content}</SmartLink>;
  }
  return (
    <button type="button" onClick={props.onClick} aria-pressed={props.pressed} aria-label={label} className={classes}>
      {content}
    </button>
  );
}
