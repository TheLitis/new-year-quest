"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type ThemeMode = "light" | "dark";

type PreferencesContextValue = {
  theme: ThemeMode;
  reduceMotion: boolean;
  setTheme: (theme: ThemeMode) => void;
  setReduceMotion: (value: boolean) => void;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const THEME_KEY = "nyq-theme";
const MOTION_KEY = "nyq-reduce-motion";

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [reduceMotion, setReduceMotion] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedTheme =
      (localStorage.getItem(THEME_KEY) as ThemeMode | null) ?? null;
    const storedMotion = localStorage.getItem(MOTION_KEY);
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setTheme(storedTheme ?? (prefersDark ? "dark" : "light"));
    setReduceMotion(
      storedMotion ? storedMotion === "true" : prefersReduced,
    );
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [ready, theme]);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.classList.toggle("reduce-motion", reduceMotion);
    localStorage.setItem(MOTION_KEY, String(reduceMotion));
  }, [ready, reduceMotion]);

  const value = useMemo(
    () => ({
      theme,
      reduceMotion,
      setTheme,
      setReduceMotion,
    }),
    [theme, reduceMotion],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error(
      "usePreferences must be used within PreferencesProvider",
    );
  }
  return context;
}
