import Link from 'next/link';
import { Download } from 'lucide-react';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { ui, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

const T = {
  title: { ar: 'السيرة الذاتية', en: 'Resume' },
  lead: { ar: 'نسخة مختصرة. النسخة الكاملة بصيغة PDF متوافقة مع أنظمة فرز السير الذاتية (ATS) وباللغة الإنجليزية.', en: 'A short version. The full PDF is in English and ATS-friendly.' },
  summary: { ar: 'الملخص', en: 'Summary' },
  skills: { ar: 'المهارات', en: 'Skills' },
  projects: { ar: 'المشاريع', en: 'Projects' },
  edu: { ar: 'التعليم', en: 'Education' },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, 'resume', T.title[locale], T.lead[locale]);
}

export default async function Resume({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params;
  const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-[200px_1fr]">
      <h2 className="font-semibold text-accent">{title}</h2>
      <div>{children}</div>
    </section>
  );
  return (
    <div className="container-x max-w-4xl pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold md:text-[40px]">{T.title[l]}</h1>
          <p className="lead">{T.lead[l]}</p>
        </div>
        <a href={profile.cvFile} download className="btn-primary"><Download size={18} aria-hidden /> {ui.cta.cv[l]}</a>
      </div>
      <div className="mt-10">
        <Row title={T.summary[l]}><p className="text-muted">{profile.heroBio[l]}</p></Row>
        <Row title={T.skills[l]}>
          <ul className="space-y-2 text-sm">{profile.skills.map((g) => <li key={g.group.en}><span className="font-medium">{g.group[l]}:</span> <span className="text-muted">{g.items.join(l === 'ar' ? '، ' : ', ')}</span></li>)}</ul>
        </Row>
        <Row title={T.projects[l]}>
          <ul className="space-y-4">{projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/${l}/projects/${p.slug}/`} className="font-semibold link-underline hover:text-accent">{p.name[l]}</Link>
              {p.status && <span className="ms-2 text-xs text-muted">· {ui.status[p.status][l]}</span>}
              <p className="mt-1 text-sm text-muted">{p.summary[l]}</p>
            </li>
          ))}</ul>
        </Row>
        <Row title={T.edu[l]}>
          <p className="font-medium">{profile.education.degree[l]}</p>
          <p className="text-sm text-muted">{profile.education.school[l]} · {profile.education.years[l]} · {profile.education.gpa[l]}</p>
          <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-muted marker:text-accent">{profile.training.map((t) => <li key={t.en}>{t[l]}</li>)}</ul>
        </Row>
      </div>
    </div>
  );
}
