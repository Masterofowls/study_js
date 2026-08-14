import { arraysCards } from './arrays';
import { arrowFunctionsCards } from './arrow-functions';
import { asyncCards } from './async';
import { bomCards } from './bom';
import { booleansCards } from './booleans';
import { classSyntaxCards } from './class-syntax';
import { closuresCards } from './closures';
import { convertCards } from './convert';
import { datesCards } from './dates';
import { debuggingCards } from './debugging';
import { destructuringCards } from './destructuring';
import { documentCards } from './document';
import { domCards } from './dom';
import { elementCards } from './element';
import { fundamentalsCards } from './fundamentals';
import { functionsCards } from './functions';
import { gettersSettersCards } from './getters-setters';
import { iifeCards } from './iife';
import { importExportCards } from './import-export';
import { jsonCards } from './json';
import { modernEs6Cards } from './modern-es6';
import { modulesCards } from './modules';
import { moreBrowserOopCards } from './more-browser-oop';
import { moreDataControlCards } from './more-data-control';
import { moreLanguageCards } from './more-language';
import { newKeywordCards } from './new-keyword';
import { numbersMathCards } from './numbers-math';
import { objectsCards } from './objects';
import { oopCards } from './oop';
import { operatorsCards } from './operators';
import { otherCards } from './other';
import { setsMapsCards } from './sets-maps';
import { stringsCards } from './strings';
import { switchCaseCards } from './switch-case';
import { testingCards } from './testing';
import { thisCards } from './this';
import { tryCatchCards } from './try-catch';
import { reactCards } from './react';
import { typescriptCards } from './typescript';
import { windowCards } from './window';
import type { FlipCard, TopicMeta } from './types';

const extraCards: FlipCard[] = [
  ...moreLanguageCards,
  ...moreDataControlCards,
  ...moreBrowserOopCards,
];

function deck(slug: string, base: FlipCard[]): FlipCard[] {
  return [...base, ...extraCards.filter((card) => card.topic === slug)];
}

