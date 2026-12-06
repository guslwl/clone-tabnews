export class InternalServerError extends Error {
  constructor({ cause, statusCode }) {
    super("An unexpected error has occurred", {
      cause,
    });

    this.name = "InternalServerError";
    this.action = "Get in touch with support";
    this.statusCode = statusCode || 500;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}

export class ServiceError extends Error {
  constructor({ cause, message }) {
    super(message || "Service temporarily unavailable", {
      cause,
    });

    this.name = "ServiceError ";
    this.action = "Verify if the service is available";
    this.statusCode = 503;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}

export class MethodNotAllowedError extends Error {
  constructor() {
    super("This method is not allowed");

    this.name = "MethodNotAllowedError";
    this.action = "Check documentation";
    this.statusCode = 405;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}
