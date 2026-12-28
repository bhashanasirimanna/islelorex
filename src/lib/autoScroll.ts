const speed = 40; // px per second
const restAfterUse = 1200; // ms without scrolling before it moves again

/**
 * Moves a row of repeated cards to the left in an endless loop.
 * It waits while the mouse is over the row, a finger is on it, keyboard focus is in `area`,
 * or the visitor is scrolling the row (arrows, swipe, wheel).
 */
export function startAutoScroll(row: HTMLElement, area: HTMLElement, setWidth: number) {
  let position = row.scrollLeft;
  let last = 0;
  let restUntil = 0;
  let hovered = row.matches(":hover") && window.matchMedia("(hover: hover)").matches;
  let touched = false;
  let frame = 0;

  const jump = (left: number) => {
    row.scrollLeft = left;
    position = left;
  };
  const rest = () => {
    restUntil = performance.now() + restAfterUse;
  };
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const passed = Math.min(now - last, 50);
    last = now;
    // A difference this large means the visitor moved the row.
    if (Math.abs(row.scrollLeft - position) > 2) {
      position = row.scrollLeft;
      rest();
    }
    if (hovered || touched || now < restUntil || area.querySelector(":focus-visible")) return;
    const next = position + (speed * passed) / 1000;
    jump(next >= setWidth ? next - setWidth : next);
  };

  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (!entry.isIntersecting) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  });
  seen.observe(row);

  const listeners = new AbortController();
  const options = { passive: true, signal: listeners.signal };
  row.addEventListener("pointerenter", (event) => { hovered = event.pointerType === "mouse"; }, options);
  row.addEventListener("pointerleave", () => { hovered = false; }, options);
  row.addEventListener("touchstart", () => { touched = true; }, options);
  const release = () => {
    touched = false;
    rest();
  };
  row.addEventListener("touchend", release, options);
  row.addEventListener("touchcancel", release, options);

  return {
    /** Call before an arrow scrolls the row, so there is always a card to move to. */
    prepare(by: 1 | -1) {
      rest();
      if (by === 1 && row.scrollLeft >= setWidth) jump(row.scrollLeft - setWidth);
      if (by === -1 && row.scrollLeft < setWidth / 2) jump(row.scrollLeft + setWidth);
    },
    stop() {
      cancelAnimationFrame(frame);
      seen.disconnect();
      listeners.abort();
    },
  };
}
