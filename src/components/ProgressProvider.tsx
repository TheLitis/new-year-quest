"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  loadProgress,
  normalizeCompletedDays,
  resetProgressStorage,
  saveProgress,
} from "@/utils/progress";

type ProgressContextValue = {
  completedDays: number[];
  markDayCompleted: (day: number) => void;
  resetProgress: () => void;
  isCompleted: (day: number) => boolean;
  ready: boolean;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = loadProgress();
    setCompletedDays(stored.completedDays);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveProgress({ completedDays });
  }, [completedDays, ready]);

  const markDayCompleted = (day: number) => {
    setCompletedDays((prev) =>
      normalizeCompletedDays([...prev, day]),
    );
  };

  const resetProgress = () => {
    resetProgressStorage();
    setCompletedDays([]);
  };

  const value = useMemo(
    () => ({
      completedDays,
      markDayCompleted,
      resetProgress,
      isCompleted: (day: number) => completedDays.includes(day),
      ready,
    }),
    [completedDays, ready],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return context;
}
