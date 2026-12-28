import type { ReactNode } from "react";

/** Page width: 1440px including the side gutters, 1264px of content. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`relative mx-auto w-full max-w-[1440px] px-gutter ${className}`}>{children}</div>;
}
