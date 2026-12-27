import { isSome } from "ts-utility-kit/option";
import { PokemonCardListView, useSinglePagePokemon } from "@/features/pokemon";
import { Box } from "@/lib/ui";
import { ja } from "@/shared/lang/ja";

function ReactFetch() {
    const pokemonState = useSinglePagePokemon();

    if (pokemonState.isLoading) {
        return <Box>{ja.app.common.loading}</Box>;
    }

    if (isSome(pokemonState.error)) {
        return <Box>{ja.app.common.errorPrefix + pokemonState.error.value.message}</Box>;
    }

    return (
        <main>
            <PokemonCardListView
                pokemon={pokemonState.pokemon}
                title={ja.app.pokemonDynamicFetch.title}
            />
        </main>
    );
}

export default ReactFetch;
