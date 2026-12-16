import { AppError } from '../utils/AppError.js';
import { logger } from '../utils/logger.js';

export function notFoundHandler(_req, _res, next) {
  next(new AppError(404, 'not_found', 'The requested endpoint does not exist.'));
}

/**
 * Central error handler. Clients get a stable JSON shape with no stack traces,
 * database errors or internal paths.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  let error = err;
  if (!(err instanceof AppError)) {
    if (err?.type === 'entity.parse.failed') error = new AppError(400, 'invalid_json', 'The request body is not valid JSON.');
    else if (err?.type === 'entity.too.large') error = new AppError(413, 'payload_too_large', 'The request is too large.');
    else if (err?.status === 400 || err?.statusCode === 400) error = new AppError(400, 'bad_request', 'The request could not be processed.');
    else error = new AppError(500, 'server_error', 'Something went wrong on our side. Please try again later.');
  }

  if (error.status >= 500) {
    logger.error({ err: { name: err?.name, message: err?.message, stack: err?.stack }, requestId: req.id }, 'Unhandled error');
  }

  if (res.headersSent) return;
  res.status(error.status).json({
    ok: false,
    error: { code: error.code, message: error.message, ...(error.fields ? { fields: error.fields } : {}), requestId: req.id },
  });
}
