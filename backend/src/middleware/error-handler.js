function notFoundHandler(req, res) {
  res.status(404).json({ message: 'Route not found.' });
}

function errorHandler(error, req, res, next) {
  console.error('[Error]', error);
  if (res.headersSent) {
    return next(error);
  }

  const status = Number.isInteger(error.status) ? error.status : 500;
  const message = error.message || 'Internal server error.';

  return res.status(status).json({ message });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
