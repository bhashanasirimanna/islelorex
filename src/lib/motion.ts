import type { CSSProperties } from "react";

/** All scroll animation values. Times are in milliseconds, distances in pixels. */
export const motion = {
  /** Headings, text, buttons and cards */
  duration: 700,
  rise: 32,
  scaleFrom: 0.97,
  /** Large photos inside a still frame */
  photoDuration: 1200,
  photoScaleFrom: 1.08,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  /** Delay between cards in a row, and the longest delay a card can have */
  stagger: 80,
  maxDelay: 320,
  /** Part of an element that must be on screen before it starts */
  visible: 0.15,
};

/** The same values for the CSS in globals.css. Set once on <html>. */
export const motionVars = {
  "--reveal-duration": `${motion.duration}ms`,
  "--reveal-rise": `${motion.rise}px`,
  "--reveal-scale": motion.scaleFrom,
  "--reveal-photo-duration": `${motion.photoDuration}ms`,
  "--reveal-photo-scale": motion.photoScaleFrom,
  "--reveal-ease": motion.easing,
} as CSSProperties;
