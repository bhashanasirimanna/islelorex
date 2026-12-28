"use client";

import { IconVolume, IconVolumeOff } from "@tabler/icons-react";
import { useSyncExternalStore } from "react";
import { heroSound } from "@/lib/heroSound";

export function SoundButton({ labels }: { labels: { on: string; off: string } }) {
  const { available, on } = useSyncExternalStore(heroSound.subscribe, heroSound.get, heroSound.getServer);
  if (!available) return null;
  const Icon = on ? IconVolume : IconVolumeOff;
  return (
    <button
      type="button"
      data-sound-button
      aria-label={on ? labels.off : labels.on}
      onClick={() => heroSound.toggle()}
      className="flex size-[48px] shrink-0 cursor-pointer items-center justify-center"
    >
      <Icon size={24} stroke={1.25} aria-hidden />
    </button>
  );
}
