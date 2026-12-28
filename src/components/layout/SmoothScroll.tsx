"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/** Lenis is not started at all for visitors who prefer reduced motion. */
export function SmoothScroll() {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
  return reduced ? null : <ReactLenis root options={{ anchors: true, autoToggle: true }} />;
}
