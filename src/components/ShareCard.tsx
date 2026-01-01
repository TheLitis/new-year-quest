"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePreferences } from "@/components/PreferencesProvider";
import { useProgress } from "@/components/ProgressProvider";
import { evaluateAchievements } from "@/utils/achievements";

const CARD_WIDTH = 1200;
const CARD_HEIGHT = 630;

export function ShareCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { completedDays } = useProgress();
  const { theme } = usePreferences();
  const achievements = useMemo(
    () => evaluateAchievements(completedDays),
    [completedDays],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = CARD_WIDTH * ratio;
    canvas.height = CARD_HEIGHT * ratio;
    canvas.style.width = "100%";
    canvas.style.height = "auto";
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const background = context.createLinearGradient(0, 0, CARD_WIDTH, CARD_HEIGHT);
    if (theme === "dark") {
      background.addColorStop(0, "#0f172a");
      background.addColorStop(1, "#1e293b");
    } else {
      background.addColorStop(0, "#fff3e6");
      background.addColorStop(1, "#fef9f3");
    }
    context.fillStyle = background;
    context.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

    context.fillStyle = theme === "dark" ? "#f8fafc" : "#1f2933";
    context.font = "600 54px 'Fraunces', serif";
    context.fillText("New Year Quest", 80, 140);

    context.font = "400 28px 'Space Grotesk', sans-serif";
    context.fillStyle = theme === "dark" ? "#cbd5f5" : "#52616b";
    context.fillText("Мой адвент-прогресс", 80, 190);

    const progress = `${completedDays.length} / 24`;
    context.fillStyle = theme === "dark" ? "#38bdf8" : "#e85d04";
    context.font = "700 86px 'Space Grotesk', sans-serif";
    context.fillText(progress, 80, 300);

    context.fillStyle = theme === "dark" ? "#e2e8f0" : "#1f2933";
    context.font = "500 24px 'Space Grotesk', sans-serif";
    context.fillText("Открытые дни", 80, 340);

    const unlocked = achievements.filter((item) => item.unlocked).length;
    context.fillStyle = theme === "dark" ? "#94a3b8" : "#52616b";
    context.fillText(`Достижения: ${unlocked} / ${achievements.length}`, 80, 390);

    context.strokeStyle = theme === "dark" ? "#334155" : "#e2d8c8";
    context.lineWidth = 2;
    context.strokeRect(70, 80, CARD_WIDTH - 140, CARD_HEIGHT - 160);

    context.fillStyle = theme === "dark" ? "rgba(59,130,246,0.2)" : "rgba(232,93,4,0.12)";
    context.beginPath();
    context.arc(970, 140, 120, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = theme === "dark" ? "rgba(14,165,233,0.18)" : "rgba(15,118,110,0.12)";
    context.beginPath();
    context.arc(980, 420, 180, 0, Math.PI * 2);
    context.fill();
  }, [completedDays, achievements, theme]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "new-year-quest.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <section className="glass-panel flex flex-col gap-6 p-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          Share card
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">
          Поделиться прогрессом
        </h2>
        <p className="mt-2 text-sm text-muted">
          Сохрани открытку и поделись своим адвент-путешествием.
        </p>
      </div>
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-panel-border bg-panel/70">
        <canvas
          ref={canvasRef}
          data-testid="share-card-canvas"
          className="w-full"
          role="img"
          aria-label="Share card preview"
        />
      </div>
      <button
        type="button"
        className="button-ring inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-strong"
        onClick={handleDownload}
      >
        Download share card
      </button>
    </section>
  );
}
