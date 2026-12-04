import { defineProject } from "vitest/config";

export default defineProject({
    test: {
        name: "api:unit",
        include: ["src/**/*.test.ts"],
        exclude: ["src/**/*.int.test.ts"],
        restoreMocks: true,
        unstubEnvs: true,
    },
});
