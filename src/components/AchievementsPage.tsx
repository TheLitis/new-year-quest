"use client";

import Link from "next/link";
import { ShareCard } from "@/components/ShareCard";
import { useProgress } from "@/components/ProgressProvider";
import { evaluateAchievements } from "@/utils/achievements";

const TOTAL_DAYS = 24;

export function AchievementsPage() {
  const { completedDays } = useProgress();
  const achievements = evaluateAchievements(completedDays);

  return (
    <main
      id="main"
      className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-6 py-16"
    >
      <Link
        href="/"
        className="text-sm font-semibold text-accent hover:underline"
      >
        ← Вернуться к календарю
      </Link>

      <header className="flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          Achievements
        </p>
        <h1 className="font-[var(--font-display)] text-4xl text-ink">
          Достижения и трофеи
        </h1>
        <p className="text-base text-muted">
          Уже открыто {completedDays.length} из {TOTAL_DAYS} дней.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`glass-panel flex flex-col gap-3 p-6 ${
              achievement.unlocked
                ? "ring-2 ring-accent/40"
                : "opacity-70"
            }`}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              {achievement.unlocked ? "Открыто" : "В процессе"}
            </p>
            <h2 className="text-xl font-semibold text-ink">
              {achievement.title}
            </h2>
            <p className="text-sm text-muted">{achievement.description}</p>
          </div>
        ))}
      </section>

      <ShareCard />
    </main>
  );
}
