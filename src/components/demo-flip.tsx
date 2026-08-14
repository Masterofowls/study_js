'use client';

import { useState } from 'react';
import { FlipCard } from '@/components/flip-card';
import type { FlipCard as FlipCardModel } from '@/data/cards/types';

const demoCard: FlipCardModel = {
  id: 'demo-iife',
  topic: 'iife',
  difficulty: 'beginner',
  front: 'What is a self-calling function?',
  hint: 'Also called an IIFE',
  back: 'A function that is defined and invoked immediately, creating a private scope.',
  code: '(function () { const secret = 1; })();',
  tags: ['iife'],
};

export function DemoFlip() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="w-full max-w-md">
      <FlipCard card={demoCard} flipped={flipped} onToggle={() => setFlipped((value) => !value)} />
    </div>
  );
}
