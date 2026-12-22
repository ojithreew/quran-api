export function notFoundHandler(request, response) {
  response.status(404).json({
    error: "Route tidak ditemukan.",
    path: request.path,
  });
}

export function errorHandler(error, _request, response, _next) {
  const statusCode = Number.isInteger(error.statusCode)
    ? error.statusCode
    : Number.isInteger(error.status)
      ? error.status
      : 500;

  response.status(statusCode).json({
    error: statusCode === 500 ? "Terjadi kesalahan server." : error.message,
  });
}
