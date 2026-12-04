/**
 * Generates the API client in src/lib/api/generated from apps/api/openapi.json (see openapi-ts.config.ts).
 * Run: npm run api:generate -w apps/web
 */
import { registerHooks } from "node:module";

// hey-api prints code through the TypeScript compiler API. The root TypeScript 7 is native and has none,
// so `typescript` resolves from this workspace, which pins TypeScript 6.
registerHooks({
    resolve: (specifier, context, nextResolve) =>
        nextResolve(
            specifier,
            specifier === "typescript" ? { ...context, parentURL: import.meta.url } : context
        ),
});

const { createClient } = await import("@hey-api/openapi-ts");
const { default: config } = await import("../openapi-ts.config.ts");

await createClient(() => config);
