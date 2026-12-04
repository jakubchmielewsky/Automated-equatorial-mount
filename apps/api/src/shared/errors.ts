export type ErrorDetails = Record<string, unknown>;

export type ErrorStatus = 400 | 404 | 422 | 500;

export class AppError extends Error {
    readonly statusCode: ErrorStatus;
    readonly code: Uppercase<string>;
    readonly details?: ErrorDetails;

    constructor(
        statusCode: ErrorStatus,
        code: Uppercase<string>,
        message: string,
        details?: ErrorDetails
    ) {
        super(message);
        this.name = "AppError";
        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
    }
}

export type ErrorDefinition = { readonly status: ErrorStatus; readonly code: Uppercase<string> };

export function defineError<
    const S extends ErrorStatus,
    const C extends Uppercase<string>,
    A extends unknown[],
>(status: S, code: C, build: (...args: A) => { message: string; details?: ErrorDetails }) {
    const create = (...args: A) => {
        const { message, details } = build(...args);
        return new AppError(status, code, message, details);
    };
    return Object.assign(create, { status, code });
}

export const httpErrors = {
    routeNotFound: defineError(404, "ROUTE_NOT_FOUND", (method: string, url: string) => ({
        message: `Route ${method} ${url} not found.`,
    })),

    validationFailed: defineError(
        422,
        "VALIDATION_FAILED",
        (message: string, details: ErrorDetails) => ({
            message,
            details,
        })
    ),

    internal: defineError(500, "INTERNAL_ERROR", () => ({
        message: "An internal error occurred.",
    })),
} as const;
