'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

type Img = { src: string; alt: Record<Locale, string> };

export function Gallery({ images, locale, columns = 3, wide = false }: { images: Img[]; locale: Locale; columns?: 2 | 3 | 4; wide?: boolean }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const rtl = locale === 'ar';

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const step = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length));

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
    if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
  };

  const cols = wide ? 'md:grid-cols-2' : { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 md:grid-cols-3', 4: 'grid-cols-2 md:grid-cols-4' }[columns];
  const L = { open: rtl ? 'تكبير الصورة' : 'Enlarge image', close: rtl ? 'إغلاق' : 'Close', prev: rtl ? 'السابقة' : 'Previous', next: rtl ? 'التالية' : 'Next' };

  return (
    <>
      <ul className={`grid gap-4 ${cols}`}>
        {images.map((img, i) => (
          <li key={img.src}>
            <figure>
              <button type="button" onClick={() => setIndex(i)} className="group block w-full overflow-hidden rounded-md border border-line bg-surface-2 p-3" aria-label={`${L.open}: ${img.alt[locale]}`}>
                <img src={img.src} alt={img.alt[locale]} loading="lazy" width={wide ? 1400 : 540} height={wide ? 1000 : 1141} className={`mx-auto rounded-md ${wide ? 'aspect-[7/5] w-full object-cover object-top' : 'h-auto max-h-[460px] w-auto'}`} />
              </button>
              <figcaption className="mt-2 text-sm text-muted">{img.alt[locale]}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onKeyDown={onKey}
        onClick={(e) => e.target === dialog.current && setIndex(null)}
        className={`m-auto max-h-[92vh] ${wide ? 'w-[min(96vw,1200px)] overflow-y-auto' : 'w-[min(92vw,560px)]'} rounded-lg border border-line bg-surface p-4 text-ink backdrop:bg-black/70`}
        aria-label={index !== null ? images[index].alt[locale] : undefined}
      >
        {index !== null && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-muted">{images[index].alt[locale]} · {index + 1}/{images.length}</p>
              <button type="button" onClick={() => setIndex(null)} className="btn-icon" aria-label={L.close} autoFocus><X size={18} aria-hidden /></button>
            </div>
            <img src={images[index].src} alt={images[index].alt[locale]} className={wide ? 'h-auto w-full rounded-md' : 'mx-auto max-h-[70vh] w-auto rounded-md'} />
            {images.length > 1 && (
              <div className="flex justify-between">
                <button type="button" onClick={() => step(-1)} className="btn-icon" aria-label={L.prev}>{rtl ? <ChevronRight size={18} aria-hidden /> : <ChevronLeft size={18} aria-hidden />}</button>
                <button type="button" onClick={() => step(1)} className="btn-icon" aria-label={L.next}>{rtl ? <ChevronLeft size={18} aria-hidden /> : <ChevronRight size={18} aria-hidden />}</button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
