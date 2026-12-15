import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { profile } from '@/content/profile';
import { getProject } from '@/content/projects';
import type { Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

const T = {
  title: { ar: 'من أنا', en: 'About me' },
  skills: { ar: 'المهارات والتقنيات', en: 'Skills & technologies' },
  exp: { ar: 'خبرة التطوير العملية', en: 'Development experience' },
  expNote: { ar: 'خبرة تطبيقية من مشاريعي، وليست خبرة وظيفية رسمية.', en: 'Hands-on experience from my own projects, not formal employment.' },
  edu: { ar: 'التعليم والتدريب', en: 'Education & training' },
  training: { ar: 'الدورات والورش', en: 'Courses & workshops' },
  certs: { ar: 'الشهادات', en: 'Certificates' },
  noCerts: { ar: 'تُضاف الشهادات عند إصدارها.', en: 'Certificates will be added once issued.' },
  ai: { ar: 'الذكاء الاصطناعي في عملي', en: 'AI in my work' },
  aiLead: { ar: 'أستخدم الذكاء الاصطناعي كمساعد يسرّع العمل، وأراجع كل ما ينتجه وأفهمه قبل اعتماده.', en: 'I use AI as an assistant that speeds up work. I review and understand everything it produces before I keep it.' },
  langs: { ar: 'اللغات', en: 'Languages' },
  seen: { ar: 'يظهر في', en: 'Seen in' },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, 'about', T.title[locale], profile.about[locale][0]);
}

export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params;
  const H2 = ({ children, id }: { children: React.ReactNode; id: string }) => <h2 id={id} className="text-2xl font-bold md:text-[32px]">{children}</h2>;

  return (
    <div className="container-x pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div>
          <h1 className="text-3xl font-bold md:text-[40px]">{T.title[l]}</h1>
          <div className="prose-block mt-6 max-w-text text-muted md:text-lg">{profile.about[l].map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <img src="/images/profile.webp" alt={l === 'ar' ? 'صورة عبد العزيز خضرة' : 'Portrait of Abdelaziz Khadra'} width={640} height={640} className="mx-auto aspect-square w-full max-w-[320px] rounded-lg border border-line object-cover" />
      </div>

      <section className="section" aria-labelledby="skills">
        <H2 id="skills">{T.skills[l]}</H2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((g) => (
            <div key={g.group.en} className="card reveal p-6">
              <h3 className="font-semibold">{g.group[l]}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{g.items.map((s) => <li key={s} className={g.learning ? 'chip-plain' : 'chip'}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-24" aria-labelledby="exp">
        <H2 id="exp">{T.exp[l]}</H2>
        <p className="mt-2 text-muted">{T.expNote[l]}</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {profile.experience.map((e) => {
            const proj = e.proof ? getProject(e.proof) : undefined;
            return (
              <li key={e.title.en} className="card reveal p-6">
                <h3 className="font-semibold">{e.title[l]}</h3>
                <p className="mt-2 text-sm text-muted">{e.body[l]}</p>
                {proj && <p className="mt-3 text-sm">{T.seen[l]}: <Link className="font-semibold text-accent link-underline" href={`/${l}/projects/${proj.slug}/`}>{proj.name[l]}</Link></p>}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line py-16 md:py-24" aria-labelledby="edu">
        <H2 id="edu">{T.edu[l]}</H2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="card reveal p-6 md:col-span-1">
            <p className="text-sm text-muted">{profile.education.years[l]}</p>
            <h3 className="mt-2 font-semibold">{profile.education.degree[l]}</h3>
            <p className="mt-1 text-muted">{profile.education.school[l]}</p>
            <p className="mt-3 text-sm font-medium text-accent">{profile.education.gpa[l]}</p>
          </div>
          <div className="card reveal p-6">
            <h3 className="font-semibold">{T.training[l]}</h3>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-sm text-muted marker:text-accent">{profile.training.map((t) => <li key={t.en}>{t[l]}</li>)}</ul>
          </div>
          <div className="card reveal p-6">
            <h3 className="font-semibold">{T.certs[l]}</h3>
            {profile.certificates.length ? (
              <ul className="mt-3 space-y-2 text-sm">{profile.certificates.map((c) => <li key={c.name.en}>{c.name[l]} · {c.issuer[l]} · {c.date}</li>)}</ul>
            ) : (
              <p className="mt-3 text-sm text-muted">{T.noCerts[l]}</p>
            )}
            <h3 className="mt-6 font-semibold">{T.langs[l]}</h3>
            <ul className="mt-2 space-y-1 text-sm">{profile.languages.map((x) => <li key={x.name.en}>{x.name[l]}: <span className="text-muted">{x.level[l]}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line pt-16 md:pt-24" aria-labelledby="ai">
        <H2 id="ai">{T.ai[l]}</H2>
        <p className="lead">{T.aiLead[l]}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{profile.aiTools.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.ai.map((a) => (
            <li key={a.area.en} className="card reveal p-6">
              <Sparkles size={20} className="text-accent" aria-hidden />
              <h3 className="mt-3 font-semibold">{a.area[l]}</h3>
              <p className="mt-2 text-sm text-muted">{a.how[l]}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
