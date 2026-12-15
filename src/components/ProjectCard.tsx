import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Project } from '@/content/projects';
import { ui, type Locale } from '@/lib/i18n';
import { StatusBadge } from './StatusBadge';

export function ProjectCard({ project, locale, wide = false, headingLevel = 3 }: { project: Project; locale: Locale; wide?: boolean; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <Link
      href={`/${locale}/projects/${project.slug}/`}
      className={`card-link group reveal flex flex-col overflow-hidden ${wide ? 'md:col-span-2 md:flex-row lg:col-span-3' : ''}`}
    >
      <div className={`relative flex items-end justify-center overflow-hidden bg-surface-2 ${wide ? 'h-56 md:h-auto md:w-1/2' : 'h-52'}`}>
        {project.cover ? (
          <img
            src={project.cover}
            alt=""
            loading="lazy"
            width={540}
            height={1141}
            className={`w-36 rounded-t-md border-x-4 border-t-4 border-control object-cover object-top transition-transform duration-150 ease-out group-hover:scale-[1.02] ${wide ? 'h-52 md:h-72 md:w-44' : 'h-44'}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(rgb(var(--border))_1px,transparent_1px)] [background-size:16px_16px]" aria-hidden>
            <span dir="ltr" className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-soft font-mono text-2xl font-semibold text-accent">
              {project.name.en.replace(/[^A-Z]/g, '').slice(0, 2) || project.name.en.slice(0, 2)}
            </span>
            <span className="font-mono text-xs text-muted">{locale === 'ar' ? 'الصور قريباً' : 'Screens coming soon'}</span>
          </div>
        )}
      </div>
      <div className={`flex flex-1 flex-col gap-3 p-6 ${wide ? 'md:w-1/2 md:justify-center md:p-8' : ''}`}>
        <div className="flex items-start justify-between gap-3">
          <H className="text-xl font-semibold leading-snug">{project.name[locale]}</H>
          <StatusBadge status={project.status} locale={locale} />
        </div>
        <p className="text-sm text-muted">{project.summary[locale]}</p>
        <ul className="flex flex-wrap gap-2" aria-label={ui.project.stack[locale]}>
          {project.stack.slice(0, 4).map((s) => (
            <li key={s} className="tag">{s}</li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent">
          {ui.cta.details[locale]}
          <ArrowRight size={16} className="flip-rtl transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
