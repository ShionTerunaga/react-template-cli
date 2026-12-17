import { PokemonCardListView } from "@/features/pokemon";
import type { PokemonView } from "@/features/pokemon";
import { ja } from "@/shared/lang/ja";

interface SsrProps {
    pokemon: Array<PokemonView>;
}

function Ssr({ pokemon }: SsrProps) {
    return (
        <main>
            <PokemonCardListView pokemon={pokemon} title={ja.app.ssr.pokemonTitle} />
        </main>
    );
}

export default Ssr;
