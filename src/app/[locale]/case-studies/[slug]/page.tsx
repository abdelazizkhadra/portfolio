import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, Circle } from 'lucide-react';
import { Gallery } from '@/components/Gallery';
import { caseStudies, getCaseStudy } from '@/content/case-studies';
import { locales, ui, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => caseStudies.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return pageMeta(locale, `case-studies/${slug}`, c.title[locale], c.intro[locale]);
}

export default async function CaseStudyPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale: l, slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const ar = l === 'ar';

  return (
    <article className="pb-16 md:pb-24">
      <header className="container-x pt-12 md:pt-16">
        <p className="eyebrow">{ar ? 'دراسة حالة UI/UX' : 'UI/UX case study'}</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-bold md:text-[44px] md:leading-tight">{c.title[l]}</h1>
        <p className="lead">{c.intro[l]}</p>
        <dl className="mt-8 grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.meta.map((m) => (
            <div key={m.label.en}>
              <dt className="text-sm text-muted">{m.label[l]}</dt>
              <dd className="mt-1 font-medium">{m.value[l]}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="container-x mt-12 grid gap-12 lg:grid-cols-[240px_1fr]">
        <nav aria-label={ar ? "مراحل العمل" : "Process"} className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-sm font-semibold">{ar ? 'مراحل العمل' : 'The process'}</h2>
          <p className="mt-1 text-xs text-muted">{ar ? 'المراحل المعلَّمة موثّقة هنا، والباقي لم يُنجز بعد.' : 'Checked steps are documented here; the rest are not done yet.'}</p>
          <ol className="mt-4 space-y-2 text-sm">
            {c.process.map((s) => (
              <li key={s.name.en} className={`flex items-center gap-2 ${s.done ? 'text-ink' : 'text-muted'}`}>
                {s.done ? <Check size={16} className="shrink-0 text-accent" aria-hidden /> : <Circle size={14} className="shrink-0" aria-hidden />}
                <span>{s.name[l]}</span>
                <span className="sr-only">{s.done ? (ar ? '(موثّق)' : '(documented)') : (ar ? '(لم يُنجز بعد)' : '(not done yet)')}</span>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0">
          {c.sections.map((s) => (
            <section key={s.id} id={s.id} className="reveal border-b border-line pb-12 pt-2 [&:not(:first-child)]:pt-12">
              <h2 className="text-2xl font-semibold">{s.title[l]}</h2>
              {s.body && <div className="prose-block mt-4 max-w-text text-muted md:text-lg">{s.body[l].map((p) => <p key={p}>{p}</p>)}</div>}
              {s.bullets && <div className="prose-block max-w-text text-muted md:text-lg"><ul>{s.bullets[l].map((b) => <li key={b}>{b}</li>)}</ul></div>}
              {s.table && (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-start text-sm md:text-base">
                    <thead><tr>{s.table.head.map((h) => <th key={h.en} scope="col" className="border-b border-line py-3 pe-4 text-start font-semibold">{h[l]}</th>)}</tr></thead>
                    <tbody>{s.table.rows.map((r) => <tr key={r[0].en}>{r.map((cell, i) => i === 0 ? <th key={i} scope="row" className="border-b border-line py-3 pe-4 text-start font-medium">{cell[l]}</th> : <td key={i} className="border-b border-line py-3 pe-4 text-muted">{cell[l]}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {s.swatches && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {s.swatches.map((w) => (
                    <li key={w.name} className="card overflow-hidden">
                      <div className="h-16" style={{ background: w.hex }} aria-hidden />
                      <div className="p-3 text-sm"><p className="font-mono text-xs">{w.name} · {w.hex}</p><p className="mt-1 text-muted">{w.meaning[l]}</p></div>
                    </li>
                  ))}
                </ul>
              )}
              {s.images && <div className="mt-6"><Gallery images={s.images} locale={l} columns={s.images.length > 2 ? 4 : 2} wide={s.wide} /></div>}
            </section>
          ))}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`/${l}/projects/${c.project}/`} className="btn-secondary">{ar ? 'تفاصيل المشروع التقنية' : 'Technical project details'}</Link>
            <Link href={`/${l}/contact/`} className="btn-primary">{ui.cta.contact[l]}</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
