export type ProgressData = {
  completedDays: number[];
};

const STORAGE_KEY = "nyq-progress-v1";
const TOTAL_DAYS = 24;

export const normalizeCompletedDays = (days: number[]) => {
  const unique = Array.from(
    new Set(days.filter((day) => day >= 1 && day <= TOTAL_DAYS)),
  );
  return unique.sort((a, b) => a - b);
};

export const loadProgress = (): ProgressData => {
  if (typeof window === "undefined") {
    return { completedDays: [] };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedDays: [] };
    const parsed = JSON.parse(raw) as ProgressData;
    return {
      completedDays: normalizeCompletedDays(parsed.completedDays ?? []),
    };
  } catch {
    return { completedDays: [] };
  }
};

export const saveProgress = (data: ProgressData) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      completedDays: normalizeCompletedDays(data.completedDays),
    }),
  );
};

export const resetProgressStorage = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
};
