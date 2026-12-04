import { pino, stdSerializers } from "pino";
import type { Envs } from "./envs.ts";

/**
 * JSON lines on stdout; formatting (pino-pretty in dev) and shipping (a collector in prod) happen outside
 * the process. Level labels and ISO times read the same in every log backend.
 */
/**
 * The fields of an error worth reading; the standard serializer also copies every enumerable property, which
 * for a `DOMException` (AbortError, TimeoutError) is two dozen legacy constants.
 */
export function serializeError(error: unknown) {
    const { type, name, message, stack, code, statusCode, details, cause } =
        stdSerializers.errWithCause(error as Error) as Record<string, unknown>;

    return { type, name, message, stack, code, statusCode, details, cause };
}

export function createLogger(envs: Envs, name: "api") {
    return pino({
        name,
        level: envs.logLevel,
        timestamp: pino.stdTimeFunctions.isoTime,
        formatters: { level: (label) => ({ level: label }) },
        serializers: { err: serializeError },
    });
}

export type Logger = ReturnType<typeof createLogger>;
