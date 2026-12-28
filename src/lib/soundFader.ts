import { heroSound } from "./heroSound";

/** Time from silent to full volume, so quick scrolls and button clicks still fade. */
const fadeMs = 900;
/** Share of the hero still on screen: full volume above the first, silent below the second. */
const fullAt = 0.9;
const silentAt = 0.25;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Fades the hero sound with the scroll position. `setLevel` receives 0 (silent) to 1 (full).
 * iPhones ignore volume set by a page, so there the sound stops at 0 without a fade.
 */
export function startSoundFader(hero: Element, setLevel: (level: number) => void) {
  let level = 0;
  let frame = 0;
  let last = 0;

  const target = () => {
    if (!heroSound.get().on || document.hidden) return 0;
    const { bottom, height } = hero.getBoundingClientRect();
    return clamp((bottom / height - silentAt) / (fullAt - silentAt));
  };
  const change = (next: number) => {
    if (next === level) return;
    level = next;
    setLevel(level);
  };
  const tick = (now: number) => {
    const goal = target();
    const step = Math.max(0, now - last) / fadeMs;
    last = now;
    change(goal > level ? Math.min(goal, level + step) : Math.max(goal, level - step));
    frame = level === goal ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const silence = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    change(0);
  };
  // Animation frames stop in a hidden tab, so silence it at once
  const onVisibility = () => (document.hidden ? silence() : wake());

  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);
  document.addEventListener("visibilitychange", onVisibility);
  const unsubscribe = heroSound.subscribe(wake);
  return {
    silence,
    /** Sound is on and enough of the hero is showing. */
    audible: () => target() > 0,
    stop: () => {
      silence();
      unsubscribe();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
