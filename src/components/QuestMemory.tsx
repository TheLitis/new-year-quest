"use client";

import { useEffect, useMemo, useState } from "react";
import { QuestMemoryConfig } from "@/utils/questTypes";

type QuestMemoryProps = {
  quest: QuestMemoryConfig;
  isCompleted: boolean;
  onComplete: () => void;
};

type MemoryCard = {
  id: string;
  value: string;
  matched: boolean;
};

const shuffle = (values: MemoryCard[]) => {
  const deck = [...values];
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }
  return deck;
};

const buildDeck = (pairs: string[]) => {
  const cards = pairs.flatMap((value, index) => [
    { id: `${value}-${index}-a`, value, matched: false },
    { id: `${value}-${index}-b`, value, matched: false },
  ]);
  return shuffle(cards);
};

export function QuestMemory({
  quest,
  isCompleted,
  onComplete,
}: QuestMemoryProps) {
  const [cards, setCards] = useState<MemoryCard[]>(
    () => buildDeck(quest.pairs),
  );
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    setCards(buildDeck(quest.pairs));
    setFlipped([]);
    setMoves(0);
  }, [quest.day, quest.pairs]);

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [firstIndex, secondIndex] = flipped;
    setMoves((prev) => prev + 1);
    const first = cards[firstIndex];
    const second = cards[secondIndex];
    if (first && second && first.value === second.value) {
      setCards((prev) =>
        prev.map((card, index) =>
          index === firstIndex || index === secondIndex
            ? { ...card, matched: true }
            : card,
        ),
      );
      setFlipped([]);
    } else {
      const timeout = window.setTimeout(() => {
        setFlipped([]);
      }, 700);
      return () => window.clearTimeout(timeout);
    }
  }, [cards, flipped]);

  useEffect(() => {
    if (isCompleted) return;
    if (cards.length > 0 && cards.every((card) => card.matched)) {
      onComplete();
    }
  }, [cards, isCompleted, onComplete]);

  const gridCols = useMemo(() => {
    if (cards.length <= 8) return "grid-cols-4";
    if (cards.length <= 10) return "grid-cols-4 sm:grid-cols-5";
    return "grid-cols-4 sm:grid-cols-6";
  }, [cards.length]);

  const handleFlip = (index: number) => {
    if (isCompleted) return;
    if (flipped.length === 2) return;
    if (flipped.includes(index)) return;
    if (cards[index]?.matched) return;
    setFlipped((prev) => [...prev, index]);
  };

  return (
    <section className="glass-panel flex flex-col gap-6 p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Memory
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">
            {quest.prompt}
          </h2>
        </div>
        <div className="rounded-full border border-panel-border bg-panel px-4 py-2 text-sm font-semibold text-ink">
          Ходы: {moves}
        </div>
      </div>

      <div className={`grid gap-3 ${gridCols}`}>
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              aria-label={`Карточка ${index + 1}`}
              aria-pressed={isFlipped}
              onClick={() => handleFlip(index)}
              className={`flex h-20 items-center justify-center rounded-2xl border border-panel-border text-sm font-semibold transition ${
                isFlipped
                  ? "bg-accent text-white"
                  : "bg-panel/70 text-muted hover:-translate-y-0.5 hover:shadow-lg"
              } ${card.matched ? "ring-2 ring-accent/50" : ""}`}
              disabled={isCompleted}
            >
              {isFlipped ? card.value : "?"}
            </button>
          );
        })}
      </div>

      {isCompleted && (
        <p className="rounded-2xl border border-panel-border bg-panel/70 px-4 py-3 text-sm text-ink">
          Отличная память! Все пары собраны.
        </p>
      )}
    </section>
  );
}
