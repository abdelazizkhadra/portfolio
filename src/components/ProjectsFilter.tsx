'use client';
import { useState } from 'react';
import type { Kind, Project } from '@/content/projects';
import { ui, type Locale } from '@/lib/i18n';
import { ProjectCard } from './ProjectCard';

export function ProjectsFilter({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const [kind, setKind] = useState<'all' | Kind>('all');
  const shown = kind === 'all' ? projects : projects.filter((p) => p.kind === kind);
  const opts = ['all', 'android', 'uiux'] as const;
  return (
    <>
      <div role="group" aria-label={locale === 'ar' ? 'تصفية المشاريع' : 'Filter projects'} className="mt-8 flex flex-wrap gap-2">
        {opts.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={kind === o}
            onClick={() => setKind(o)}
            className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors duration-150 ${kind === o ? 'border-accent bg-accent-soft text-accent' : 'border-control text-muted hover:border-accent hover:text-ink'}`}
          >
            {ui.kind[o][locale]}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} {locale === 'ar' ? 'مشاريع' : 'projects'}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} locale={locale} headingLevel={2} />
        ))}
      </div>
    </>
  );
}
