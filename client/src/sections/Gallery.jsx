import { Reveal } from '../components/Reveal.jsx';
import { galleryPhotos } from '../content/gallery.js';

/** Photographs of the advocates at work, supplied and approved by the firm. Masonry layout, lazy-loaded. */
export function Gallery() {
  if (!galleryPhotos.length) return null;
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-24 bg-ivory">
      <div className="page-container py-section">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-rule">In practice</p>
            <h2 id="gallery-title" className="mt-5 text-h2 text-navy">
              The advocates, at court and in chambers.
            </h2>
          </div>
          <p className="text-lead text-slate lg:col-span-5 lg:pb-2">From the Supreme Court of India to the District Courts of Delhi, and the work that happens around the table.</p>
        </Reveal>
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>figure]:mb-4">
          {galleryPhotos.map((p) => (
            <figure key={p.id} className="break-inside-avoid overflow-hidden rounded-[1.5rem] bg-stone/40">
              <img
                src={p.src}
                srcSet={`${p.srcSmall} ${p.smallWidth}w, ${p.src} ${p.width}w`}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                width={p.width}
                height={p.height}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
              />
              {p.caption && <figcaption className="px-4 py-3 text-sm text-slate">{p.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
