import { Type } from "typebox";
import type { ErrorDefinition, ErrorStatus } from "../../shared/errors.ts";
import { type ErrorResponse, ErrorResponseSchema, ref } from "../../shared/schemas.ts";

const ERROR_DESCRIPTIONS: Record<ErrorStatus, string> = {
    400: "Bad request",
    404: "Resource not found",
    422: "Request is well-formed but invalid",
    500: "Unexpected server error",
};

export function errorResponses(errors: readonly ErrorDefinition[]) {
    const codesByStatus = new Map<ErrorStatus, Set<string>>();
    for (const { status, code } of errors) {
        codesByStatus.set(status, (codesByStatus.get(status) ?? new Set()).add(code));
    }

    return Object.fromEntries(
        [...codesByStatus].map(([status, codes]) => [
            status,
            Type.Unsafe<ErrorResponse>({
                description: ERROR_DESCRIPTIONS[status],
                allOf: [
                    ref(ErrorResponseSchema),
                    { properties: { code: { type: "string", enum: [...codes] } } },
                ],
            }),
        ])
    );
}