export const topics: TopicMeta[] = [
  {
    slug: 'fundamentals',
    title: 'Fundamentals',
    summary: 'Variables, types, equality, coercion, and operators.',
    href: '/docs/language/fundamentals',
    icon: 'BookOpen',
    group: 'language',
  },
  {
    slug: 'modern-es6',
    title: 'Modern ES6',
    summary: 'let/const, spread, templates, modules, and later editions.',
    href: '/docs/language/modern-es6',
    icon: 'Zap',
    group: 'language',
  },
  {
    slug: 'operators',
    title: 'Operators',
    summary: 'Arithmetic, equality, logical, optional chaining, and bitwise.',
    href: '/docs/language/operators',
    icon: 'Equal',
    group: 'language',
  },
  {
    slug: 'booleans',
    title: 'Booleans',
    summary: 'Truthiness, logical operators, and short-circuiting.',
    href: '/docs/language/booleans',
    icon: 'ToggleLeft',
    group: 'language',
  },
  {
    slug: 'functions',
    title: 'Functions',
    summary: 'Declarations, rest, bind, callbacks, and recursion.',
    href: '/docs/language/functions',
    icon: 'SquareFunction',
    group: 'language',
  },
  {
    slug: 'arrow-functions',
    title: 'Arrow functions',
    summary: 'Syntax, lexical this, and when not to use arrows.',
    href: '/docs/language/arrow-functions',
    icon: 'MoveRight',
    group: 'language',
  },
  {
    slug: 'iife',
    title: 'Self-calling functions',
    summary: 'IIFEs, private scope, and async bootstraps.',
    href: '/docs/language/iife',
    icon: 'RefreshCw',
    group: 'language',
  },
  {
    slug: 'closures',
    title: 'Closures',
    summary: 'Remembered scope, privacy, debounce, and loop traps.',
    href: '/docs/language/closures',
    icon: 'Lock',
    group: 'language',
  },
  {
    slug: 'destructuring',
    title: 'Destructuring',
    summary: 'Unpack arrays, objects, parameters, and rest.',
    href: '/docs/language/destructuring',
    icon: 'Unplug',
    group: 'language',
  },
  {
    slug: 'import-export',
    title: 'Import and export',
    summary: 'Named, default, re-export, dynamic import, and import.meta.',
    href: '/docs/language/import-export',
    icon: 'FolderInput',
    group: 'language',
  },
  {
    slug: 'numbers-math',
    title: 'Numbers and Math',
    summary: 'Floats, rounding, parse, BigInt, clamp, and precision.',
    href: '/docs/data/numbers-math',
    icon: 'Calculator',
    group: 'data',
  },
  {
    slug: 'strings',
    title: 'Strings',
    summary: 'Immutability, search, slice, unicode, and locale.',
    href: '/docs/data/strings',
    icon: 'Type',
    group: 'data',
  },
  {
    slug: 'arrays',
    title: 'Arrays',
    summary: 'Map, filter, reduce, sort, copy, and sparse holes.',
    href: '/docs/data/arrays',
    icon: 'List',
    group: 'data',
  },
  {
    slug: 'objects',
    title: 'Objects',
    summary: 'Literals, copy, keys, freeze, JSON, and clone.',
    href: '/docs/data/objects',
    icon: 'Box',
    group: 'data',
  },
  {
    slug: 'convert',
    title: 'Arrays and objects',
    summary: 'fromEntries, entries, indexing, Map, Set, and invert.',
    href: '/docs/data/convert',
    icon: 'ArrowLeftRight',
    group: 'data',
  },
  {
    slug: 'json',
    title: 'JSON methods',
    summary: 'parse, stringify, reviver, replacer, and round-trip limits.',
    href: '/docs/data/json',
    icon: 'Braces',
    group: 'data',
  },
  {
    slug: 'dates',
    title: 'Dates',
    summary: 'Date, UTC vs local, Intl formatting, and invalid dates.',
    href: '/docs/data/dates',
    icon: 'Calendar',
    group: 'data',
  },
  {
    slug: 'sets-maps',
    title: 'Sets and Maps',
    summary: 'Unique values, any-key maps, and weak collections.',
    href: '/docs/data/sets-maps',
    icon: 'Layers',
    group: 'data',
  },
  {
    slug: 'switch-case',
    title: 'Switch and case',
    summary: 'Strict matching, fall-through, and dispatch.',
    href: '/docs/control/switch-case',
    icon: 'GitBranch',
    group: 'control',
  },
  {
    slug: 'try-catch',
    title: 'Try and catch',
    summary: 'Throw, catch, finally, cause, and async errors.',
    href: '/docs/control/try-catch',
    icon: 'ShieldAlert',
    group: 'control',
  },
  {
    slug: 'async',
    title: 'Async',
    summary: 'Promises, await, fetch, abort, and the event loop.',
    href: '/docs/control/async',
    icon: 'Timer',
    group: 'control',
  },
  {
    slug: 'debugging',
    title: 'Debugging',
    summary: 'DevTools, breakpoints, console, stacks, and Node inspect.',
    href: '/docs/control/debugging',
    icon: 'Bug',
    group: 'control',
  },
  {
    slug: 'dom',
    title: 'DOM',
    summary: 'Select, mutate, events, delegation, and layout.',
    href: '/docs/browser/dom',
    icon: 'AppWindow',
    group: 'browser',
  },
  {
    slug: 'document',
    title: 'Document',
    summary: 'document APIs, ready state, fragments, and queries.',
    href: '/docs/browser/document',
    icon: 'FileText',
    group: 'browser',
  },
  {
    slug: 'element',
    title: 'Element',
    summary: 'HTMLElement, classList, attributes, closest, and layout.',
    href: '/docs/browser/element',
    icon: 'Square',
    group: 'browser',
  },
  {
    slug: 'window',
    title: 'Window',
    summary: 'Global object, viewport, scroll, postMessage, and timers.',
    href: '/docs/browser/window',
    icon: 'PanelsTopLeft',
    group: 'browser',
  },
  {
    slug: 'bom',
    title: 'BOM',
    summary: 'Location, history, navigator, timers, and URL.',
    href: '/docs/browser/bom',
    icon: 'Globe',
    group: 'browser',
  },
  {
    slug: 'this',
    title: 'this',
    summary: 'Call site, bind, arrows, constructors, and callbacks.',
    href: '/docs/oop/this',
    icon: 'MousePointer2',
    group: 'oop',
  },
  {
    slug: 'new',
    title: 'new',
    summary: 'Construction, prototypes, new.target, and return rules.',
    href: '/docs/oop/new',
    icon: 'Plus',
    group: 'oop',
  },
  {
    slug: 'getters-setters',
    title: 'get and set',
    summary: 'Getters, setters, descriptors, and backing fields.',
    href: '/docs/oop/getters-setters',
    icon: 'SlidersHorizontal',
    group: 'oop',
  },
  {
    slug: 'class-syntax',
    title: 'Classes',
    summary: 'constructor, fields, private, static, extends, and super.',
    href: '/docs/oop/class-syntax',
    icon: 'Component',
    group: 'oop',
  },
  {
    slug: 'oop',
    title: 'OOP and prototypes',
    summary: 'Prototypes, inheritance, composition, and class sugar.',
    href: '/docs/oop/classes',
    icon: 'Shapes',
    group: 'oop',
  },
  {
    slug: 'modules',
    title: 'Modules',
    summary: 'ESM vs CJS, live bindings, and cycles.',
    href: '/docs/advanced/modules',
    icon: 'Package',
    group: 'advanced',
  },
  {
    slug: 'testing',
    title: 'Testing',
    summary: 'Native node:test, assert, and Jest matchers and mocks.',
    href: '/docs/advanced/testing',
    icon: 'TestTube',
    group: 'advanced',
  },
  {
    slug: 'other',
    title: 'Other essentials',
    summary: 'Loops, regex, storage, Proxy, Symbol, and Intl.',
    href: '/docs/advanced/other',
    icon: 'Sparkles',
    group: 'advanced',
  },
  {
    slug: 'typescript',
    title: 'TypeScript',
    summary: 'Types, unions, generics, utility types, and narrowing.',
    href: '/docs/frameworks/typescript',
    icon: 'FileCode',
    group: 'frameworks',
  },
  {
    slug: 'react',
    title: 'React',
    summary: 'Components, state, effects, hooks, and Next.js client islands.',
    href: '/docs/frameworks/react',
    icon: 'Atom',
    group: 'frameworks',
  },
];

