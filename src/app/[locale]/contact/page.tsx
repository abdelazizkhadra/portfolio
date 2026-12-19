import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { BehanceIcon, FigmaIcon, GitHubIcon, LinkedInIcon, WhatsAppIcon, XIcon } from '@/components/Icons';
import { profile } from '@/content/profile';
import type { Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

const T = {
  title: { ar: 'تواصل معي', en: 'Contact me' },
  lead: { ar: 'عندك فرصة تدريب أو عمل أو مشروع تطبيق؟ اكتب لي وسأرد عليك.', en: 'Have an internship, a job or an app project? Write to me and I will get back to you.' },
  direct: { ar: 'تواصل مباشر', en: 'Reach me directly' },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return pageMeta(locale, 'contact', T.title[locale], T.lead[locale]);
}

export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params;
  const rows = [
    { Icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { Icon: WhatsAppIcon, label: 'WhatsApp', value: profile.phone, href: `https://wa.me/${profile.whatsapp}` },
    { Icon: Phone, label: l === 'ar' ? 'الهاتف' : 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}` },
    { Icon: LinkedInIcon, label: 'LinkedIn', value: 'abdelaziz-khadra', href: profile.links.linkedin },
    { Icon: GitHubIcon, label: 'GitHub', value: 'abdelazizkhadra', href: profile.links.github },
    { Icon: BehanceIcon, label: 'Behance', value: 'abdeleakhadra', href: profile.links.behance },
    { Icon: FigmaIcon, label: 'Figma', value: '@khadrarami00', href: profile.links.figma },
    { Icon: XIcon, label: 'X', value: '@azzouz_02', href: profile.links.x },
  ];
  return (
    <div className="container-x pb-16 pt-12 md:pb-24 md:pt-16">
      <h1 className="text-3xl font-bold md:text-[40px]">{T.title[l]}</h1>
      <p className="lead">{T.lead[l]}</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <ContactForm locale={l} />
        <div>
          <h2 className="font-semibold">{T.direct[l]}</h2>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted"><MapPin size={16} aria-hidden /> {profile.location[l]}</p>
          <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface">
            {rows.map(({ Icon, label, value, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="flex min-h-[56px] items-center gap-3 px-4 transition-colors hover:text-accent">
                  <Icon className="shrink-0 text-muted" aria-hidden />
                  <span className="text-sm text-muted">{label}</span>
                  <span dir="ltr" className="ms-auto truncate text-sm font-medium">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
