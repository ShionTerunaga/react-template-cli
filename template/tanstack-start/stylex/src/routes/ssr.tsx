import { createFileRoute } from "@tanstack/react-router";
import { isNone } from "ts-utility-kit/option";
import { isErr } from "ts-utility-kit/result";
import { getServerPokemon } from "@/features/pokemon";
import Ssr from "@/pages/ssr/ssr";

export const Route = createFileRoute("/ssr")({
    loader: async () => {
        const result = await getServerPokemon();

        if (isErr(result)) {
            throw new Error(result.err.message);
        }

        return isNone(result.value) ? [] : result.value.value;
    },
    component: SsrRoute,
});

function SsrRoute() {
    const data = Route.useLoaderData();

    return <Ssr pokemon={data} />;
}
