import { AppError } from '../utils/AppError.js';

/**
 * Validate one part of the request with a Zod schema. Parsed values go to req.valid[part];
 * the raw input is never used by handlers.
 * @param {'body'|'query'|'params'} part
 * @param {import('zod').ZodType} schema
 */
export const validate = (part, schema) => (req, _res, next) => {
  const result = schema.safeParse(req[part] ?? {});
  if (!result.success) {
    /** @type {Record<string,string>} */
    const fields = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join('.') || '_';
      fields[key] ??= issue.message;
    }
    return next(new AppError(400, 'validation_failed', 'Some details need attention.', fields));
  }
  req.valid ??= {};
  req.valid[part] = result.data;
  next();
};
