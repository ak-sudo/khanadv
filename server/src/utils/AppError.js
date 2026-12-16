/** An error that is safe to show to API clients. */
export class AppError extends Error {
  /**
   * @param {number} status HTTP status code
   * @param {string} code Stable machine-readable code
   * @param {string} message Human-readable, non-sensitive message
   * @param {Record<string,string>} [fields] Per-field validation messages
   */
  constructor(status, code, message, fields) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export const notFound = (what = 'Resource') => new AppError(404, 'not_found', `${what} not found.`);
export const unauthorized = () => new AppError(401, 'unauthorized', 'Please sign in to continue.');
export const forbidden = () => new AppError(403, 'forbidden', 'You do not have permission to do that.');
