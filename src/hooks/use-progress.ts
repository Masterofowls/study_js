'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import {
  getSnapshot,
  setCardStatus,
  subscribe,
} from '@/lib/progress';
import type { CardStatus } from '@/data/cards/types';

const empty: Record<string, CardStatus> = {};

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, () => empty);

  const mark = useCallback((id: string, status: CardStatus) => {
    setCardStatus(id, status);
  }, []);

  return { progress, ready: true, mark };
}
