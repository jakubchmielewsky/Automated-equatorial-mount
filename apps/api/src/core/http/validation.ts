import { AjvCompiler } from "@fastify/ajv-compiler";
import type {
    FastifySchemaCompiler,
    FastifySchemaValidationError,
    FastifyServerOptions,
} from "fastify";
import { httpErrors } from "../../shared/errors.ts";

const buildFromPool = AjvCompiler();

// Typed as Ajv's compile(schema), but Fastify calls it with the route definition.
type RouteCompiler = FastifySchemaCompiler<unknown>;

/**
 * Querystring, params and headers arrive as strings and need coercion; a JSON body must already carry the right types.
 * A custom builder makes Fastify skip lowercasing `headers` schemas, so their keys must be written lowercase.
 */
const buildValidator: typeof buildFromPool = (externalSchemas, options = {}) => {
    // Also narrows `options`, so customOptions below are Ajv's, not JTD's.
    if (options.mode === "JTD") throw new Error("JTD schemas are not supported");

    const coercing = buildFromPool(externalSchemas, options) as unknown as RouteCompiler;
    const strict = buildFromPool(externalSchemas, {
        ...options,
        customOptions: { ...options.customOptions, coerceTypes: false },
    }) as unknown as RouteCompiler;

    const compile: RouteCompiler = (route) =>
        (route.httpPart === "body" ? strict : coercing)(route);

    return compile as unknown as ReturnType<typeof buildFromPool>;
};

export const validationOptions = {
    ajv: { customOptions: { discriminator: true } },
    schemaController: { compilersFactory: { buildValidator } },
} satisfies FastifyServerOptions;

// "/headers/x-a" → "headers.x-a"; `required` points at the parent, so append the missing key.
function issuePath({ instancePath, keyword, params }: FastifySchemaValidationError) {
    const path = instancePath.slice(1).replaceAll("/", ".");
    if (keyword !== "required") return path;
    const missing = String(params.missingProperty);
    return path ? `${path}.${missing}` : missing;
}

const INVALID_PART: Partial<Record<string, string>> = {
    body: "The request body is invalid.",
    querystring: "The query string is invalid.",
    params: "The path parameters are invalid.",
    headers: "The request headers are invalid.",
};

export function validationError(
    context: string | undefined,
    errors: readonly FastifySchemaValidationError[]
) {
    const message = INVALID_PART[context ?? ""] ?? "The request is invalid.";
    return httpErrors.validationFailed(message, {
        in: context,
        issues: errors.map((error) => ({
            path: issuePath(error),
            code: error.keyword,
            message: error.message,
        })),
    });
}
