/**
 * Controlled failures. Throw these from services; route handlers turn them
 * into the standard error envelope (see handlers.ts).
 */
export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode = 500,
    public readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class ValidationError extends AppError {
  constructor(fields: Record<string, string>) {
    super("Please check the highlighted fields.", 422, { fields });
    this.name = "ValidationError";
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(message, 403);
    this.name = "ForbiddenError";
  }
}

export class UnauthorisedError extends AppError {
  constructor(message = "Unauthorised") {
    super(message, 401);
    this.name = "UnauthorisedError";
  }
}

export class RateLimitError extends AppError {
  constructor(message = "Too many requests. Please WhatsApp us instead.") {
    super(message, 429);
    this.name = "RateLimitError";
  }
}

export class NotConfiguredError extends AppError {
  constructor(feature: string) {
    super(`${feature}: not enabled`, 404);
    this.name = "NotConfiguredError";
  }
}

export class StorageError extends AppError {
  constructor(message = "We couldn't save your enquiry. Please WhatsApp us instead.", details?: Record<string, unknown>) {
    super(message, 503, details);
    this.name = "StorageError";
  }
}
