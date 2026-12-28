/**
 * Connects the sound button in the header to the hero video.
 *
 * The video tries to play with sound straight away. Most browsers block that until the visitor
 * clicks, taps or presses a key, so sound then starts at that first action.
 * A visitor who turns sound off with the button keeps it off on later visits.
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
  try { return localStorage.getItem(storageKey) === "off"; } catch { return false; }
};

/** An audio context only runs without a click when the browser allows sound on this page. */
async function soundAllowed() {
  try {
    const context = new AudioContext();
    await Promise.race([context.resume(), new Promise((done) => setTimeout(done, 300))]);
    const allowed = context.state === "running";
    void context.close();
    return allowed;
  } catch {
    return false;
  }
}

/** Turns sound on at the first click, tap or key press. The sound button handles its own clicks. */
function waitForVisitor() {
  stopWaiting();
  const events = ["pointerup", "click", "keydown"] as const;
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
    try { localStorage.setItem(storageKey, on ? "on" : "off"); } catch {}
    update({ on });
  },
  /** The browser refused sound: carry on silently until the visitor does something. */
  blocked: () => {
    update({ on: false });
    waitForVisitor();
  },
  /** Call when a video with sound is ready. Shows the header button and starts sound if allowed. */
  connect: () => {
    update({ available: true, on: false });
    if (visitorTurnedItOff()) return;
    waitForVisitor();
    void soundAllowed().then((allowed) => {
      if (!allowed || !state.available || state.on || visitorTurnedItOff()) return;
      stopWaiting();
      update({ on: true });
    });
  },
  disconnect: () => {
    stopWaiting();
    update({ available: false, on: false });
  },
};
