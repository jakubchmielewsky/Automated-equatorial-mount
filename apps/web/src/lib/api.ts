// The API client: SDK functions and types, TanStack Query options and keys, Valibot schemas.
// Everything under ./api/generated comes from `npm run api:generate -w apps/web`.
export type * from "./api/generated/index.ts";
export * from "./api/generated/valibot.gen.ts";
export { isErrorResponse, queryClient } from "./api/queryClient.ts";
