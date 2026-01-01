"use client";

import { useEffect, useState } from "react";
import { getTimeToNewYear } from "@/utils/date";

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeToNewYear());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getTimeToNewYear());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel flex flex-col gap-4 p-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          До Нового года
        </p>
        <h2 className="mt-2 font-[var(--font-display)] text-3xl text-ink">
          {timeLeft.days} дней
        </h2>
      </div>
      <div className="grid grid-cols-3 gap-3 text-center text-sm">
        <div className="rounded-2xl border border-panel-border bg-panel/80 py-3">
          <div className="text-2xl font-semibold text-ink">
            {timeLeft.hours}
          </div>
          <div className="text-xs text-muted">Часы</div>
        </div>
        <div className="rounded-2xl border border-panel-border bg-panel/80 py-3">
          <div className="text-2xl font-semibold text-ink">
            {timeLeft.minutes}
          </div>
          <div className="text-xs text-muted">Минуты</div>
        </div>
        <div className="rounded-2xl border border-panel-border bg-panel/80 py-3">
          <div className="text-2xl font-semibold text-ink">
            {timeLeft.seconds}
          </div>
          <div className="text-xs text-muted">Секунды</div>
        </div>
      </div>
    </div>
  );
}
