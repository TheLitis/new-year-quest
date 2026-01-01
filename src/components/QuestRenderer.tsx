"use client";

import { QuestFindEasterEgg } from "@/components/QuestFindEasterEgg";
import { QuestMemory } from "@/components/QuestMemory";
import { QuestRiddle } from "@/components/QuestRiddle";
import { QuestConfig } from "@/utils/questTypes";

type QuestRendererProps = {
  quest: QuestConfig;
  isCompleted: boolean;
  onComplete: () => void;
};

export function QuestRenderer({
  quest,
  isCompleted,
  onComplete,
}: QuestRendererProps) {
  if (quest.type === "riddle") {
    return (
      <QuestRiddle
        quest={quest}
        isCompleted={isCompleted}
        onComplete={onComplete}
      />
    );
  }

  if (quest.type === "memory") {
    return (
      <QuestMemory
        quest={quest}
        isCompleted={isCompleted}
        onComplete={onComplete}
      />
    );
  }

  return (
    <QuestFindEasterEgg
      quest={quest}
      isCompleted={isCompleted}
      onComplete={onComplete}
    />
  );
}
