import { CardDeck } from '@/components/card-deck';
import { InfiniteFlipper } from '@/components/infinite-flipper';
import { PracticeDeck } from '@/components/practice-deck';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    CardDeck,
    InfiniteFlipper,
    PracticeDeck,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
