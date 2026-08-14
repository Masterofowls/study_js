'use client';

import { useMemo } from 'react';
import { CardDeck } from '@/components/card-deck';
import { getAllCards } from '@/data/cards/registry';

export function PracticeDeck() {
  const cards = useMemo(() => getAllCards(), []);
  return <CardDeck topic="practice" title="Mixed practice" cards={cards} />;
}
