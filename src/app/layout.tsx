import { PwaRegister } from '@/components/pwa-register';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import { siteUrl } from '@/lib/shared';
import './global.css';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'JS Flip',
    template: '%s | JS Flip',
  },
  description:
    'Learn JavaScript with flipping study cards. Objects, arrays, DOM, async, OOP, testing, and more.',
  applicationName: 'JS Flip',
  manifest: '/manifest.webmanifest',
  keywords: ['JavaScript', 'flashcards', 'learn JS', 'DOM', 'async', 'OOP'],
  authors: [{ name: 'JS Flip' }],
  openGraph: {
    title: 'JS Flip',
    description: 'Learn JavaScript with flipping study cards.',
    type: 'website',
    url: siteUrl,
  },
  appleWebApp: {
    capable: true,
    title: 'JS Flip',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff7ed' },
    { media: '(prefers-color-scheme: dark)', color: '#18181b' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${geist.className}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-fd-primary focus:px-3 focus:py-2 focus:text-fd-primary-foreground"
        >
          Skip to content
        </a>
        <RootProvider>
          <div id="main-content">{children}</div>
        </RootProvider>
        <PwaRegister />
      </body>
    </html>
  );
}
