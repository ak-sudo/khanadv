/**
 * Marks content that has NOT been verified or approved by the client.
 * Pending values render as conspicuous placeholders in development/staging,
 * and the production build fails while any remain (see scripts/content-audit.mjs).
 *
 * @param {string} note What must be confirmed, and by whom.
 * @param {string} [placeholder] Text to show in previews.
 * @returns {{ __pending: true, note: string, placeholder: string }}
 */
export const pending = (note, placeholder = 'To be confirmed') => ({ __pending: true, note, placeholder });

/** @param {unknown} value */
export const isPending = (value) =>
  !!value && typeof value === 'object' && /** @type {any} */ (value).__pending === true;

/** Plain text for a value that may be pending. */
export const textOf = (value) => (isPending(value) ? value.placeholder : value);
