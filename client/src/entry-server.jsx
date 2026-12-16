import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App.jsx';

export { notFoundMeta, publicRoutes } from './routes.jsx';
export { renderHead } from './lib/seo.js';
export { firm } from './content/firm.js';

/** Render a public route to HTML for prerendering. @param {string} url */
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
