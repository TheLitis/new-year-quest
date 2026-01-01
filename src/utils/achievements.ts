export type Achievement = {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
};

const hasStreak = (days: number[], length: number) => {
  const unique = Array.from(new Set(days)).sort((a, b) => a - b);
  const set = new Set(unique);
  return unique.some((day) => {
    for (let offset = 0; offset < length; offset += 1) {
      if (!set.has(day + offset)) {
        return false;
      }
    }
    return true;
  });
};

export const evaluateAchievements = (completedDays: number[]): Achievement[] => {
  const count = completedDays.length;
  return [
    {
      id: "first-win",
      title: "First Win",
      description: "Пройди любой первый день квеста.",
      unlocked: count >= 1,
    },
    {
      id: "streak-3",
      title: "Streak 3",
      description: "Собери серию из трех дней подряд.",
      unlocked: hasStreak(completedDays, 3),
    },
    {
      id: "halfway",
      title: "Halfway",
      description: "Открой 12 дней календаря.",
      unlocked: count >= 12,
    },
  ];
};
