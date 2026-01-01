"use client";

import { usePreferences } from "@/components/PreferencesProvider";

export function ThemeToggle() {
  const { theme, setTheme } = usePreferences();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="button-ring flex items-center gap-2 rounded-full border border-panel-border bg-panel px-4 py-2 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:shadow-lg"
      aria-label={isDark ? "Включить светлую тему" : "Включить темную тему"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="text-xs uppercase tracking-[0.2em] text-muted">
        Тема
      </span>
      <span className="font-semibold">{isDark ? "Темная" : "Светлая"}</span>
    </button>
  );
}
