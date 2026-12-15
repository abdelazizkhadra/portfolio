import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { IBM_Plex_Sans, JetBrains_Mono, Tajawal } from 'next/font/google';
import '../globals.css';
import { Analytics } from '@vercel/analytics/next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RevealObserver } from '@/components/RevealObserver';
import { profile } from '@/content/profile';
import { SITE_URL, dir, isLocale, locales, ui, type Locale } from '@/lib/i18n';

const tajawal = Tajawal({ subsets: ['arabic', 'latin'], weight: ['400', '500', '700'], variable: '--font-tajawal', display: 'swap' });
const plex = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: [{ url: '/favicon.ico', sizes: '32x32' }, { url: '/brand/ak-mark-teal.svg', type: 'image/svg+xml' }], apple: '/brand/icon-180.png' },
  manifest: '/manifest.webmanifest',
  authors: [{ name: profile.name.en, url: SITE_URL }],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#0b0f14' }, { media: '(prefers-color-scheme: light)', color: '#fafaf9' }],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark';}catch(e){document.documentElement.dataset.theme='dark';}document.documentElement.classList.add('js');})();`;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name.en,
    alternateName: profile.name.ar,
    jobTitle: profile.title.en,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Gaza', addressCountry: 'PS' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University College of Applied Sciences (UCAS)' },
    sameAs: Object.values(profile.links),
  };
  return (
    <html lang={l} dir={dir(l)} data-theme="dark" suppressHydrationWarning className={`${tajawal.variable} ${plex.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only z-50 rounded-sm bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {ui.nav.skip[l]}
        </a>
        <Header locale={l} />
        <main id="main" className="flex-1">{children}</main>
        <Footer locale={l} />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
