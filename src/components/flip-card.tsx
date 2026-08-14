'use client';

import { cn } from '@/lib/cn';
import type { FlipCard as FlipCardModel } from '@/data/cards/types';
import styles from './flip-card.module.css';

type FlipCardProps = {
  card: FlipCardModel;
  flipped: boolean;
  onToggle: () => void;
  topicLabel?: string;
};

const difficultyLabel: Record<FlipCardModel['difficulty'], string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export function FlipCard({ card, flipped, onToggle, topicLabel }: FlipCardProps) {
  return (
    <div className={styles.scene}>
      <button
        type="button"
        className={cn(
          styles.card,
          flipped && styles.flipped,
          'w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-fd-ring',
          'focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background',
        )}
        onClick={onToggle}
        aria-pressed={flipped}
        aria-label={flipped ? `Hide answer: ${card.front}` : `Show answer: ${card.front}`}
      >
        <article
          className={cn(
            styles.face,
            'border border-fd-border bg-fd-card p-5 sm:p-7 shadow-[0_18px_40px_-28px_rgba(24,24,27,0.55)]',
          )}
        >
          <p className="text-xs font-medium text-fd-muted-foreground">
            {topicLabel ? `${topicLabel} · ` : ''}
            {difficultyLabel[card.difficulty]}
            {card.hint ? ` · Hint: ${card.hint}` : ''}
          </p>
          <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-fd-card-foreground sm:text-2xl">
            {card.front}
          </h3>
          <p className="mt-auto pt-8 text-sm text-fd-muted-foreground">
            Tap or press Space to flip
          </p>
        </article>
        <article
          className={cn(
            styles.face,
            styles.back,
            'border border-fd-border bg-fd-secondary p-5 sm:p-7',
          )}
        >
          <p className="text-xs font-medium text-fd-muted-foreground">Answer</p>
          <p className="mt-3 text-base leading-relaxed text-fd-secondary-foreground">{card.back}</p>
          {card.code ? (
            <pre className="mt-4 overflow-x-auto rounded-lg bg-fd-background p-3 text-sm leading-relaxed">
              <code>{card.code}</code>
            </pre>
          ) : null}
          {card.pitfall ? (
            <p className="mt-4 text-sm text-fd-muted-foreground">Watch out: {card.pitfall}</p>
          ) : null}
        </article>
      </button>
    </div>
  );
}
