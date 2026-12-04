import { randomUUID } from "node:crypto";
import type { FastifyPluginAsync, FastifyRequest } from "fastify";
import fp from "fastify-plugin";

declare module "fastify" {
    interface FastifyRequest {
        /** Set by the error handler, read by the request's log line. */
        failure: { err: unknown; code: string } | null;
    }
}

export const REQUEST_ID_HEADER = "x-request-id";

// a proxy's id is reused only when it is safe to log and to echo back
const SAFE_REQUEST_ID = /^[\w.:-]{1,128}$/u;

export function requestIdOf(headers: Record<string, string | string[] | undefined>): string {
    const incoming = headers[REQUEST_ID_HEADER];

    return typeof incoming === "string" && SAFE_REQUEST_ID.test(incoming) ? incoming : randomUUID();
}

/**
 * One line per request, written once the response is sent — errors included — in place of Fastify's two.
 * Routes registered with `logLevel: "silent"` (docs) write none.
 */
const requestLogPlugin: FastifyPluginAsync = async (app) => {
    app.decorateRequest("failure", null);

    app.addHook("onSend", async (request, reply) => {
        reply.header(REQUEST_ID_HEADER, request.id);
    });

    app.addHook("onResponse", async (request, reply) => {
        const line = lineOf(request, reply.statusCode, Math.round(reply.elapsedTime));

        if (reply.statusCode >= 500)
            request.log.error({ ...line, err: request.failure?.err }, "request completed");
        else request.log.info(line, "request completed");
    });

    // no response is sent, so onResponse never runs; 499 is nginx's status for a client that left first
    app.addHook("onRequestAbort", async (request) => {
        request.log.info(
            { ...lineOf(request, 499, undefined), errorCode: "CLIENT_CLOSED_REQUEST" },
            "request completed"
        );
    });
};

function lineOf(request: FastifyRequest, statusCode: number, durationMs: number | undefined) {
    return {
        method: request.method,
        // the route template, not the URL: ids in paths would make every line unique
        route: request.routeOptions.url ?? "unmatched",
        statusCode,
        durationMs,
        errorCode: request.failure?.code,
    };
}

export default fp(requestLogPlugin, { name: "request-log" });
