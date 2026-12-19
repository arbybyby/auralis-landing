"use client";

import { useEffect, useState } from "react";

/** Re-renders once a second; null until mounted, so server and client markup match. */
function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function UtcClock({ className }: { className?: string }) {
  const now = useNow();
  const time = now
    ? `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}`
    : "--:--:--";
  return (
    <span className={className}>
      UTC <time className="tabular-nums">{time}</time>
    </span>
  );
}

export function UtcDate({ className }: { className?: string }) {
  const now = useNow();
  if (!now) return <span className={className} />;
  const date = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return <span className={className}>{date}</span>;
}
