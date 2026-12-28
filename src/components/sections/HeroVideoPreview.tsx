"use client";

import { useEffect, useRef, useState } from "react";
import { heroSound } from "@/lib/heroSound";
import { startSoundFader } from "@/lib/soundFader";

/**
 * LOCAL PREVIEW ONLY. Streams someone else's YouTube video behind the hero in `npm run dev`
 * to show the idea. It is never part of the live site: Islelore has no licence for it.
 * It disappears as soon as `heroVideo` in src/content/home.ts has our own files.
 */
const youtubeId = "5PyX0KZ8KR8";
const origin = "https://www.youtube-nocookie.com";
const src = `${origin}/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&playsinline=1&rel=0&disablekb=1&enablejsapi=1`;

export function HeroVideoPreview() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Sound follows the header button and fades with the scroll position
  useEffect(() => {
    const iframe = frame.current;
    if (!visible || !iframe) return;
    const send = (func: string, args: number[] = []) =>
      iframe.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), origin);
    let sent = 0;
    const fader = startSoundFader(iframe.parentElement ?? iframe, (level) => {
      const volume = Math.round(level * 100);
      if (volume === sent) return;
      send("setVolume", [volume]);
      if (volume === 0) send("mute");
      else if (sent === 0) send("unMute");
      sent = volume;
    });
    heroSound.connect();
    return () => {
      fader.stop();
      heroSound.disconnect();
    };
  }, [visible]);

  if (!mounted) return null;
  return (
    <iframe
      ref={frame}
      src={src}
      title="Local preview video"
      aria-hidden
      tabIndex={-1}
      allow="autoplay; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
      // The photo stays until YouTube's start-up title has faded
      onLoad={() => setTimeout(() => setVisible(true), 4500)}
      className={`pointer-events-none absolute top-1/2 left-1/2 h-[max(100%,56.25vw)] w-[max(100vw,177.78svh)] max-w-none -translate-1/2 border-0 transition-opacity duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
    />
  );
}
