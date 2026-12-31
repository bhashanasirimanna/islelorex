/**
 * iPhone and iPad browsers ignore `video.volume`, and some Android browsers may too. On those devices the sound goes
 * through Web Audio, whose volume a page can change.
 * iPads present themselves as Macs, but Macs have no touch screen.
 */
export const isIos = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 0);
export const needsMixer = () => isIos() || /Android/.test(navigator.userAgent);

type Volume = { set: (level: number) => void; resume: () => void; suspend: () => void };
/** A video can be connected to Web Audio only once. */
const connected = new WeakMap<HTMLVideoElement, Volume>();

/** Call during a tap, or once the browser allows sound: Web Audio starts only then. Returns null if it is not possible. */
export function connectMixer(video: HTMLVideoElement): Volume | null {
  const existing = connected.get(video);
  if (existing) return existing;
  try {
    const context = new AudioContext();
    const gain = context.createGain();
    gain.gain.value = 0;
    context.createMediaElementSource(video).connect(gain).connect(context.destination);
    video.volume = 1; // the mixer sets the level from here on
    const volume: Volume = {
      // A very short glide between steps, so the change has no clicks
      set: (level) => gain.gain.setTargetAtTime(level, context.currentTime, 0.02),
      // Also needed after a phone call or a visit to another app
      resume: () => { if (context.state !== "running") context.resume().catch(() => {}); },
      suspend: () => { context.suspend().catch(() => {}); },
    };
    connected.set(video, volume);
    return volume;
  } catch {
    return null;
  }
}
