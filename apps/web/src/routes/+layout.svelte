<script lang="ts">
    import "../app.css";
    import { QueryClientProvider } from "@tanstack/svelte-query";
    import { SvelteQueryDevtools } from "@tanstack/svelte-query-devtools";
    import { ModeWatcher } from "mode-watcher";
    import { queryClient } from "#lib/api.ts";
    import type { LayoutProps } from "./$types";

    let { children }: LayoutProps = $props();
</script>

<ModeWatcher />
<QueryClientProvider client={queryClient}>
    {@render children()}
    <!-- dev only: in production it renders an empty div and never loads the panel -->
    <SvelteQueryDevtools />
</QueryClientProvider>
