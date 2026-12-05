import fastifySwagger, { type SwaggerTransform } from "@fastify/swagger";
import ScalarApiReference from "@scalar/fastify-api-reference";
import type { FastifyPluginAsync, FastifySchema } from "fastify";
import fp from "fastify-plugin";
import { type ErrorDefinition, httpErrors } from "../../shared/errors.ts";
import { errorResponses } from "./openapi.errors.ts";

declare module "fastify" {
    interface FastifySchema {
        errors?: readonly ErrorDefinition[];
    }
}

export const OPENAPI_DOCUMENT_PATH = "/openapi.json";
export const DOCS_PATH = "/docs";

export type OpenapiTag = { name: string; description: string };

const DESCRIPTION = `
Automated Equatorial Mount controls an equatorial telescope mount.

## Errors

Every non-2xx response is an \`ErrorResponse\`: a stable \`code\` to branch on, a human-readable \`message\`, optional \`details\` and the \`requestId\` to quote when reporting a problem. Invalid input is \`422 VALIDATION_FAILED\` with \`details.issues[]\` of \`{ path, code, message }\`.
`;

function documentedResponses(route: FastifySchema) {
    const validates = Boolean(route.body ?? route.params ?? route.querystring ?? route.headers);
    return {
        ...(route.response as Record<string, unknown> | undefined),
        ...errorResponses([
            ...(route.errors ?? []),
            ...(validates ? [httpErrors.validationFailed] : []),
            httpErrors.internal,
        ]),
    };
}

const transform: SwaggerTransform = ({ schema, url }) => {
    const route = schema as FastifySchema | undefined;
    if (!route || route.hide) return { schema, url };
    const { errors: _errors, ...request } = route;
    return { schema: { ...request, response: documentedResponses(route) }, url };
};

const openapiPlugin: FastifyPluginAsync<{ tags: OpenapiTag[] }> = async (app, { tags }) => {
    await app.register(fastifySwagger, {
        openapi: {
            openapi: "3.1.0",
            info: {
                title: "Automated Equatorial Mount API",
                version: "0.0.1",
                description: DESCRIPTION.trim(),
            },
            tags,
        },
        transform,
        // Component keys from $id instead of the default `def-<n>`.
        refResolver: {
            buildLocalReference: (json, _baseUri, _fragment, i) =>
                typeof json.$id === "string" ? json.$id : `def-${i}`,
        },
    });

    app.get(OPENAPI_DOCUMENT_PATH, { schema: { hide: true }, logLevel: "silent" }, () =>
        app.swagger()
    );

    await app.register(ScalarApiReference, {
        routePrefix: DOCS_PATH,
        logLevel: "silent",
        configuration: {
            proxyUrl: "",
            sources: [{ url: OPENAPI_DOCUMENT_PATH, title: "API", default: true }],
            theme: "deepSpace",
            showOperationId: true,
            orderSchemaPropertiesBy: "preserve",
        },
    });
};

export default fp(openapiPlugin, { name: "openapi" });
