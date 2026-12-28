import { IconArrowNarrowRight } from "@tabler/icons-react";

const directions = { right: "", left: "rotate-180", down: "rotate-90", "up-right": "-rotate-45" };

/** Figma: 24px box, 1.25px stroke */
export function Arrow({ direction = "right" }: { direction?: keyof typeof directions }) {
  return <IconArrowNarrowRight size={24} stroke={1.25} aria-hidden className={`shrink-0 ${directions[direction]}`} />;
}
