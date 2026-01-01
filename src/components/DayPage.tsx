"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { QuestRenderer } from "@/components/QuestRenderer";
import { RewardBanner } from "@/components/RewardBanner";
import { useProgress } from "@/components/ProgressProvider";
import { quests } from "@/quests";

type DayPageProps = {
  dayParam: string;
};

const TOTAL_DAYS = 24;

export function DayPage({ dayParam }: DayPageProps) {
  const dayNumber = Number.parseInt(dayParam, 10);
  const day = Number.isNaN(dayNumber) ? 0 : dayNumber;
  const dayKey = day.toString().padStart(2, "0");
  const quest = quests[dayKey];
  const searchParams = useSearchParams();
  const debugUnlocked = searchParams.get("unlocked") === "1";
  const { completedDays, markDayCompleted } = useProgress();
  const isCompleted = completedDays.includes(day);
  const isAvailable =
    debugUnlocked || day === 1 || completedDays.includes(day - 1);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    if (!celebrate) return;
    const timeout = window.setTimeout(() => {
      setCelebrate(false);
    }, 1800);
    return () => window.clearTimeout(timeout);
  }, [celebrate]);

  const handleComplete = () => {
    if (!isCompleted) {
      markDayCompleted(day);
      setCelebrate(true);
    }
  };

  const statusLabel = useMemo(() => {
    if (!quest || day < 1 || day > TOTAL_DAYS) return "День не найден";
    if (!isAvailable && !isCompleted) return "День закрыт";
    return quest.title;
  }, [quest, day, isAvailable, isCompleted]);

  if (!quest || day < 1 || day > TOTAL_DAYS) {
    return (
      <main
        id="main"
        className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-6 py-16"
      >
        <Link
          href="/"
          className="text-sm font-semibold text-accent hover:underline"
        >
          ← Вернуться к календарю
        </Link>
        <div className="glass-panel p-10">
          <h1 className="text-2xl font-semibold text-ink">
            Такого дня нет
          </h1>
          <p className="mt-3 text-muted">
            Проверь номер дня и попробуй снова.
          </p>
        </div>
      </main>
    );
  }

  if (!isAvailable && !isCompleted) {
    return (
      <main
        id="main"
        className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-6 py-16"
      >
        <Link
          href="/"
          className="text-sm font-semibold text-accent hover:underline"
        >
          ← Вернуться к календарю
        </Link>
        <div className="glass-panel p-10">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            День {day.toString().padStart(2, "0")}
          </p>
          <h1 className="mt-3 text-2xl font-semibold text-ink">
            {statusLabel}
          </h1>
          <p className="mt-3 text-muted">
            Заверши предыдущий день, чтобы открыть это задание.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main
      id="main"
      className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-6 py-16"
    >
      <Link
        href="/"
        className="text-sm font-semibold text-accent hover:underline"
      >
        ← Вернуться к календарю
      </Link>
      <header className="flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          День {day.toString().padStart(2, "0")}
        </p>
        <h1 className="font-[var(--font-display)] text-4xl text-ink">
          {quest.title}
        </h1>
        <p className="text-base text-muted">{quest.intro}</p>
      </header>

      <QuestRenderer
        quest={quest}
        isCompleted={isCompleted}
        onComplete={handleComplete}
      />

      <RewardBanner
        reward={quest.reward}
        isCompleted={isCompleted}
        showConfetti={celebrate}
      />
    </main>
  );
}
