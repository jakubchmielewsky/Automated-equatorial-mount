import { type Static, Type } from "typebox";
import { Value } from "typebox/value";
import { stringEnum } from "../shared/schemas.ts";

const EnvsSchema = Type.Object({
    // Runtime
    API_PORT: Type.Integer({ default: 3100 }),
    // Containers need 0.0.0.0; the default keeps a bare `npm run dev` off the network.
    API_HOST: Type.String({ minLength: 1, default: "localhost" }),
    LOG_LEVEL: stringEnum(["fatal", "error", "warn", "info", "debug", "trace", "silent"], {
        default: "info",
    }),
    DOCS_ENABLED: Type.Boolean({ default: false }),
    TRUSTED_ORIGINS: Type.String({ default: "" }),
});

type RawEnvs = Static<typeof EnvsSchema>;

const toEnvs = (raw: RawEnvs) => ({
    apiPort: raw.API_PORT,
    apiHost: raw.API_HOST,
    logLevel: raw.LOG_LEVEL,
    docsEnabled: raw.DOCS_ENABLED,
    trustedOrigins: raw.TRUSTED_ORIGINS.split(",").filter(Boolean),
});

export type Envs = ReturnType<typeof toEnvs>;

function fail(issues: string[]): never {
    console.error("Invalid environment variables:");
    for (const issue of issues) console.error(`  ✖ ${issue}`);
    process.exit(1);
}

/** Called from entrypoints only; importing this module must stay free of side effects. */
export function loadEnvs(source: NodeJS.ProcessEnv = process.env): Envs {
    // Spread, not Value.Clone: Clone returns process.env itself, so the pipeline would write back into it
    // (values coerced to strings, unknown variables deleted). Default before Convert: Convert turns a missing boolean into false.
    const raw = Value.Convert(
        EnvsSchema,
        Value.Default(EnvsSchema, Value.Clean(EnvsSchema, { ...source }))
    );

    if (!Value.Check(EnvsSchema, raw)) {
        fail(
            Value.Errors(EnvsSchema, raw).map(
                ({ instancePath, message }) => `${instancePath.slice(1) || "(root)"}: ${message}`
            )
        );
    }

    return toEnvs(raw);
}
