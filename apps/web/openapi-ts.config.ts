import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
    // Exported by `npm run openapi -w apps/api`; generating from a file keeps the build independent of a running API.
    input: "../api/openapi.json",
    output: {
        path: "src/lib/api/generated",
        importFileExtension: ".ts",
        postProcess: ["oxfmt"],
    },
    plugins: [
        "@hey-api/client-fetch",
        "@hey-api/typescript",
        "@hey-api/sdk",
        "valibot",
        {
            name: "@tanstack/svelte-query",
            // One tag per operation (enforced in the API), so a tag invalidates a whole resource.
            queryKeys: { tags: true },
            infiniteQueryKeys: { tags: true },
        },
    ],
});
