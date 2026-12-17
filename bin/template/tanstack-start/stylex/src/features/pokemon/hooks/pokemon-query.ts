import { queryOptions } from "@tanstack/react-query";
import { getServerPokemon } from "../service/get-server-pokemon";

export const pokemonQueryOptions = queryOptions({
    queryKey: ["pokemon", "list"],
    queryFn: () => getServerPokemon(),
    staleTime: 60_000,
});
