/** Web app manifest built from the firm content (used by the prerender step and the dev server). */
export function buildManifest(firm) {
  return {
    name: firm.name,
    short_name: firm.wordmark.primary,
    description: firm.summary,
    start_url: '/',
    display: 'browser',
    background_color: '#f5f1e8',
    theme_color: '#101b2a',
    icons: [
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
