"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroVideoFiles } from "@/content/home";
import { heroSound } from "@/lib/heroSound";
import { connectMixer, isIos, needsMixer } from "@/lib/mixerVolume";
import { startSoundFader } from "@/lib/soundFader";

/**
 * Looping background, with sound as soon as the browser allows it (see heroSound). The hero photo shows first and stays if the video cannot play.
 * Nothing is downloaded for visitors who prefer reduced motion or have data saving on.
 */
export function HeroVideo({ files }: { files: HeroVideoFiles }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | undefined;
    let onScreen = false;
    let stopped = false;
    let triedSound = !files.hasSound;
    const useMixer = needsMixer();
    let mixer: ReturnType<typeof connectMixer> = null;
    let silent = true;
    // The first start is with sound on, almost silent, for the fader to raise. The browser accepts or refuses it.
    // Not at volume 0: Chrome treats that as muted, accepts it, and pauses the video when the volume rises.
    const playWithSound = () => {
      triedSound = true;
      // iPhones and iPads never allow sound before a tap
      if (isIos()) {
        heroSound.connect(false);
        play();
        return;
      }
      video.volume = 0.01;
      video.muted = heroSound.turnedOff();
      video.play().then(
        () => { if (!stopped) heroSound.connect(!video.muted); },
        (error: DOMException) => {
          if (stopped) return;
          video.muted = true;
          if (error.name === "NotAllowedError") heroSound.connect(false);
          else triedSound = false; // interrupted, for example by a tab change: try again next time
          if (error.name !== "NotSupportedError") play();
        },
      );
    };
    const play = () => {
      if (!onScreen || document.hidden) return;
      if (!triedSound) return playWithSound();
      if (heroSound.get().on) mixer?.resume();
      video.play().catch((error: DOMException) => {
        // The browser refused sound: carry on silently
        if (error.name !== "NotAllowedError" || !heroSound.get().on) return;
        fader.silence();
        video.muted = true;
        heroSound.blocked();
        video.play().catch(() => {});
      });
    };
    // Safety net: a browser that refuses sound later pauses the video by itself. Carry on silently.
    const onPause = () => {
      if (stopped || !onScreen || document.hidden || video.muted || !heroSound.get().on) return;
      fader.silence();
      video.muted = true;
      heroSound.blocked();
      play();
    };
    video.addEventListener("pause", onPause);
    const onVisibility = () => (document.hidden ? video.pause() : play());
    const fader = startSoundFader(video.parentElement ?? video, (level) => {
      const wasMuted = video.muted;
      silent = level === 0;
      if (mixer) {
        // Stays unmuted at level 0: phones may refuse to unmute again without a tap
        mixer.set(level);
        if (silent && !heroSound.get().on) video.muted = true;
        if (silent && !onScreen) video.pause();
        return;
      }
      video.volume = level;
      video.muted = level === 0;
      if (wasMuted && !video.muted) play();
      if (level === 0 && !onScreen) video.pause();
    });
    // Browsers want sound switched on during the click itself, so do that silently here; the fader raises it
    const unmuteOnClick = () => {
      if (useMixer && heroSound.get().on) {
        mixer ??= connectMixer(video);
        if (mixer) {
          mixer.resume();
          video.muted = false; // still silent: the fader raises it
          play();
          return;
        }
      }
      if (!fader.audible() || !video.muted) return;
      video.volume = 0;
      video.muted = false;
      play();
    };
    // If the phone paused the mixer, the next tap starts it again
    const onTap = () => { if (heroSound.get().on) mixer?.resume(); };
    document.addEventListener("pointerup", onTap);
    const start = () => {
      video.src = window.matchMedia("(max-width: 767px)").matches ? files.mobile : files.desktop;
      // Plays only while the hero is on screen and the tab is open
      observer = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) play();
        else if (video.muted || silent) video.pause(); // otherwise the fader pauses it once it is silent
      });
      observer.observe(video);
      document.addEventListener("visibilitychange", onVisibility);
    };
    // Wait for the page itself, so the video never delays the hero photo
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const unsubscribe = heroSound.subscribe(unmuteOnClick);
    return () => {
      stopped = true;
      video.removeEventListener("pause", onPause);
      unsubscribe();
      fader.stop();
      heroSound.disconnect();
      mixer?.suspend();
      document.removeEventListener("pointerup", onTap);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("load", start);
      observer?.disconnect();
    };
  }, [files]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      onTimeUpdate={(event) => { if (!started && event.currentTarget.currentTime >= files.posterTime) setStarted(true); }}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${started ? "opacity-100" : "opacity-0"}`}
    />
  );
}
