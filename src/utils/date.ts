export type TimeLeft = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

const pad = (value: number) => value.toString().padStart(2, "0");

export const getTimeToNewYear = (): TimeLeft => {
  const now = new Date();
  const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: days.toString(),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
};
