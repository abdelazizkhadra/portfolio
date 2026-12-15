import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { caseStudies } from '@/content/case-studies';
import { LAST_UPDATED, SITE_URL } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', 'projects/', 'about/', 'resume/', 'contact/', ...projects.map((p) => `projects/${p.slug}/`), ...caseStudies.map((c) => `case-studies/${c.slug}/`)];
  return paths.map((p) => ({
    url: `${SITE_URL}/ar/${p}`,
    lastModified: LAST_UPDATED,
    alternates: { languages: { ar: `${SITE_URL}/ar/${p}`, en: `${SITE_URL}/en/${p}` } },
  }));
}
