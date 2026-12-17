import { createFileRoute } from "@tanstack/react-router";
import { pokemonQueryOptions } from "@/features/pokemon";
import { TanstackQueryError, TanstackQueryPending } from "@/pages/tanstack-query/tanstack-query";
import TanstackQuery from "@/pages/tanstack-query/tanstack-query";

export const Route = createFileRoute("/tanstack-query")({
    loader: ({ context }) => context.queryClient.ensureQueryData(pokemonQueryOptions),
    pendingComponent: TanstackQueryPending,
    errorComponent: TanstackQueryError,
    component: TanstackQuery,
});
