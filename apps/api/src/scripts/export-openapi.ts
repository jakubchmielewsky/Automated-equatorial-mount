import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createApp } from "../app.ts";
import { loadEnvs } from "../core/envs.ts";
import { createLogger } from "../core/logger.ts";

const OUTPUT = resolve(import.meta.dirname, "../../openapi.json");

const envs = loadEnvs({ LOG_LEVEL: "silent", DOCS_ENABLED: "true" });

const app = await createApp(envs, createLogger(envs, "api"));
await app.ready();
writeFileSync(OUTPUT, `${JSON.stringify(app.swagger(), null, 4)}\n`);
await app.close();

process.stdout.write(`OpenAPI document → ${OUTPUT}\n`);
