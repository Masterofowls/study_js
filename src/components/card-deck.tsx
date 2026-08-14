'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlipCard } from '@/components/flip-card';
import { getCardsByTopic } from '@/data/cards/registry';
import { getTopicStats } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';
import { cn } from '@/lib/cn';
import type { CardDifficulty, FlipCard as FlipCardModel } from '@/data/cards/types';

type CardDeckProps = {
  topic: string;
  title?: string;
  cards?: FlipCardModel[];
};

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function CardDeck(props: CardDeckProps) {
  return <CardDeckInner key={props.topic} {...props} />;
}

function CardDeckInner({ topic, title, cards: cardsProp }: CardDeckProps) {
  const source = cardsProp ?? getCardsByTopic(topic);
  const { progress, ready, mark } = useProgress();
  const [filter, setFilter] = useState<CardDifficulty | 'all'>('all');
  const [order, setOrder] = useState<FlipCardModel[]>(source);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);

  const cards = useMemo(() => {
    if (filter === 'all') {
      return order;
    }
    return order.filter((card) => card.difficulty === filter);
  }, [filter, order]);

  const current = cards[index] ?? cards[0];
  const stats = getTopicStats(
    source.map((card) => card.id),
    progress,
  );

  const go = useCallback(
    (delta: number) => {
      if (cards.length === 0) {
        return;
      }
      setFlipped(false);
      setIndex((value) => (value + delta + cards.length) % cards.length);
    },
    [cards.length],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        setFlipped((value) => !value);
      }
      if (event.key === 'ArrowRight') {
        go(1);
      }
      if (event.key === 'ArrowLeft') {
        go(-1);
      }
      if (event.key.toLowerCase() === 'k' && current) {
        mark(current.id, 'known');
        go(1);
      }
      if (event.key.toLowerCase() === 'l' && current) {
        mark(current.id, 'learning');
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, go, mark]);

  if (!current) {
    return (
      <p className="rounded-xl border border-fd-border bg-fd-card p-6 text-fd-muted-foreground">
        No cards match this filter.
      </p>
    );
  }

  const status = progress[current.id] ?? 'unseen';

  return (
    <section
      className="not-prose my-6"
      onTouchStart={(event) => setTouchX(event.changedTouches[0]?.clientX ?? null)}
      onTouchEnd={(event) => {
        if (touchX == null) {
          return;
        }
        const endX = event.changedTouches[0]?.clientX ?? touchX;
        const delta = endX - touchX;
        if (delta > 56) {
          go(-1);
        }
        if (delta < -56) {
          go(1);
        }
        setTouchX(null);
      }}
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-fd-muted-foreground">
            {title ?? topic} · {index + 1} of {cards.length}
          </p>
          <div className="mt-2 h-2 w-full max-w-sm overflow-hidden rounded-full bg-fd-muted">
            <div
              className="h-full rounded-full bg-fd-primary transition-[width] duration-300"
              style={{ width: `${ready ? stats.percent : 0}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-fd-muted-foreground">
            {stats.known} known · {stats.learning} learning · {stats.unseen} remaining
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((value) => (
            <button
              key={value}
              type="button"
              className={cn(
                'min-h-11 rounded-full border px-3 text-sm capitalize',
                filter === value
                  ? 'border-fd-primary bg-fd-primary text-fd-primary-foreground'
                  : 'border-fd-border bg-fd-card text-fd-foreground',
              )}
              onClick={() => {
                setFilter(value);
                setIndex(0);
                setFlipped(false);
              }}
            >
              {value}
            </button>
          ))}
          <button
            type="button"
            className="min-h-11 rounded-full border border-fd-border bg-fd-card px-3 text-sm"
            onClick={() => {
              setOrder(shuffle(source));
              setIndex(0);
              setFlipped(false);
            }}
          >
            Shuffle
          </button>
        </div>
      </div>

      <FlipCard card={current} flipped={flipped} onToggle={() => setFlipped((value) => !value)} />

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          type="button"
          className="min-h-11 rounded-xl border border-fd-border bg-fd-card px-3 text-sm font-medium"
          onClick={() => go(-1)}
        >
          Previous
        </button>
        <button
          type="button"
          className="min-h-11 rounded-xl border border-fd-border bg-fd-card px-3 text-sm font-medium"
          onClick={() => go(1)}
        >
          Next
        </button>
        <button
          type="button"
          className={cn(
            'min-h-11 rounded-xl border px-3 text-sm font-medium',
            status === 'learning'
              ? 'border-fd-primary bg-fd-primary/10'
              : 'border-fd-border bg-fd-card',
          )}
          onClick={() => mark(current.id, 'learning')}
        >
          Still learning
        </button>
        <button
          type="button"
          className={cn(
            'min-h-11 rounded-xl border px-3 text-sm font-medium',
            status === 'known'
              ? 'border-fd-primary bg-fd-primary text-fd-primary-foreground'
              : 'border-fd-border bg-fd-card',
          )}
          onClick={() => {
            mark(current.id, 'known');
            go(1);
          }}
        >
          I know this
        </button>
      </div>
    </section>
  );
}
