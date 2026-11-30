import { createServerFn } from "@tanstack/react-start";
import { optionConversion } from "ts-utility-kit/option";
import { getPokemonByUrl } from "./get-pokemon";

export const getServerPokemon = createServerFn({ method: "GET" }).handler(
    () => getPokemonByUrl(optionConversion(process.env.POKEMON_API_URL), "no-store"),
);
