import type { Status } from '@/content/projects';
import { ui, type Locale } from '@/lib/i18n';

const color: Record<Status, string> = { done: 'text-done', progress: 'text-progress', prototype: 'text-prototype' };

export function StatusBadge({ status, locale }: { status?: Status; locale: Locale }) {
  if (!status) return null;
  return (
    <span className={`inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-current bg-surface px-2 text-xs font-semibold ${color[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {ui.status[status][locale]}
    </span>
  );
}
