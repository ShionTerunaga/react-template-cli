import { useSuspenseQuery } from "@tanstack/react-query";
import { isNone } from "ts-utility-kit/option";
import { isErr } from "ts-utility-kit/result";
import { PokemonCardListView, pokemonQueryOptions } from "@/features/pokemon";
import { Box } from "@/lib/ui";
import { ja } from "@/shared/lang/ja";

export function TanstackQueryPending() {
    return <Box>{ja.app.common.loading}</Box>;
}

export function TanstackQueryError({ error }: { error: unknown }) {
    const message = error instanceof Error ? error.message : "不明なエラーが発生しました";

    return <Box>{ja.app.common.errorPrefix + message}</Box>;
}

function TanstackQuery() {
    const { data: pokemon } = useSuspenseQuery(pokemonQueryOptions);

    if (isErr(pokemon)) {
        return <Box>{ja.app.common.errorPrefix + pokemon.err.message}</Box>;
    }

    if (isNone(pokemon.value)) {
        return <Box>{ja.app.common.noPokemon}</Box>;
    }

    return (
        <main>
            <PokemonCardListView pokemon={pokemon.value.value} title={ja.app.pokemonQuery.title} />
        </main>
    );
}

export default TanstackQuery;
