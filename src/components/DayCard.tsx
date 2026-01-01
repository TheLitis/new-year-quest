"use client";

import Link from "next/link";

export type DayState = "locked" | "available" | "completed";

type DayCardProps = {
  day: number;
  title?: string;
  state: DayState;
  href: string;
};

const stateCopy: Record<DayState, string> = {
  locked: "Закрыт",
  available: "Доступен",
  completed: "Готово",
};

export function DayCard({ day, title, state, href }: DayCardProps) {
  const body = (
    <div
      className={`flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-panel-border bg-panel/90 p-5 text-left transition ${
        state === "available"
          ? "hover:-translate-y-1 hover:shadow-xl"
          : ""
      } ${state === "completed" ? "ring-2 ring-accent/60" : ""}`}
    >
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-[0.3em] text-muted">
          Day {day}
        </div>
        <div className="rounded-full border border-panel-border bg-panel px-3 py-1 text-[11px] font-semibold text-ink">
          {stateCopy[state]}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-ink">
          {title ?? "Новогоднее задание"}
        </h3>
        <p className="mt-2 text-sm text-muted">
          {state === "locked"
            ? "Сначала пройди предыдущий день."
            : "Открой мини-квест и заработай награду."}
        </p>
      </div>
    </div>
  );

  if (state === "locked") {
    return (
      <div
        className="opacity-70"
        aria-disabled
        aria-label={`День ${day} закрыт`}
      >
        {body}
      </div>
    );
  }

  return (
    <Link
      href={href}
      className="block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40"
      aria-label={`Открыть день ${day}`}
    >
      {body}
    </Link>
  );
}
