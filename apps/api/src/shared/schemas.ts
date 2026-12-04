import { Type, type Static, type TSchema, type TSchemaOptions } from "typebox";

export const stringEnum = <const T extends readonly string[]>(
    values: T,
    options?: TSchemaOptions
) => Type.Unsafe<T[number]>({ type: "string", enum: values, ...options });

type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;

/** Ties a schema to a domain type; typecheck fails when they drift apart. */
export const schemaOf =
    <T>() =>
    <S extends TSchema>(
        schema: S &
            (Same<Static<S>, T> extends true ? unknown : { staticTypeMismatch: [Static<S>, T] })
    ) =>
        schema;

export function ref<T extends TSchema>(schema: T, options?: { description?: string }) {
    const { $id } = schema as { $id?: string };
    if (!$id) throw new Error("ref() requires a schema with $id");
    return Type.Unsafe<Static<T>>({ $ref: $id, ...options });
}

export const ErrorResponseSchema = Type.Object(
    {
        code: Type.String({
            description: "Stable error code to branch on",
            examples: ["VALIDATION_FAILED"],
        }),
        message: Type.String({ description: "Human-readable explanation; not stable" }),
        details: Type.Optional(Type.Record(Type.String(), Type.Unknown())),
        requestId: Type.String({ description: "Quote it when reporting a problem" }),
    },
    { $id: "ErrorResponse", description: "Envelope of every non-2xx response" }
);

export type ErrorResponse = Static<typeof ErrorResponseSchema>;

export const sharedComponents = [ErrorResponseSchema];
