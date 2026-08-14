export type CardDifficulty = 'beginner' | 'intermediate' | 'advanced';

export type CardStatus = 'unseen' | 'learning' | 'known';

export type FlipCard = {
  id: string;
  topic: string;
  difficulty: CardDifficulty;
  front: string;
  hint?: string;
  back: string;
  code?: string;
  pitfall?: string;
  tags: string[];
};

export type TopicMeta = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  icon: string;
  group: 'language' | 'data' | 'control' | 'browser' | 'oop' | 'advanced' | 'frameworks';
};
