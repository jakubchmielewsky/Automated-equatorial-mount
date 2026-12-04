import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            name: "web:unit",
            environment: "node",
            include: ["src/**/*.test.ts"],
            exclude: ["src/**/*.svelte.test.ts"],
            expect: { requireAssertions: true },
        },
    })
);
