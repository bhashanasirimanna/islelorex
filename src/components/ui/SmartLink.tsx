import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  /** null: the page does not exist yet, so the link is shown but inactive */
  href: string | null;
  className?: string;
  label?: string;
  current?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

export function SmartLink({ href, className = "", label, current, onClick, children }: Props) {
  if (href === null) {
    return (
      <span role="link" aria-disabled="true" aria-label={label} className={`${className} cursor-default`}>
        {children}
      </span>
    );
  }
  const shared = { className, onClick, "aria-label": label, "aria-current": current ? ("page" as const) : undefined };
  return href.startsWith("#") ? (
    <a href={href} {...shared}>{children}</a>
  ) : (
    <Link href={href} {...shared}>{children}</Link>
  );
}
