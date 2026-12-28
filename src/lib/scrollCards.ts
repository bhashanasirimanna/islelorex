/** Moves a horizontal card list by one card. */
export function scrollCards(list: HTMLElement | null, by: 1 | -1) {
  const card = list?.firstElementChild;
  if (!list || !card) return;
  const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  list.scrollBy({ left: by * (Number.parseFloat(getComputedStyle(card).width) + gap), behavior: reduced ? "auto" : "smooth" });
}
