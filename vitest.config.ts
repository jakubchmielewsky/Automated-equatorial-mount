import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        projects: ["apps/*/vitest.config.*.ts"],
        passWithNoTests: true,
        reporters: process.env.CI ? ["default", "junit"] : ["default"],
        outputFile: { junit: "coverage/junit.xml" },
        coverage: {
            provider: "v8",
            include: ["apps/*/src/**/*.{ts,svelte}"],
            exclude: ["**/*.test.ts", "**/scripts/**", "apps/api/src/server.ts"],
            reporter: ["text", "html", "lcov"],
        },
    },
});
