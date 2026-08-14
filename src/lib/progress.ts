import type { CardStatus } from '@/data/cards/types';

export const PROGRESS_KEY = 'js-flip-progress-v1';

export type ProgressMap = Record<string, CardStatus>;

const listeners = new Set<() => void>();

export function readProgress(): ProgressMap {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

let cached: ProgressMap | null = null;

export function getSnapshot(): ProgressMap {
  cached ??= readProgress();
  return cached;
}

function emit() {
  cached = readProgress();
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', emit);
}

export function writeProgress(map: ProgressMap): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  emit();
}

export function setCardStatus(id: string, status: CardStatus): ProgressMap {
  const next = { ...readProgress(), [id]: status };
  writeProgress(next);
  return next;
}

export function getTopicStats(cardIds: string[], progress: ProgressMap) {
  const known = cardIds.filter((id) => progress[id] === 'known').length;
  const learning = cardIds.filter((id) => progress[id] === 'learning').length;
  const unseen = cardIds.length - known - learning;
  const percent = cardIds.length === 0 ? 0 : Math.round((known / cardIds.length) * 100);

  return { total: cardIds.length, known, learning, unseen, percent };
}
