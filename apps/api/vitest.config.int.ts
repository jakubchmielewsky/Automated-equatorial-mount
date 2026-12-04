import { defineProject } from "vitest/config";

export default defineProject({
    test: {
        name: "api:int",
        include: ["src/**/*.int.test.ts"],
        restoreMocks: true,
        unstubEnvs: true,
    },
});
