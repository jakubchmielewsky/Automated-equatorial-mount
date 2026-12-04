import fastifyCors from "@fastify/cors";
import { type FastifyBaseLogger, fastify, LogController } from "fastify";
import type { Envs } from "./core/envs.ts";
import errorHandlerPlugin from "./core/http/errorHandler.plugin.ts";
import openapiPlugin from "./core/http/openapi.plugin.ts";
import requestLogPlugin, { requestIdOf } from "./core/http/requestLog.plugin.ts";
import { validationOptions } from "./core/http/validation.ts";
import { sharedComponents } from "./shared/schemas.ts";

// FastifyBaseLogger, not pino's Logger: the latter would leak into FastifyInstance's generics.
export async function createApp(envs: Envs, logger: FastifyBaseLogger) {
    const app = fastify({
        loggerInstance: logger,
        // requestLog.plugin.ts writes one line per request instead of Fastify's two
        logController: new LogController({
            disableRequestLogging: true,
            requestIdLogLabel: "requestId",
        }),
        genReqId: (request) => requestIdOf(request.headers),
        ...validationOptions,
    });

    // Root-level so every route and the OpenAPI document can $ref them.
    for (const schema of sharedComponents) app.addSchema(schema);

    await app.register(requestLogPlugin);
    await app.register(errorHandlerPlugin);

    await app.register(fastifyCors, { origin: envs.trustedOrigins });

    if (envs.docsEnabled) {
        // has to be registered before routes to catch their registration and add them to docs
        await app.register(openapiPlugin, { tags: [] });
    }

    return app;
}