const cardsByTopic: Record<string, FlipCard[]> = {
  fundamentals: deck('fundamentals', fundamentalsCards),
  'modern-es6': modernEs6Cards,
  operators: operatorsCards,
  booleans: deck('booleans', booleansCards),
  functions: deck('functions', functionsCards),
  'arrow-functions': arrowFunctionsCards,
  iife: deck('iife', iifeCards),
  closures: deck('closures', closuresCards),
  destructuring: deck('destructuring', destructuringCards),
  'import-export': importExportCards,
  'numbers-math': deck('numbers-math', numbersMathCards),
  strings: deck('strings', stringsCards),
  arrays: deck('arrays', arraysCards),
  objects: deck('objects', objectsCards),
  convert: convertCards,
  json: jsonCards,
  dates: datesCards,
  'sets-maps': deck('sets-maps', setsMapsCards),
  'switch-case': deck('switch-case', switchCaseCards),
  'try-catch': deck('try-catch', tryCatchCards),
  async: deck('async', asyncCards),
  debugging: debuggingCards,
  dom: deck('dom', domCards),
  document: documentCards,
  element: elementCards,
  window: windowCards,
  bom: deck('bom', bomCards),
  this: thisCards,
  new: newKeywordCards,
  'getters-setters': gettersSettersCards,
  'class-syntax': classSyntaxCards,
  oop: deck('oop', oopCards),
  modules: deck('modules', modulesCards),
  testing: deck('testing', testingCards),
  other: deck('other', otherCards),
  typescript: typescriptCards,
  react: reactCards,
};

export function getCardsByTopic(slug: string): FlipCard[] {
  return cardsByTopic[slug] ?? [];
}

export function getAllCards(): FlipCard[] {
  return Object.values(cardsByTopic).flat();
}

export function getTopicTitle(slug: string): string {
  return topics.find((topic) => topic.slug === slug)?.title ?? slug;
}
