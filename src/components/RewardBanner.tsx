"use client";

import { QuestReward } from "@/utils/questTypes";

type RewardBannerProps = {
  reward: QuestReward;
  isCompleted: boolean;
  showConfetti: boolean;
};

const CONFETTI_COLORS = [
  "bg-accent",
  "bg-accent-alt",
  "bg-emerald-400",
  "bg-amber-400",
  "bg-rose-400",
];

export function RewardBanner({
  reward,
  isCompleted,
  showConfetti,
}: RewardBannerProps) {
  const title = isCompleted ? reward.title : "Награда скрыта";
  const message = isCompleted
    ? reward.message
    : "Заверши квест, чтобы открыть награду.";

  return (
    <section className="relative overflow-hidden rounded-[var(--radius-card)] border border-panel-border bg-panel/90 p-8">
      {showConfetti && (
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 16 }, (_, index) => (
            <span
              key={index}
              className={`confetti absolute top-4 h-3 w-2 rounded-full ${
                CONFETTI_COLORS[index % CONFETTI_COLORS.length]
              }`}
              style={{
                left: `calc(50% + ${(index - 8) * 14}px)`,
                animationDelay: `${index * 40}ms`,
              }}
            />
          ))}
        </div>
      )}
      <div className="relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          Награда
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-ink">
          {title}
        </h3>
        <p className="mt-2 text-sm text-muted">{message}</p>
      </div>
    </section>
  );
}
