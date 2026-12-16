"use client";

import { useEffect, useState } from "react";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function ComingSoonCountdown({
  targetIso,
  locale,
}: {
  targetIso: string;
  locale: string;
}) {
  const target = Date.parse(targetIso);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!Number.isFinite(target)) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (!Number.isFinite(target)) return null;

  const diff = Math.max(0, target - now);
  const done = diff <= 0;
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  const labels =
    locale === "bg"
      ? { d: "дни", h: "часа", m: "мин", s: "сек", live: "Стартираме!" }
      : { d: "days", h: "hours", m: "min", s: "sec", live: "We are live!" };

  if (done) {
    return (
      <p className="mt-8 text-center text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
        {labels.live}
      </p>
    );
  }

  const cells = [
    { v: days, l: labels.d },
    { v: hours, l: labels.h },
    { v: mins, l: labels.m },
    { v: secs, l: labels.s },
  ];

  return (
    <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-3">
      {cells.map((c) => (
        <div
          key={c.l}
          className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 text-center backdrop-blur"
        >
          <p className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">{pad(c.v)}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink-400">{c.l}</p>
        </div>
      ))}
    </div>
  );
}
