function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  const payload = { error: { message, status } };

  if (process.env.NODE_ENV === "development") {
    payload.error.stack = err.stack;
  }

  // Log only server (5xx) errors for diagnostics
  if (status >= 500) {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  res.status(status).json(payload);
}

module.exports = errorHandler;
