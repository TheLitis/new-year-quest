"use client";

import { FormEvent, useState } from "react";
import { hashAnswer } from "@/utils/hash";
import { QuestRiddleConfig } from "@/utils/questTypes";

type QuestRiddleProps = {
  quest: QuestRiddleConfig;
  isCompleted: boolean;
  onComplete: () => void;
};

export function QuestRiddle({
  quest,
  isCompleted,
  onComplete,
}: QuestRiddleProps) {
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<
    "idle" | "checking" | "wrong" | "correct"
  >("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isCompleted) return;
    setStatus("checking");
    const hash = await hashAnswer(answer, quest.salt);
    if (hash === quest.answerHash) {
      setStatus("correct");
      onComplete();
    } else {
      setStatus("wrong");
    }
  };

  return (
    <section className="glass-panel flex flex-col gap-6 p-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          Загадка
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">
          {quest.riddle}
        </h2>
        {quest.hint && (
          <p className="mt-2 text-sm text-muted">{quest.hint}</p>
        )}
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="text-sm font-semibold text-ink" htmlFor="answer">
          Твой ответ
        </label>
        <input
          id="answer"
          type="text"
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            if (status === "wrong") {
              setStatus("idle");
            }
          }}
          className="rounded-2xl border border-panel-border bg-panel/70 px-4 py-3 text-base text-ink outline-none focus-visible:ring-4 focus-visible:ring-accent/40"
          placeholder="Напиши одним словом"
          aria-label="Введите ответ"
          disabled={isCompleted}
          data-testid="riddle-input"
        />
        <button
          type="submit"
          className="button-ring inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-strong disabled:cursor-not-allowed disabled:bg-muted"
          disabled={isCompleted || answer.trim().length === 0}
          data-testid="riddle-submit"
        >
          Проверить
        </button>
      </form>

      {status === "wrong" && (
        <p className="rounded-2xl border border-panel-border bg-panel/70 px-4 py-3 text-sm text-muted">
          Почти! Попробуй еще раз.
        </p>
      )}
      {(status === "correct" || isCompleted) && (
        <p className="rounded-2xl border border-panel-border bg-panel/70 px-4 py-3 text-sm text-ink">
          Отлично! Загадка разгадана.
        </p>
      )}
    </section>
  );
}
