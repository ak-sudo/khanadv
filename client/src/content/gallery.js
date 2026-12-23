import generated from './gallery.generated.js';

/** Photographs approved by the client for publication (see public/gallery/description.json). */
export const galleryPhotos = generated.filter((p) => p.show);

/** Portrait for an advocate, if one is assigned in description.json. */
export function portraitFor(slug) {
  const p = generated.find((x) => x.advocate === slug);
  if (!p) return null;
  return { src: p.src, webp: `${p.srcSmall} ${p.smallWidth}w, ${p.src} ${p.width}w`, width: p.width, height: p.height, alt: p.alt };
}
