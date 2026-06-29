export function notFound(req, res, next) {
  res.status(404).json({ message: `Not found: ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  if (process.env.NODE_ENV !== "production") console.error("[error]", err);
  res.status(status).json({
    message: err.message || "Server error",
    ...(err.details ? { details: err.details } : {}),
  });
}
