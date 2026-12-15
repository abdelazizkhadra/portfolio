import { ProjectsFilter } from '@/components/ProjectsFilter';
import { projects } from '@/content/projects';
import type { Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

const copy = {
  title: { ar: 'المشاريع', en: 'Projects' },
  lead: {
    ar: 'تطبيقات أندرويد بنيتها ونماذج UI/UX صمّمتها. كل مشروع يحمل حالته الحقيقية: مكتمل أو قيد التطوير أو نموذج أولي.',
    en: 'Android apps I built and UI/UX prototypes I designed. Every project shows its real status: completed, in progress or prototype.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, 'projects', copy.title[locale], copy.lead[locale]);
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <div className="container-x section">
      <h1 className="text-3xl font-bold md:text-[40px]">{copy.title[locale]}</h1>
      <p className="lead">{copy.lead[locale]}</p>
      <ProjectsFilter projects={projects} locale={locale} />
    </div>
  );
}
