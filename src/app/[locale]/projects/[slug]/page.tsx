import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Gallery } from '@/components/Gallery';
import { FigmaIcon, GitHubIcon } from '@/components/Icons';
import { StatusBadge } from '@/components/StatusBadge';
import { getProject, projects } from '@/content/projects';
import { locales, ui, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMeta(locale, `projects/${slug}`, p.name[locale], p.summary[locale]);
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale: l, slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const u = ui.project;
  const ar = l === 'ar';
  const Back = ar ? ArrowRight : ArrowLeft;
  const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="reveal border-t border-line py-10">
      <h2 className="text-xl font-semibold md:text-2xl">{title}</h2>
      <div className="prose-block mt-4 max-w-text text-muted md:text-lg">{children}</div>
    </section>
  );

  return (
    <article className="container-x pb-16 pt-10 md:pb-24">
      <Link href={`/${l}/projects/`} className="btn-ghost -ms-2 text-sm"><Back size={16} aria-hidden /> {ui.cta.back[l]}</Link>
      <header className="mt-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold md:text-[40px] md:leading-tight">{p.name[l]}</h1>
          <StatusBadge status={p.status} locale={l} />
        </div>
        <p className="lead mt-0">{p.summary[l]}</p>
        <dl className="mt-2 grid max-w-text grid-cols-2 gap-4 text-sm sm:grid-cols-3">
          <div><dt className="text-muted">{u.type[l]}</dt><dd className="mt-1 font-medium">{ui.kind[p.kind][l]}</dd></div>
          <div><dt className="text-muted">{u.team[l]}</dt><dd className="mt-1 font-medium">{p.solo ? u.solo[l] : '—'}</dd></div>
          {p.year && <div><dt className="text-muted">{u.year[l]}</dt><dd className="mt-1 font-medium">{p.year}</dd></div>}
        </dl>
        {p.caseStudy && (
          <Link href={`/${l}/case-studies/${p.caseStudy}/`} className="btn-primary mt-2 self-start">{ui.cta.readCase[l]}</Link>
        )}
      </header>

      <div className="mt-10">
        {p.problem && <Block title={u.problem[l]}><p>{p.problem[l]}</p></Block>}
        {p.solution && <Block title={u.solution[l]}><p>{p.solution[l]}</p></Block>}
        {p.role && <Block title={u.role[l]}><p>{p.role[l]}</p></Block>}
        <Block title={u.stack[l]}>
          <ul className="!mt-0 !list-none !ps-0 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
        </Block>
        {p.features && (
          <Block title={u.features[l]}>
            <ul>{p.features[l].map((f) => <li key={f}>{f}</li>)}</ul>
          </Block>
        )}
        {p.challenge && (
          <Block title={u.challenge[l]}>
            <p><strong className="text-ink">{ar ? 'التحدي: ' : 'Challenge: '}</strong>{p.challenge.problem[l]}</p>
            <p><strong className="text-ink">{ar ? 'الحل: ' : 'Solution: '}</strong>{p.challenge.solution[l]}</p>
          </Block>
        )}
        {p.shots && p.shots.length > 0 ? (
          <section className="border-t border-line py-10">
            <h2 className="text-xl font-semibold md:text-2xl">{u.gallery[l]}</h2>
            {p.shotsAreDesign && <p className="mt-2 text-sm text-muted">{u.imageNote[l]}</p>}
            <div className="mt-6"><Gallery images={p.shots} locale={l} wide={p.shotsWide} /></div>
          </section>
        ) : (
          <Block title={u.gallery[l]}><p>{u.pending[l]}</p></Block>
        )}
        <Block title={u.links[l]}>
          {p.github || p.demo || p.figma ? (
            <div className="flex flex-wrap gap-3">
              {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-secondary"><GitHubIcon /> {u.github[l]}</a>}
              {p.figma && <a href={p.figma} target="_blank" rel="noopener noreferrer" className="btn-secondary"><FigmaIcon /> {l === 'ar' ? 'حسابي على Figma' : 'My Figma profile'}</a>}
              {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-secondary"><ExternalLink size={18} aria-hidden /> {u.demo[l]}</a>}
            </div>
          ) : (
            <p>{u.noLinks[l]}</p>
          )}
        </Block>
      </div>
    </article>
  );
}
