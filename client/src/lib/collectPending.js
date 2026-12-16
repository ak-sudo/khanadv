import { isPending } from './pending.js';

/**
 * Walk content objects and list every pending() marker with its path.
 * Shared by the preview checklist page and the build-time content audit.
 * @param {Record<string, unknown>} roots
 * @returns {{ path: string, note: string }[]}
 */
export function collectPending(roots) {
  const out = [];
  const seen = new Set();
  const walk = (value, path) => {
    if (isPending(value)) {
      out.push({ path, note: value.note });
      return;
    }
    if (!value || typeof value !== 'object' || seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`));
    else for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k);
  };
  for (const [name, value] of Object.entries(roots)) walk(value, name);
  return out;
}
