const behavior = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

/** Moves a horizontal card list by one card. */
export function scrollCards(list: HTMLElement | null, by: 1 | -1) {
  const card = list?.firstElementChild;
  if (!list || !card) return;
  const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0;
  list.scrollBy({ left: by * (Number.parseFloat(getComputedStyle(card).width) + gap), behavior: behavior() });
}

/** Brings the pressed button to the middle of its sideways scrolling row, so its neighbours show too. */
export function centreButton(target: Element) {
  const button = target.closest("button");
  const row = button?.parentElement;
  if (!button || !row) return;
  const { left, width } = button.getBoundingClientRect();
  const box = row.getBoundingClientRect();
  row.scrollBy({ left: left + width / 2 - (box.left + box.width / 2), behavior: behavior() });
}
