import type { Metadata } from 'next';
import { profile } from '@/content/profile';
import { SITE_URL, type Locale } from './i18n';

export function pageMeta(locale: Locale, path: string, title: string | null, description: string): Metadata {
  const p = path ? `${path.replace(/^\/|\/$/g, '')}/` : '';
  const url = `${SITE_URL}/${locale}/${p}`;
  const name = profile.name[locale];
  const full = title ? `${title} · ${name}` : `${name} · ${profile.title[locale]}`;
  return {
    title: full,
    description,
    alternates: { canonical: url, languages: { ar: `${SITE_URL}/ar/${p}`, en: `${SITE_URL}/en/${p}`, 'x-default': `${SITE_URL}/ar/${p}` } },
    openGraph: {
      type: 'website',
      url,
      title: full,
      description,
      siteName: name,
      locale: locale === 'ar' ? 'ar_PS' : 'en_US',
      images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: `${name} logo` }],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [`${SITE_URL}/og.png`] },
  };
}
