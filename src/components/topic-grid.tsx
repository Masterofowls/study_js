'use client';

import Link from 'next/link';
import { getCardsByTopic, topics } from '@/data/cards/registry';
import { getTopicStats } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';

const groups: Array<(typeof topics)[number]['group']> = [
  'language',
  'data',
  'control',
  'browser',
  'oop',
  'advanced',
  'frameworks',
];

const groupLabel: Record<(typeof groups)[number], string> = {
  language: 'Language',
  data: 'Data',
  control: 'Control and async',
  browser: 'Browser',
  oop: 'OOP',
  advanced: 'Advanced',
  frameworks: 'TypeScript and React',
};

export function TopicGrid() {
  const { progress, ready } = useProgress();

  return (
    <div className="grid gap-8">
      {groups.map((group) => (
        <section key={group}>
          <h2 className="text-lg font-semibold tracking-tight">{groupLabel[group]}</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {topics
              .filter((topic) => topic.group === group)
              .map((topic) => {
                const ids = getCardsByTopic(topic.slug).map((card) => card.id);
                const stats = getTopicStats(ids, progress);
                return (
                  <li key={topic.slug}>
                    <Link
                      href={topic.href}
                      className="block min-h-28 rounded-2xl border border-fd-border bg-fd-card p-4 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
                    >
                      <p className="font-medium text-fd-card-foreground">{topic.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-fd-muted-foreground">
                        {topic.summary}
                      </p>
                      <p className="mt-3 text-xs text-fd-muted-foreground">
                        {ids.length} cards
                        {ready ? ` · ${stats.percent}% known` : ''}
                      </p>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}
