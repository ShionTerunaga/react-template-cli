import { queryOptions } from "@tanstack/react-query";
import { getServerCharacters } from "../service/get-server-characters";
import type { SinglePageGetCharacters } from "./characters.type";

async function fetchCharacters(): Promise<Array<SinglePageGetCharacters>> {
    const characters = await getServerCharacters();
    return characters.map(({ id, image, name }) => ({ id, image, name }));
}

export const charactersQueryOptions = queryOptions({
    queryKey: ["harry-potter", "characters"],
    queryFn: fetchCharacters,
    staleTime: 60_000,
});
