/**
 * Centralized error handler middleware.
 * Must be registered last in Express.
 */
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal server error.';

  if (process.env.NODE_ENV !== 'production') {
    console.error(`[${req.method}] ${req.path} →`, err);
  }

  return res.status(status).json({ error: message });
};

module.exports = errorHandler;
