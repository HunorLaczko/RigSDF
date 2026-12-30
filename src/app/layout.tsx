import './globals.css';

import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import { AppProviders } from '@/components/providers/AppProviders';
import { description, siteUrl as siteUrlPlaceholder, title } from '@/content/site';
import { BASE_PATH, withBasePath } from '@/lib/basePath';

// Privacy-friendly, cookieless pageview analytics. GoatCounter's count.js
// ignores local and private-network runs by default, so preview traffic is
// never recorded.
const GOATCOUNTER_ENDPOINT = 'https://rigsdf.goatcounter.com/count';
const GOATCOUNTER_SCRIPT = '//gc.zgo.at/count.js';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Site origin from src/content/site.ts; the project path is added by the base
// path, and NEXT_PUBLIC_SITE_URL can override the origin at build time.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? siteUrlPlaceholder).replace(/\/+$/, '');

// og:image, the icon, the canonical link, and og:url all go through withBasePath
// because the static export does not prefix public/ assets or the page path on
// its own.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: title.full,
  description,
  applicationName: 'RigSDF',
  alternates: { canonical: withBasePath('/') },
  openGraph: {
    type: 'website',
    siteName: 'RigSDF',
    title: title.full,
    description,
    url: withBasePath('/'),
    images: [
      {
        url: withBasePath('/media/og-image.webp'),
        width: 1200,
        height: 630,
        alt: 'RigSDF card: the paper title above three panels showing a walking biped and a fox quadruped, posed human bodies, and a hand closing on an apple, a hand holding a hammer and a T-shirt draping a body.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: title.full,
    description,
    images: [
      {
        url: withBasePath('/media/og-image.webp'),
        alt: 'RigSDF card: the paper title above three panels showing a walking biped and a fox quadruped, posed human bodies, and a hand closing on an apple, a hand holding a hammer and a T-shirt draping a body.',
      },
    ],
  },
  icons: {
    icon: [{ url: withBasePath('/favicon.svg'), type: 'image/svg+xml' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // Exposes the resolved build-time base path to the export smoke test.
    <html
      lang="en"
      suppressHydrationWarning
      data-base-path={BASE_PATH}
      className={`${fraunces.variable} ${inter.variable}`}
    >
      <body className="min-h-dvh bg-canvas font-sans text-body text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:h-11 focus:items-center focus:rounded-full focus:bg-accent focus:px-5 focus:text-small focus:font-semibold focus:text-accent-contrast"
        >
          Skip to content
        </a>
        <script
          async
          data-goatcounter={GOATCOUNTER_ENDPOINT}
          src={GOATCOUNTER_SCRIPT}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
