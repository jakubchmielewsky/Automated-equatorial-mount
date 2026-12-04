import { createApp } from "./app.ts";
import { loadEnvs } from "./core/envs.ts";
import { createLogger } from "./core/logger.ts";

const envs = loadEnvs();
const logger = createLogger(envs, "api");

const app = await createApp(envs, logger);

await app.listen({ port: envs.apiPort, host: envs.apiHost });

for (const signal of ["SIGINT", "SIGTERM"]) {
    process.once(signal, () => {
        app.close().then(
            () => process.exit(0),
            (err: unknown) => {
                app.log.error(err);
                process.exit(1);
            }
        );
    });
}
