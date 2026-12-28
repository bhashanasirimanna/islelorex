import { links, type LinkKey } from "@/content/links";

/** Returns the address for a link, or null when its page does not exist yet. */
export function resolveLink(key: LinkKey, locale: string): string | null {
  const target: string | null = links[key];
  if (target === null || target.startsWith("#")) return target;
  return target === "/" ? `/${locale}` : `/${locale}${target}`;
}
