import { playwright } from "@vitest/browser-playwright";
import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            name: "web:browser",
            include: ["src/**/*.svelte.test.ts"],
            expect: { requireAssertions: true },
            browser: {
                enabled: true,
                provider: playwright(),
                instances: [{ browser: "chromium", headless: true }],
            },
        },
    })
);
