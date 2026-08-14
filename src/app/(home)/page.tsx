import { DemoFlip } from '@/components/demo-flip';
import { InstallPrompt } from '@/components/install-prompt';
import { TopicGrid } from '@/components/topic-grid';
import { getAllCards, topics } from '@/data/cards/registry';
import Link from 'next/link';

export default function HomePage() {
  const cardCount = getAllCards().length;
  const topicCount = topics.length;

  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="max-w-[16ch] text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Learn JavaScript by flipping cards
          </h1>
          <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
            {topicCount} topics and {cardCount} cards covering JavaScript, TypeScript, React,
            DOM, async, OOP, testing, and the rest of the language.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/docs/infinite"
              className="inline-flex min-h-11 items-center rounded-full bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-transform duration-150 active:scale-[0.98]"
            >
              Infinite flip
            </Link>
            <Link
              href="/docs"
              className="inline-flex min-h-11 items-center rounded-full border border-fd-border bg-fd-card px-5 text-sm font-medium text-fd-foreground transition-transform duration-150 active:scale-[0.98]"
            >
              Start studying
            </Link>
            <Link
              href="/docs/practice"
              className="inline-flex min-h-11 items-center rounded-full border border-fd-border bg-fd-card px-5 text-sm font-medium text-fd-foreground transition-transform duration-150 active:scale-[0.98]"
            >
              Mixed practice
            </Link>
            <InstallPrompt />
          </div>
        </div>
        <DemoFlip />
      </section>

      <section className="mt-16 border-t border-fd-border pt-10">
        <h2 className="text-2xl font-semibold tracking-tight">How study works</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <p className="max-w-[60ch] text-fd-muted-foreground leading-relaxed">
            Read the prompt, recall the answer, then flip. Mark cards you know. Progress stays on
            this device, including when you install JS Flip as an app.
          </p>
          <ul className="grid gap-2 text-sm leading-relaxed text-fd-muted-foreground">
            <li>Space or tap flips the card</li>
            <li>Arrows and swipe move through the deck</li>
            <li>K marks known, L marks still learning</li>
            <li>Search the docs from the header</li>
          </ul>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Topics</h2>
        <p className="mt-2 max-w-[60ch] text-fd-muted-foreground">
          Open a topic to study its deck. Each page also has a short reference under the cards.
        </p>
        <div className="mt-8">
          <TopicGrid />
        </div>
      </section>
    </main>
  );
}
