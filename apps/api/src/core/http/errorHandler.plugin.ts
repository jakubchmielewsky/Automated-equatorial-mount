import type { FastifyError, FastifyPluginAsync, FastifyReply, FastifyRequest } from "fastify";
import fp from "fastify-plugin";
import { AppError, type ErrorStatus, httpErrors } from "../../shared/errors.ts";
import type { ErrorResponse } from "../../shared/schemas.ts";
import { validationError } from "./validation.ts";

function toAppError(error: unknown): AppError {
    if (error instanceof AppError) return error;

    const { validation, validationContext, statusCode, code, message } =
        error as Partial<FastifyError>;

    if (validation) return validationError(validationContext, validation);

    // Errors minted by @fastify/error (415, 413, 400 body parse, ...) are safe to forward as-is.
    if (typeof statusCode === "number" && statusCode < 500 && code) {
        return new AppError(
            statusCode as ErrorStatus,
            code as Uppercase<string>,
            message ?? "The request failed."
        );
    }

    return httpErrors.internal();
}

function send(reply: FastifyReply, request: FastifyRequest, error: AppError) {
    const { statusCode, code, message, details } = error;
    const response: ErrorResponse = { code, message, details, requestId: request.id };
    return reply
        .status(statusCode)
        .type("application/json; charset=utf-8")
        .send(JSON.stringify(response));
}

const errorHandlerPlugin: FastifyPluginAsync = async (app) => {
    app.setErrorHandler((error, request, reply) => {
        const appError = toAppError(error);
        const { code } = appError;

        // logged once, in the request's line (requestLog.plugin.ts)
        request.failure = { err: error, code };

        return send(reply, request, appError);
    });

    app.setNotFoundHandler((request, reply) => {
        const error = httpErrors.routeNotFound(request.method, request.url);
        request.failure = { err: null, code: error.code };
        return send(reply, request, error);
    });
};

export default fp(errorHandlerPlugin, { name: "error-handler" });
