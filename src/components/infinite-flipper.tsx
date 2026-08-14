'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlipCard } from '@/components/flip-card';
import { getAllCards, getTopicTitle } from '@/data/cards/registry';
import { getTopicStats } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';
import { cn } from '@/lib/cn';
import type { CardDifficulty, FlipCard as FlipCardModel } from '@/data/cards/types';

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function refill(pool: FlipCardModel[], lastId?: string): FlipCardModel[] {
  const shuffled = shuffle(pool);
  if (lastId && shuffled.length > 1 && shuffled[0]?.id === lastId) {
    const [first, second, ...rest] = shuffled;
    return [second, first, ...rest];
  }
  return shuffled;
}

type InnerProps = {
  filter: CardDifficulty | 'all';
  skipKnown: boolean;
  onFilter: (value: CardDifficulty | 'all') => void;
  onSkipKnown: () => void;
};

export function InfiniteFlipper() {
  const [filter, setFilter] = useState<CardDifficulty | 'all'>('all');
  const [skipKnown, setSkipKnown] = useState(false);

  return (
    <InfiniteInner
      key={`${filter}-${String(skipKnown)}`}
      filter={filter}
      skipKnown={skipKnown}
      onFilter={setFilter}
      onSkipKnown={() => setSkipKnown((value) => !value)}
    />
  );
}

function InfiniteInner({ filter, skipKnown, onFilter, onSkipKnown }: InnerProps) {
  const all = useMemo(() => getAllCards(), []);
  const { progress, ready, mark } = useProgress();
  const pool = useMemo(
    () => (filter === 'all' ? all : all.filter((card) => card.difficulty === filter)),
    [all, filter],
  );
  const [seed] = useState(() => {
    const source = skipKnown
      ? pool.filter((card) => progress[card.id] !== 'known')
      : pool;
    return refill(source.length > 0 ? source : pool);
  });
  const [queue, setQueue] = useState(() => seed.slice(1));
  const [current, setCurrent] = useState<FlipCardModel | null>(seed[0] ?? null);
  const [history, setHistory] = useState<FlipCardModel[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState(1);
  const [touchX, setTouchX] = useState<number | null>(null);

  const stats = getTopicStats(
    all.map((card) => card.id),
    progress,
  );

  const pickFrom = useCallback(
    (cards: FlipCardModel[], lastId?: string) => {
      const source = skipKnown
        ? cards.filter((card) => progress[card.id] !== 'known' && card.id !== lastId)
        : cards;
      const usable = source.length > 0 ? source : cards;
      return refill(usable, lastId);
    },
    [progress, skipKnown],
  );

  const goNext = useCallback(() => {
    if (!current) {
      return;
    }
    let upcoming = queue;
    if (upcoming.length === 0) {
      upcoming = pickFrom(pool, current.id);
    }
    if (skipKnown) {
      upcoming = upcoming.filter((card) => progress[card.id] !== 'known');
      if (upcoming.length === 0) {
        upcoming = pickFrom(pool, current.id);
      }
    }
    const [head, ...rest] = upcoming;
    if (!head) {
      return;
    }
    setHistory((prev) => [...prev, current]);
    setCurrent(head);
    setQueue(rest);
    setFlipped(false);
    setSeen((value) => value + 1);
  }, [current, pickFrom, pool, progress, queue, skipKnown]);

  const goPrev = useCallback(() => {
    if (history.length === 0 || !current) {
      return;
    }
    const last = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setQueue([current, ...queue]);
    setCurrent(last);
    setFlipped(false);
    setSeen((value) => Math.max(1, value - 1));
  }, [current, history, queue]);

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
        goNext();
      }
      if (event.key === 'ArrowLeft') {
        goPrev();
      }
      if (event.key.toLowerCase() === 'k' && current) {
        mark(current.id, 'known');
        goNext();
      }
      if (event.key.toLowerCase() === 'l' && current) {
        mark(current.id, 'learning');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, goNext, goPrev, mark]);

  if (!current) {
    return (
      <p className="not-prose rounded-xl border border-fd-border bg-fd-card p-6 text-fd-muted-foreground">
        No cards left in this filter.
      </p>
    );
  }

  const status = progress[current.id] ?? 'unseen';
  const topicLabel = getTopicTitle(current.topic);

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
          goPrev();
        }
        if (delta < -56) {
          goNext();
        }
        setTouchX(null);
      }}
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-fd-muted-foreground">
            Infinite mix · card {seen} · {topicLabel} · {pool.length} in pool
          </p>
          <div className="mt-2 h-2 w-full max-w-sm overflow-hidden rounded-full bg-fd-muted">
            <div
              className="h-full rounded-full bg-fd-primary transition-[width] duration-300"
              style={{ width: `${ready ? stats.percent : 0}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-fd-muted-foreground">
            {stats.known} known across all topics · reshuffles when a pass ends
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
              onClick={() => onFilter(value)}
            >
              {value}
            </button>
          ))}
          <button
            type="button"
            className={cn(
              'min-h-11 rounded-full border px-3 text-sm',
              skipKnown
                ? 'border-fd-primary bg-fd-primary text-fd-primary-foreground'
                : 'border-fd-border bg-fd-card',
            )}
            onClick={onSkipKnown}
          >
            Skip known
          </button>
        </div>
      </div>

      <FlipCard
        card={current}
        flipped={flipped}
        onToggle={() => setFlipped((value) => !value)}
        topicLabel={topicLabel}
      />

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          type="button"
          className="min-h-11 rounded-xl border border-fd-border bg-fd-card px-3 text-sm font-medium disabled:opacity-40"
          onClick={goPrev}
          disabled={history.length === 0}
        >
          Previous
        </button>
        <button
          type="button"
          className="min-h-11 rounded-xl border border-fd-border bg-fd-card px-3 text-sm font-medium"
          onClick={goNext}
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
            goNext();
          }}
        >
          I know this
        </button>
      </div>
    </section>
  );
}
