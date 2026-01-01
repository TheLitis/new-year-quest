"use client";

import { useMemo } from "react";
import { QuestFindEasterEggConfig } from "@/utils/questTypes";

type QuestFindEasterEggProps = {
  quest: QuestFindEasterEggConfig;
  isCompleted: boolean;
  onComplete: () => void;
};

const SPOTS = [
  { top: "18%", left: "12%" },
  { top: "28%", left: "76%" },
  { top: "62%", left: "14%" },
  { top: "70%", left: "82%" },
  { top: "46%", left: "45%" },
  { top: "20%", left: "52%" },
];

export function QuestFindEasterEgg({
  quest,
  isCompleted,
  onComplete,
}: QuestFindEasterEggProps) {
  const spot = useMemo(() => SPOTS[quest.day % SPOTS.length], [quest.day]);

  return (
    <section className="glass-panel flex flex-col gap-6 p-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          Easter Egg
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">
          {quest.prompt}
        </h2>
        <p className="mt-2 text-sm text-muted">
          Совет: используй таб, чтобы искать скрытые элементы.
        </p>
      </div>

      <div className="relative h-64 overflow-hidden rounded-[var(--radius-card)] border border-panel-border bg-gradient-to-br from-panel via-panel/60 to-panel-border">
        <div className="absolute left-6 top-6 h-16 w-16 rounded-full bg-accent/10 blur-2xl" />
        <div className="absolute bottom-6 right-6 h-20 w-20 rounded-full bg-accent-alt/20 blur-2xl" />
        <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-panel-border bg-panel/80" />
        <button
          type="button"
          aria-label="Скрытая звездочка"
          onClick={onComplete}
          disabled={isCompleted}
          className="button-ring absolute h-8 w-8 rounded-full border border-panel-border bg-accent text-xs font-bold text-white opacity-20 transition hover:opacity-100 focus-visible:opacity-100"
          style={spot}
        >
          *
        </button>
      </div>

      {isCompleted && (
        <p className="rounded-2xl border border-panel-border bg-panel/70 px-4 py-3 text-sm text-ink">
          Нашел! Пасхалка активирована.
        </p>
      )}
    </section>
  );
}
