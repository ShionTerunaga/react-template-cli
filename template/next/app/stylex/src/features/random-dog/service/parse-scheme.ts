import { createErr, createOk, type Result } from "ts-utility-kit/result";
import type { RandomDogRes } from "../model/random-dog";
import { createSome, type Option } from "ts-utility-kit/option";
import { fetcherErrors } from "@/shared/error/catalog";
import type { FetcherError } from "@/shared/error/fetcher";

export function parseScheme(
    scheme: RandomDogRes
): Result<Option<RandomDogRes>, FetcherError> {
    if (scheme.status !== "success") {
        return createErr(fetcherErrors.parseFailed);
    }

    return createOk(createSome(scheme));
}
