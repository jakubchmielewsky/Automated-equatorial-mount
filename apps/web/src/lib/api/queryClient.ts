import { QueryClient } from "@tanstack/svelte-query";
import type { ErrorResponse } from "./generated/types.gen.ts";

declare module "@tanstack/svelte-query" {
    interface Register {
        // API calls reject with the parsed error body; fetch itself throws a TypeError.
        defaultError: ErrorResponse | Error;
    }
}

/** Every non-2xx answer of the API; anything else is a transport failure. */
export function isErrorResponse(error: unknown): error is ErrorResponse {
    return typeof error === "object" && error !== null && "code" in error && "requestId" in error;
}

export function createQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 30_000,
                // A server's answer would only repeat; retry when the request got lost.
                retry: (failureCount, error) => !isErrorResponse(error) && failureCount < 3,
            },
        },
    });
}

// SPA without SSR: one client per tab, so a module singleton is shared by load functions and components.
export const queryClient = createQueryClient();
