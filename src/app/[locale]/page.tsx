import Link from 'next/link';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { ProjectCard } from '@/components/ProjectCard';
import { SocialLinks } from '@/components/SocialLinks';
import { WhatsAppIcon } from '@/components/Icons';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { caseStudies } from '@/content/case-studies';
import { ui, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, '', null, profile.heroBio[locale]);
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params;
  const featured = projects.filter((p) => p.featured);
  const cs = caseStudies[0];
  const ar = l === 'ar';

  return (
    <>
      {/* Hero */}
      <section className="container-x grid items-center gap-10 pb-16 pt-12 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-20">
        <div className="animate-[rise_.4s_ease-out_both] motion-reduce:animate-none">
          <p className="inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={16} aria-hidden /> {profile.location[l]}
          </p>
          <h1 className={`mt-4 font-bold ${ar ? 'text-[40px] leading-[1.3] md:text-[56px]' : 'text-[38px] leading-[1.08] tracking-tight md:text-[56px]'}`}>
            {profile.name[l]}
          </h1>
          <p className="mt-3 text-xl font-semibold text-accent md:text-2xl">{profile.title[l]}</p>
          <p className="lead">{profile.heroBio[l]}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={`/${l}/projects/`} className="btn-primary">{ui.cta.projects[l]}</Link>
            <a href={profile.cvFile} download className="btn-secondary">
              <Download size={18} aria-hidden /> {ui.cta.cv[l]}
            </a>
            <Link href={`/${l}/contact/`} className="btn-ghost group">
              {ui.cta.contact[l]}
              <ArrowRight size={18} className="flip-rtl transition-transform duration-150" aria-hidden />
            </Link>
          </div>
          <SocialLinks className="mt-8" />
        </div>
        <div className="relative mx-auto w-full max-w-[340px] md:max-w-none">
          <div className="overflow-hidden rounded-lg border border-line bg-surface-2">
            <img src="/images/profile.webp" alt={ar ? 'صورة عبد العزيز خضرة' : 'Portrait of Abdelaziz Khadra'} width={640} height={640} fetchPriority="high" className="aspect-square w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section id="projects" className="section border-t border-line">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{ar ? 'أعمال مختارة' : 'Selected work'}</p>
              <h2 className="h-section">{ar ? 'مشاريع مختارة' : 'Featured projects'}</h2>
            </div>
            <Link href={`/${l}/projects/`} className="btn-ghost">
              {ui.cta.allProjects[l]} <ArrowRight size={18} className="flip-rtl" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} locale={l} wide={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Case study */}
      <section id="case-study" className="section border-t border-line">
        <div className="container-x grid items-center gap-10 md:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow">{ar ? 'دراسة حالة UI/UX' : 'UI/UX case study'}</p>
            <h2 className="h-section">{cs.title[l]}</h2>
            <p className="lead">{cs.intro[l]}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {cs.process.filter((s) => s.done).map((s) => (
                <li key={s.name.en} className="chip">{s.name[l]}</li>
              ))}
            </ul>
            <Link href={`/${l}/case-studies/${cs.slug}/`} className="btn-primary mt-8">{ui.cta.readCase[l]}</Link>
          </div>
          <div className="reveal flex justify-center gap-4 rounded-lg border border-line bg-surface-2 p-6">
            <img src="/images/mikhzaan/wire-home.webp" alt={ar ? 'الهيكل الأولي للرئيسية' : 'Home wireframe'} loading="lazy" width={540} height={1154} className="w-[44%] rounded-md border border-line" />
            <img src="/images/mikhzaan/home.webp" alt={ar ? 'التصميم النهائي للرئيسية' : 'Final home design'} loading="lazy" width={540} height={1141} className="w-[44%] translate-y-6 rounded-md border border-line" />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section border-t border-line">
        <div className="container-x">
          <p className="eyebrow">{ar ? 'المهارات' : 'Skills'}</p>
          <h2 className="h-section">{ar ? 'المهارات والتقنيات' : 'Skills & technologies'}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skills.map((g, i) => (
              <div key={g.group.en} className={`card reveal p-6 ${i === 0 ? 'lg:col-span-1' : ''}`}>
                <h3 className="font-semibold">{g.group[l]}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className={g.learning ? 'chip-plain' : 'chip'}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section id="about" className="section border-t border-line">
        <div className="container-x grid gap-8 md:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow">{ar ? 'نبذة' : 'About'}</p>
            <h2 className="h-section">{ar ? 'من أنا' : 'Who I am'}</h2>
          </div>
          <div className="reveal">
            <p className="text-lg text-muted">{profile.about[l][1]}</p>
            <Link href={`/${l}/about/`} className="btn-ghost mt-6 -ms-2">
              {ar ? 'اقرأ المزيد عني' : 'More about me'} <ArrowRight size={18} className="flip-rtl" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="section border-t border-line">
        <div className="container-x">
          <div className="card reveal flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">{ar ? 'لنبنِ شيئاً معاً' : "Let's build something together"}</h2>
              <p className="mt-2 max-w-text text-muted">{ar ? 'متاح للتدريب والعمل والمشاريع الحرة في تطوير تطبيقات الموبايل وتصميم UI/UX.' : 'Open to internships, jobs and freelance projects in mobile development and UI/UX design.'}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary"><Mail size={18} aria-hidden /> {ar ? 'راسلني' : 'Email me'}</a>
              <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-secondary"><WhatsAppIcon /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
