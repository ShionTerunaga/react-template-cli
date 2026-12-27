import * as v from "valibot";
import type { Result } from "ts-utility-kit/result";
import {
    isErr,
    checkPromiseReturn,
    createErr,
    createOk
} from "ts-utility-kit/result";
import type { Option } from "ts-utility-kit/option";
import { createNone, createSome, isNone } from "ts-utility-kit/option";
import { fetcherErrors } from "@/shared/error/catalog";
import { resolveHttpError, type FetcherError } from "@/shared/error/fetcher";

export async function fetcher<T extends v.GenericSchema>({
    url,
    scheme,
    cache
}: {
    url: Option<string>;
    scheme: T;
    cache?: RequestCache;
}): Promise<Result<Option<v.InferOutput<T>>, FetcherError>> {
    if (isNone(url)) {
        return createErr(fetcherErrors.missingUrl);
    }

    const res = await checkPromiseReturn({
        fn: () => fetch(url.value, { cache }),
        err: (e) => {
            console.error(e);
            return createErr(fetcherErrors.fetchFailed);
        }
    });

    if (isErr(res)) {
        return res;
    }

    if (!res.value.ok) {
        return createErr(resolveHttpError(res.value.status));
    }

    const resValue = await res.value.json();

    const judgeType = v.safeParse(scheme, resValue);

    if (!judgeType.success) {
        return createErr(fetcherErrors.invalidSchema);
    }

    const okValue = judgeType.output;

    if (okValue === undefined || okValue === null) {
        return createOk(createNone());
    }

    return createOk(createSome(okValue));
}
