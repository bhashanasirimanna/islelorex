"use client";

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
};

export function SriLankaTime({ locale }: { locale: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => new Intl.DateTimeFormat(locale, { timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit" }).format(new Date()),
    () => "",
  );
  return <span className="block h-[28px]">{time}</span>;
}
