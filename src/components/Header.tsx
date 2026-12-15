'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { other, ui, type Locale } from '@/lib/i18n';

const items = [
  { key: 'projects', href: 'projects/', section: 'projects' },
  { key: 'caseStudy', href: 'case-studies/mikhzaan/', section: 'case-study' },
  { key: 'about', href: 'about/', section: 'about' },
  { key: 'resume', href: 'resume/', section: '' },
  { key: 'contact', href: 'contact/', section: 'contact' },
] as const;

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}/`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const isHome = pathname === `/${locale}/` || pathname === `/${locale}`;

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as 'dark' | 'light') || 'dark');
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!isHome) return setActive('');
    const ids = items.map((i) => i.section).filter(Boolean);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    setTheme(next);
  };

  const isCurrent = (href: string, section: string) =>
    isHome ? !!section && active === section : pathname.startsWith(`/${locale}/${href.split('/')[0]}`);

  const altPath = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${other(locale)}`);

  const links = (mobile: boolean) =>
    items.map((it) => {
      const current = isCurrent(it.href, it.section);
      return (
        <li key={it.key}>
          <Link
            href={`/${locale}/${it.href}`}
            aria-current={current ? (isHome ? 'location' : 'page') : undefined}
            className={`relative inline-flex min-h-[44px] items-center px-3 transition-colors duration-150 hover:text-ink ${current ? 'text-ink' : 'text-muted'} ${mobile ? 'w-full text-lg' : 'text-[15px]'}`}
          >
            {ui.nav[it.key][locale]}
            {!mobile && (
              <span
                aria-hidden
                className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent transition-transform duration-300 ease-out ${current ? 'scale-x-100' : 'scale-x-0'}`}
              />
            )}
          </Link>
        </li>
      );
    });

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors duration-150 ${scrolled || open ? 'border-line bg-bg/90 backdrop-blur' : 'border-transparent bg-bg'}`}>
      <nav className="container-x flex h-16 items-center justify-between gap-4" aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Main'}>
        <Link href={`/${locale}/`} className="flex min-h-[44px] items-center gap-2.5" aria-label={ui.nav.home[locale]}>
          <span className="block h-8 w-8 bg-accent" style={{ mask: 'url(/brand/ak-mark-teal.svg) center/contain no-repeat', WebkitMask: 'url(/brand/ak-mark-teal.svg) center/contain no-repeat' }} aria-hidden />
          <span className="hidden font-semibold sm:inline">{locale === 'ar' ? 'عبد العزيز خضرة' : 'Abdelaziz Khadra'}</span>
        </Link>
        <ul className="hidden items-center lg:flex">{links(false)}</ul>
        <div className="flex items-center gap-1">
          <Link href={altPath} hrefLang={other(locale)} lang={other(locale)} className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-muted hover:text-accent" aria-label={ui.nav.switchLangLabel[locale]}>
            {ui.nav.switchLang[locale]}
          </Link>
          <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted hover:text-accent" aria-label={ui.nav.theme[locale]}>
            {theme === 'dark' ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.nav.close[locale] : ui.nav.menu[locale]}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </nav>
      <div id="mobile-menu" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="container-x flex flex-col py-3">{links(true)}</ul>
      </div>
    </header>
  );
}
