import { describe, expect, it } from 'vitest';
import { getAllCards, getCardsByTopic, topics } from '@/data/cards/registry';

describe('study cards', () => {
  const cards = getAllCards();

  it('covers every registered topic', () => {
    for (const topic of topics) {
      expect(getCardsByTopic(topic.slug).length).toBeGreaterThan(10);
    }
  });

  it('has unique ids', () => {
    const ids = cards.map((card) => card.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has required fields on every card', () => {
    for (const card of cards) {
      expect(card.front.trim().length).toBeGreaterThan(8);
      expect(card.back.trim().length).toBeGreaterThan(12);
      expect(['beginner', 'intermediate', 'advanced']).toContain(card.difficulty);
      expect(card.tags.length).toBeGreaterThan(0);
    }
  });

  it('includes the requested JavaScript topics', () => {
    const slugs = topics.map((topic) => topic.slug);
    expect(slugs).toEqual(
      expect.arrayContaining([
        'objects',
        'arrays',
        'booleans',
        'sets-maps',
        'numbers-math',
        'dom',
        'bom',
        'oop',
        'destructuring',
        'async',
        'try-catch',
        'switch-case',
        'testing',
        'iife',
        'modern-es6',
        'debugging',
        'import-export',
        'arrow-functions',
        'class-syntax',
        'dates',
        'operators',
        'convert',
        'json',
        'getters-setters',
        'this',
        'new',
        'window',
        'element',
        'document',
        'typescript',
        'react',
      ]),
    );
  });
});
