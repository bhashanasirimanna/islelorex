const interval = 3500; // ms each position rests
const restAfterUse = 10000; // ms after the visitor moved the row (arrows, swipe, wheel)
const settleTime = 150; // ms without scrolling before the row counts as still

/**
 * An endless row of cards that moves one card at a time, always to the left.
 *
 * `row` holds the `count` cards three times. The middle set is home. When the row is still and has left the middle set,
 * it jumps by exactly one set, to the same cards, so nobody sees it and there is no end in either direction.
 *
 * It does not move by itself while the row is less than half on screen, the mouse is over `area`, a finger is on it,
 * keyboard focus is in it or a card is open, and never for visitors who prefer reduced motion.
 */
export function startCardLoop(row: HTMLElement, area: HTMLElement, count: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cards = row.children as HTMLCollectionOf<HTMLElement>;
  let step = 0; // one card and one gap
  let index = count; // the card at the start position, or the one the row is moving to
  let next = performance.now() + interval;
  let moving = false; // our own slide is running
  let visible = false;
  let hovered = false;
  let touched = false;
  let settle = 0;

  const place = () => row.scrollTo({ left: index * step, behavior: "instant" });
  /** Brings the row back to the middle set, keeping any movement that is under way. */
  const goHome = () => {
    const sets = Math.floor(index / count) - 1;
    if (sets === 0) return;
    index -= sets * count;
    row.scrollTo({ left: row.scrollLeft - sets * count * step, behavior: "instant" });
  };
  const slide = (by: 1 | -1) => {
    goHome();
    index += by;
    moving = true;
    row.scrollTo({ left: index * step, behavior: reduced.matches ? "instant" : "smooth" });
  };
  const onStill = () => {
    if (touched) return;
    moving = false;
    index = Math.round(row.scrollLeft / step);
    goHome();
  };
  const waitForStill = () => {
    window.clearTimeout(settle);
    settle = window.setTimeout(onStill, settleTime);
  };
  const used = () => { next = performance.now() + restAfterUse; };

  const waiting = () =>
    !visible || hovered || touched || document.hidden || reduced.matches ||
    area.querySelector(':focus-visible, [aria-expanded="true"]') !== null;
  const timer = window.setInterval(() => {
    const now = performance.now();
    if (waiting()) next = Math.max(next, now + interval);
    if (now < next) return;
    next = now + interval;
    slide(1);
  }, 250);

  // Also runs once at the start, which places the first card
  const size = new ResizeObserver(() => {
    const width = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    if (Math.abs(width - step) < 0.01) return;
    step = width;
    place();
  });
  size.observe(row);

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.5;
    // The three sets share their photos. Loading them together keeps the jump invisible.
    if (entry.isIntersecting) for (const photo of row.querySelectorAll("img")) {
      photo.decoding = "sync";
      photo.loading = "eager";
    }
  }, { threshold: [0, 0.5] });
  seen.observe(row);

  const listeners = new AbortController();
  const options = { passive: true, signal: listeners.signal };
  const takeOver = () => {
    moving = false;
    used();
  };
  row.addEventListener("scroll", waitForStill, options);
  row.addEventListener("wheel", (event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) takeOver(); }, options);
  row.addEventListener("touchstart", () => { touched = true; }, options);
  row.addEventListener("touchmove", () => { if (Math.abs(row.scrollLeft - index * step) > 5 && !moving) used(); }, options);
  for (const name of ["touchend", "touchcancel"]) {
    row.addEventListener(name, () => {
      touched = false;
      waitForStill();
    }, options);
  }
  area.addEventListener("pointerenter", (event) => { hovered = event.pointerType === "mouse"; }, options);
  area.addEventListener("pointerleave", () => { hovered = false; }, options);

  return {
    /** For the arrow buttons. */
    move(by: 1 | -1) {
      used();
      slide(by);
    },
    stop() {
      window.clearInterval(timer);
      window.clearTimeout(settle);
      size.disconnect();
      seen.disconnect();
      listeners.abort();
    },
  };
}
