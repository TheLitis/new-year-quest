"use client";

import { usePreferences } from "@/components/PreferencesProvider";

export function ReduceMotionToggle() {
  const { reduceMotion, setReduceMotion } = usePreferences();

  return (
    <button
      type="button"
      className="button-ring flex items-center gap-2 rounded-full border border-panel-border bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:shadow-lg"
      aria-label={
        reduceMotion ? "Включить анимации" : "Уменьшить анимации"
      }
      onClick={() => setReduceMotion(!reduceMotion)}
    >
      <span className="text-xs uppercase tracking-[0.2em] text-muted">
        Motion
      </span>
      <span className="font-semibold">
        {reduceMotion ? "Минимум" : "Полный"}
      </span>
    </button>
  );
}
