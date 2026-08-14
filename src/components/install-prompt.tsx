'use client';

import { useEffect, useState } from 'react';

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

export function InstallPrompt() {
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  if (!installEvent) {
    return null;
  }

  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center rounded-full border border-fd-border bg-fd-card px-5 text-sm font-medium"
      onClick={async () => {
        await installEvent.prompt();
        setInstallEvent(null);
      }}
    >
      Install app
    </button>
  );
}
