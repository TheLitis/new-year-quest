"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Countdown } from "@/components/Countdown";
import { DayCard } from "@/components/DayCard";
import { ReduceMotionToggle } from "@/components/ReduceMotionToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { quests } from "@/quests";
import { useProgress } from "@/components/ProgressProvider";

const TOTAL_DAYS = 24;

export function HomePage() {
  const searchParams = useSearchParams();
  const debugUnlocked = searchParams.get("unlocked") === "1";
  const { completedDays, resetProgress } = useProgress();

  const completedCount = completedDays.length;

  const handleReset = () => {
    const confirmed = window.confirm(
      "Сбросить прогресс и начать заново?",
    );
    if (confirmed) {
      resetProgress();
    }
  };

  return (
    <div className="min-h-screen pb-16">
      <header className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pt-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted">
              New Year Quest
            </p>
            <h1 className="mt-3 font-[var(--font-display)] text-4xl text-ink sm:text-5xl">
              24 дня до новой истории
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted">
              Открывай задания, собирай достижения и встречай Новый год
              в настроении маленьких побед.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ThemeToggle />
            <ReduceMotionToggle />
            <button
              type="button"
              data-testid="reset-progress"
              className="button-ring rounded-full border border-panel-border bg-panel px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-lg"
              onClick={handleReset}
              aria-label="Сбросить прогресс"
            >
              Reset progress
            </button>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel flex flex-col gap-6 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  Прогресс
                </p>
                <p className="mt-2 text-2xl font-semibold text-ink">
                  {completedCount}/{TOTAL_DAYS} дней
                </p>
              </div>
              <Link
                href="/achievements"
                className="button-ring rounded-full border border-panel-border bg-panel px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Достижения
              </Link>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-panel-border">
              <div
                className="h-full rounded-full bg-[linear-gradient(120deg,var(--accent),var(--accent-alt))] transition-all"
                style={{
                  width: `${Math.round(
                    (completedCount / TOTAL_DAYS) * 100,
                  )}%`,
                }}
              />
            </div>
            <p className="text-sm text-muted">
              Открывай дни по очереди. В демо-режиме используй
              `?unlocked=1` в адресной строке.
            </p>
          </div>
          <Countdown />
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-6xl px-6 pt-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Календарь</h2>
            <p className="text-sm text-muted">
              {debugUnlocked
                ? "Debug режим: все дни открыты."
                : "Открой первый день и двигайся дальше."}
            </p>
          </div>
          {debugUnlocked && (
            <span className="rounded-full border border-panel-border bg-panel px-4 py-2 text-xs font-semibold text-ink">
              Debug: unlocked
            </span>
          )}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: TOTAL_DAYS }, (_, index) => {
            const day = index + 1;
            const quest = quests[day.toString().padStart(2, "0")];
            const isCompleted = completedDays.includes(day);
            const isAvailable =
              debugUnlocked || day === 1 || completedDays.includes(day - 1);
            const state = isCompleted
              ? "completed"
              : isAvailable
                ? "available"
                : "locked";

            return (
              <DayCard
                key={day}
                day={day}
                title={quest?.title}
                state={state}
                href={`/day/${day.toString().padStart(2, "0")}`}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}
