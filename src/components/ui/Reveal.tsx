"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import { motion } from "@/lib/motion";

/**
 * rise:  the content fades in and rises (or comes down when scrolling up)
 * photo: the element is a still frame, the image inside it zooms out
 * row:   the element holds one sideways scrolling list, whose cards rise one after another
 */
type Kind = "rise" | "photo" | "row";

/** shown: at rest. wait: off screen, ready to play. play: playing now. */
type State = "shown" | "wait" | "play";
type Watched = { kind: Kind; state: State; timer?: number };

const watched = new Map<Element, Watched>();
let observers: { enter: IntersectionObserver; leave: IntersectionObserver } | undefined;
let lastY = 0;
let scrollingUp = false;

const attributes = { rise: "data-reveal", photo: "data-reveal-photo", row: "data-reveal-row" };

function setState(element: Element, item: Watched, state: State) {
  window.clearTimeout(item.timer);
  item.state = state;
  // The observed element never moves. Only what is inside it does.
  const target = item.kind === "photo" ? element.querySelector("img") : (element.firstElementChild as HTMLElement | null);
  if (!target) return;
  if (state !== "play") {
    for (const part of [target, ...(item.kind === "row" ? target.children : [])] as HTMLElement[]) {
      part.removeAttribute("data-reveal");
      part.style.removeProperty("--reveal-delay");
      part.style.removeProperty("--reveal-from");
    }
  }
  if (state === "shown") target.removeAttribute(attributes[item.kind]);
  else target.setAttribute(attributes[item.kind], state);
}

function play(element: Element, item: Watched, order: number) {
  const start = (part: HTMLElement, index: number) => {
    part.style.setProperty("--reveal-delay", `${Math.min(index * motion.stagger, motion.maxDelay)}ms`);
    part.style.setProperty("--reveal-from", `${scrollingUp ? -motion.rise : motion.rise}px`);
    part.setAttribute("data-reveal", "play");
  };
  const target = element.firstElementChild as HTMLElement | null;
  if (item.kind === "row" && target) {
    const cards = [...target.children] as HTMLElement[];
    const boxes = cards.map((card) => card.getBoundingClientRect());
    let shown = 0;
    cards.forEach((card, index) => {
      const onScreen = boxes[index].right > 0 && boxes[index].left < window.innerWidth;
      start(card, onScreen ? shown++ : 0);
    });
  } else if (item.kind === "rise" && target) {
    start(target, order);
  }
  setState(element, item, "play");
  // At rest nothing stays behind, so hover effects and carousels work as usual.
  const length = item.kind === "photo" ? motion.photoDuration : motion.duration + motion.maxDelay;
  item.timer = window.setTimeout(() => setState(element, item, "shown"), length + 300);
}

function onEnter(entries: IntersectionObserverEntry[]) {
  const order = new Map<Element | null, number>();
  for (const { target, isIntersecting, intersectionRatio, boundingClientRect } of entries) {
    const item = watched.get(target);
    if (item?.state !== "wait" || !isIntersecting) continue;
    const tall = boundingClientRect.height > window.innerHeight;
    // The small tolerance covers rounding in the browser.
    if (!tall && intersectionRatio < motion.visible - 0.005) continue;
    // Cards that arrive together start one after another.
    const index = order.get(target.parentElement) ?? 0;
    if (target.tagName === "LI") order.set(target.parentElement, index + 1);
    play(target, item, index);
  }
}

/** Resets elements that are completely off screen. Elements on screen at page load are never hidden. */
function onLeave(entries: IntersectionObserverEntry[]) {
  for (const { target, isIntersecting } of entries) {
    const item = watched.get(target);
    if (item && !isIntersecting && item.state !== "wait") setState(target, item, "wait");
  }
}

function start() {
  lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    if (window.scrollY !== lastY) scrollingUp = window.scrollY < lastY;
    lastY = window.scrollY;
  }, { passive: true });
  // Keyboard focus shows the content at once.
  document.addEventListener("focusin", ({ target }) => {
    if (!(target instanceof Element) || !target.matches(":focus-visible")) return;
    for (let element: Element | null = target; element; element = element.parentElement) {
      const item = watched.get(element);
      if (item && item.state !== "shown") setState(element, item, "shown");
    }
  });
  // The margin is larger than the movement, so card frames and rising cards are off screen too.
  const margin = motion.rise + 16;
  return {
    enter: new IntersectionObserver(onEnter, { threshold: [0, motion.visible] }),
    leave: new IntersectionObserver(onLeave, { rootMargin: `${margin}px 0px` }),
  };
}

type Props = HTMLAttributes<HTMLElement> & {
  as?: "div" | "p" | "li";
  kind?: Kind;
  /** Classes for the moving part of kind "rise". `className` goes on the still wrapper. */
  inner?: string;
};

/** Plays each time its content comes on screen, in both directions. Values are in src/lib/motion.ts. */
export function Reveal({ as = "div", kind = "rise", inner = "", children, ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { enter, leave } = (observers ??= start());
    const item: Watched = { kind, state: "shown" };
    watched.set(element, item);
    enter.observe(element);
    leave.observe(element);
    return () => {
      enter.unobserve(element);
      leave.unobserve(element);
      setState(element, item, "shown");
      watched.delete(element);
    };
  }, [kind]);

  const Tag = as as "div";
  const Inner = as === "p" ? "span" : "div";
  return (
    <Tag ref={ref} {...props}>
      {kind === "rise" ? <Inner className={as === "p" ? `block ${inner}` : inner || undefined}>{children}</Inner> : children}
    </Tag>
  );
}
