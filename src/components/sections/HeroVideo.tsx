"use client";

import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import type { HeroVideoFiles } from "@/content/home";
import { heroSound } from "@/lib/heroSound";
import { startSoundFader } from "@/lib/soundFader";

/**
 * Looping background, with sound as soon as the browser allows it (see heroSound). The hero photo shows first and stays if the video cannot play.
 * Nothing is downloaded for visitors who prefer reduced motion or have data saving on.
 */
export function HeroVideo({ files, labels }: { files: HeroVideoFiles; labels: { play: string; pause: string } }) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | undefined;
    let onScreen = false;
    const play = () => {
      if (!onScreen || document.hidden || pausedByVisitor.current) return;
      video.play().catch((error: DOMException) => {
        // The browser refused sound: carry on silently
        if (error.name !== "NotAllowedError" || !heroSound.get().on) return;
        fader.silence();
        video.muted = true;
        heroSound.blocked();
        video.play().catch(() => {});
      });
    };
    const onVisibility = () => (document.hidden ? video.pause() : play());
    const fader = startSoundFader(video.parentElement ?? video, (level) => {
      const wasMuted = video.muted;
      video.volume = level;
      video.muted = level === 0;
      if (wasMuted && !video.muted) play();
      if (level === 0 && !onScreen) video.pause();
    });
    // Browsers want sound switched on during the click itself, so do that silently here; the fader raises it
    const unmuteOnClick = () => {
      if (!fader.audible() || !video.muted) return;
      video.volume = 0;
      video.muted = false;
      play();
    };
    const start = () => {
      video.src = window.matchMedia("(max-width: 767px)").matches ? files.mobile : files.desktop;
      // Plays only while the hero is on screen and the tab is open
      observer = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) play();
        else if (video.muted) video.pause(); // otherwise the fader pauses it once it is silent
      });
      observer.observe(video);
      document.addEventListener("visibilitychange", onVisibility);
      if (files.hasSound) heroSound.connect();
    };
    // Wait for the page itself, so the video never delays the hero photo
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const unsubscribe = heroSound.subscribe(unmuteOnClick);
    return () => {
      unsubscribe();
      fader.stop();
      heroSound.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("load", start);
      observer?.disconnect();
    };
  }, [files]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    pausedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const Icon = playing ? IconPlayerPause : IconPlayerPlay;
  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => { setStarted(true); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${started ? "opacity-100" : "opacity-0"}`}
      />
      {started && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? labels.pause : labels.play}
          className="absolute right-gutter bottom-[4px] z-10 flex size-[48px] cursor-pointer items-center justify-center border border-white bg-[#00000080] text-white md:bottom-[80px] xl:bottom-[113px]"
        >
          <Icon size={24} stroke={1.25} aria-hidden />
        </button>
      )}
    </>
  );
}
