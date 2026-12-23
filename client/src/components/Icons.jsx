/** Small inline icons (1.5px strokes). Decorative by default: aria-hidden. */
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };

export const ArrowRight = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <path d="M2.5 8h11M9.5 4l4 4-4 4" />
  </svg>
);
export const ArrowLeft = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <path d="M13.5 8h-11M6.5 4l-4 4 4 4" />
  </svg>
);
export const ArrowUpRight = ({ size = 14, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
  </svg>
);
export const Phone = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <path d="M14 11.2v1.9a1.3 1.3 0 0 1-1.4 1.3A12.6 12.6 0 0 1 1.6 3.4 1.3 1.3 0 0 1 2.9 2h1.9a1.3 1.3 0 0 1 1.3 1.1c.1.6.3 1.3.5 1.9a1.3 1.3 0 0 1-.3 1.4l-.8.8a10.4 10.4 0 0 0 3.9 3.9l.8-.8a1.3 1.3 0 0 1 1.4-.3c.6.2 1.3.4 1.9.5a1.3 1.3 0 0 1 1.1 1.3z" />
  </svg>
);
export const Mail = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1" />
    <path d="M2 4l6 4.5L14 4" />
  </svg>
);
export const Menu = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} {...base}>
    <path d="M3 7h14M3 13h14" />
  </svg>
);
export const Close = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} {...base}>
    <path d="M5 5l10 10M15 5L5 15" />
  </svg>
);
export const Check = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <path d="M3 8.5l3.2 3L13 4.5" />
  </svg>
);
export const Alert = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <circle cx="8" cy="8" r="6.25" />
    <path d="M8 4.75v3.75M8 11.1v.15" />
  </svg>
);
export const ChevronDown = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <path d="M4 6l4 4 4-4" />
  </svg>
);
export const Search = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <circle cx="7" cy="7" r="4.75" />
    <path d="M10.5 10.5L14 14" />
  </svg>
);
export const Eye = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} {...base}>
    <path d="M1.75 10S4.75 4.25 10 4.25 18.25 10 18.25 10 15.25 15.75 10 15.75 1.75 10 1.75 10z" />
    <circle cx="10" cy="10" r="2.75" />
  </svg>
);
export const EyeOff = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} {...base}>
    <path d="M3 3l14 14M8.1 4.5A8.6 8.6 0 0 1 10 4.25c5.25 0 8.25 5.75 8.25 5.75a14.6 14.6 0 0 1-2.6 3.3M5.6 5.9A14.4 14.4 0 0 0 1.75 10S4.75 15.75 10 15.75a8 8 0 0 0 4.1-1.15M8.2 8.2a2.75 2.75 0 0 0 3.6 3.6" />
  </svg>
);
export const Lock = ({ size = 14, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <rect x="3" y="7" width="10" height="7.25" rx="1.75" />
    <path d="M5.25 7V5a2.75 2.75 0 0 1 5.5 0v2" />
  </svg>
);
export const Globe = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...base}>
    <circle cx="8" cy="8" r="6.25" />
    <path d="M1.75 8h12.5M8 1.75c1.7 1.8 2.5 3.9 2.5 6.25S9.7 12.45 8 14.25C6.3 12.45 5.5 10.35 5.5 8S6.3 3.55 8 1.75z" />
  </svg>
);
