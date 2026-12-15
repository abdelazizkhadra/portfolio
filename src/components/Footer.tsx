import Link from 'next/link';
import { profile } from '@/content/profile';
import { LAST_UPDATED, ui, type Locale } from '@/lib/i18n';
import { SocialLinks } from './SocialLinks';

export function Footer({ locale }: { locale: Locale }) {
  const date = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(LAST_UPDATED));
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href={`/${locale}/`} className="text-lg font-bold">{profile.name[locale]}</Link>
          <p className="mt-1 text-muted">{profile.title[locale]}</p>
          <p className="mt-4 text-sm text-muted">
            <a href={`mailto:${profile.email}`} className="link-underline hover:text-accent">{profile.email}</a>
          </p>
        </div>
        <SocialLinks />
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
        <p>© {new Date(LAST_UPDATED).getFullYear()} {profile.name[locale]}. {ui.footer.rights[locale]}.</p>
        <p>{ui.footer.updated[locale]}: <time dateTime={LAST_UPDATED}>{date}</time></p>
      </div>
    </footer>
  );
}
