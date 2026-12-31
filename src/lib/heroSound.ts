/**
 * Connects the sound button in the header to the hero video.
 *
 * The video tries to play with sound straight away. Most browsers block that until the visitor
 * clicks, taps or presses a key, so sound then starts at that first action.
 * A visitor who turns sound off with the button keeps it off until the tab is closed.
 */
type State = { available: boolean; on: boolean };

const storageKey = "islelore-sound";
const initial: State = { available: false, on: false };
let state = initial;
const listeners = new Set<() => void>();
let stopWaiting = () => {};

const update = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
};

const visitorTurnedItOff = () => {
  try { return sessionStorage.getItem(storageKey) === "off"; } catch { return false; }
};

/** Turns sound on at the first click, tap or key press. The sound button handles its own clicks. */
function waitForVisitor() {
  stopWaiting();
  const events = ["pointerdown", "pointerup", "click", "keydown"] as const;
  const onAction = (event: Event) => {
    if (event.target instanceof Element && event.target.closest("[data-sound-button]")) return;
    if (navigator.userActivation && !navigator.userActivation.isActive) return;
    stopWaiting();
    update({ on: true });
  };
  events.forEach((name) => document.addEventListener(name, onAction, true));
  stopWaiting = () => {
    events.forEach((name) => document.removeEventListener(name, onAction, true));
    stopWaiting = () => {};
  };
}

export const heroSound = {
  get: () => state,
  getServer: () => initial,
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  },
  /** The visitor used the button: remember the choice. */
  toggle: () => {
    stopWaiting();
    const on = !state.on;
    try { sessionStorage.setItem(storageKey, on ? "on" : "off"); } catch {}
    update({ on });
  },
  /** The browser refused sound: carry on silently until the visitor does something. */
  blocked: () => {
    update({ on: false });
    waitForVisitor();
  },
  /** Sound was turned off earlier in this tab. */
  turnedOff: visitorTurnedItOff,
  /** Call when a video with sound plays. Shows the header button. `allowed`: the browser let it start with sound. */
  connect: (allowed: boolean) => {
    const off = visitorTurnedItOff();
    update({ available: true, on: allowed && !off });
    if (!allowed && !off) waitForVisitor();
  },
  disconnect: () => {
    stopWaiting();
    update({ available: false, on: false });
  },
};
