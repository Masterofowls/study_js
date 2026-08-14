import Link from 'next/link';

export const metadata = {
  title: 'Offline',
  description: 'JS Flip is unavailable until you reconnect.',
};

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-[70dvh] w-full max-w-lg flex-col justify-center px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">You are offline</h1>
      <p className="mt-3 leading-relaxed text-fd-muted-foreground">
        Pages you already opened can still load from cache. Reconnect to study new topics.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 w-fit items-center rounded-full bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground"
      >
        Back home
      </Link>
    </main>
  );
}
