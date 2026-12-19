import { profile } from '@/content/profile';
import { BehanceIcon, FigmaIcon, GitHubIcon, LinkedInIcon, XIcon } from './Icons';

export function SocialLinks({ className = '' }: { className?: string }) {
  const items = [
    { href: profile.links.github, label: 'GitHub', Icon: GitHubIcon },
    { href: profile.links.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
    { href: profile.links.behance, label: 'Behance', Icon: BehanceIcon },
    { href: profile.links.figma, label: 'Figma', Icon: FigmaIcon },
    { href: profile.links.x, label: 'X', Icon: XIcon },
  ];
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="btn-icon">
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
