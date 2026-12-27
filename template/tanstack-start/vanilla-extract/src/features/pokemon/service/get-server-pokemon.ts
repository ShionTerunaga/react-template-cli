import { createServerFn } from "@tanstack/react-start";
import { optionConversion } from "ts-utility-kit/option";
import { getPokemonByUrl } from "./get-pokemon";
import { serverConfig } from "@/shared/config/config.server";

export const getServerPokemon = createServerFn({ method: "GET" }).handler(() =>
    getPokemonByUrl(optionConversion(serverConfig.pokemonApiUrl), "no-store"),
);
