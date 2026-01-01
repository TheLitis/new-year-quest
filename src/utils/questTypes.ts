export type QuestReward = {
  title: string;
  message: string;
};

export type QuestBase = {
  day: number;
  title: string;
  intro: string;
  reward: QuestReward;
};

export type QuestRiddleConfig = QuestBase & {
  type: "riddle";
  riddle: string;
  hint?: string;
  answerHash: string;
  salt: string;
};

export type QuestMemoryConfig = QuestBase & {
  type: "memory";
  prompt: string;
  pairs: string[];
};

export type QuestFindEasterEggConfig = QuestBase & {
  type: "find-easter-egg";
  prompt: string;
};

export type QuestConfig =
  | QuestRiddleConfig
  | QuestMemoryConfig
  | QuestFindEasterEggConfig;
