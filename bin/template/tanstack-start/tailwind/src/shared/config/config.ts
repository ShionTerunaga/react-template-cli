import { optionConversion } from "ts-utility-kit/option";

export const appConfig = {
    apiKey: optionConversion("/api/characters"),
    pokemonProxyUrl: optionConversion("/api/pokemon"),
};
