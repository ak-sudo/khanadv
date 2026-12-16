import { useId } from 'react';

/**
 * Original architectural motif: a pointed arch framing a jali (pierced-lattice) screen,
 * drawn in fine gold linework. Pure SVG, a few kilobytes, no raster download.
 * Two-centred arch geometry: springing line y=240, radius 220, centres at x=160 and x=240.
 */
const OUTER = 'M20 560V240A220 220 0 0 1 200 23.7A220 220 0 0 1 380 240V560';
const INNER = 'M38 560V240A202 202 0 0 1 200 41.8A202 202 0 0 1 362 240V560';

export function JaliArch({ className = '', animate = true, fadeTo = 'bottom' }) {
  const uid = useId().replace(/:/g, '');
  const pattern = `jali-${uid}`;
  const clip = `clip-${uid}`;
  const fade = `fade-${uid}`;
  const mask = `mask-${uid}`;

  return (
    <svg viewBox="0 0 400 560" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMax meet">
      <defs>
        <pattern id={pattern} width="40" height="40" patternUnits="userSpaceOnUse" x="0" y="0">
          <g fill="none" stroke="currentColor" strokeWidth="0.6">
            <rect x="10" y="10" width="20" height="20" />
            <path d="M20 5.86L34.14 20 20 34.14 5.86 20z" />
            <path d="M20 0v5.86M20 34.14V40M0 20h5.86M34.14 20H40" />
            <path d="M0 0l10 10M40 0L30 10M0 40l10-10M40 40L30 30" />
            <circle cx="20" cy="20" r="3" />
          </g>
        </pattern>
        <clipPath id={clip}>
          <path d={`${INNER}Z`} />
        </clipPath>
        <linearGradient id={fade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset={fadeTo === 'bottom' ? '0.55' : '0.85'} stopColor="#fff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={mask}>
          <rect width="400" height="560" fill={`url(#${fade})`} />
        </mask>
      </defs>

      <g clipPath={`url(#${clip})`} mask={`url(#${mask})`} className={animate ? 'motif-fade' : undefined} opacity="0.5">
        <rect width="400" height="560" fill={`url(#${pattern})`} />
      </g>
      <path d={OUTER} fill="none" stroke="currentColor" strokeWidth="1" pathLength="1" className={animate ? 'motif-draw' : undefined} />
      <path d={INNER} fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.6" pathLength="1" className={animate ? 'motif-draw' : undefined} />
      <path d="M200 52l7 7-7 7-7-7z" fill="currentColor" className={animate ? 'motif-fade' : undefined} />
      <path d="M20 240h18M362 240h18" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
