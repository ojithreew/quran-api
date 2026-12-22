export class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.name = "HttpError";
    this.statusCode = statusCode;
  }
}

export function parsePositiveInteger(value, maximum, label) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed < 1 || parsed > maximum) {
    throw new HttpError(
      400,
      `${label} harus bilangan bulat antara 1 dan ${maximum}.`,
    );
  }

  return parsed;
}

export function parsePagination(query, total, maximumLimit = 114) {
  const limit =
    query.limit === undefined
      ? Math.min(25, maximumLimit)
      : Number(query.limit);
  const offset = query.offset === undefined ? 0 : Number(query.offset);

  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > maximumLimit ||
    !Number.isInteger(offset) ||
    offset < 0
  ) {
    throw new HttpError(
      400,
      `limit harus 1-${maximumLimit} dan offset harus bilangan bulat minimal 0.`,
    );
  }

  return { limit, offset, total };
}
