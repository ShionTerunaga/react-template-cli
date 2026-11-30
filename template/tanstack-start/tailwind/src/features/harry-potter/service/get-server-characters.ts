import { createServerFn } from "@tanstack/react-start";
import { optionConversion, isNone } from "ts-utility-kit/option";
import { isErr } from "ts-utility-kit/result";
import { getCharacterByUrl } from "./get-character";
import type { APIView } from "../model/model-view";

export const getServerCharacters = createServerFn({ method: "GET" }).handler(
    async (): Promise<Array<APIView>> => {
        const result = await getCharacterByUrl(optionConversion(process.env.API_KEY), "no-store");

        if (isErr(result)) {
            throw new Error(result.err.message);
        }

        return isNone(result.value) ? [] : result.value.value;
    },
);
