import { fetcherErrors, httpErrors, type HttpStatus } from "./catalog";

export type HttpError = (typeof httpErrors)[HttpStatus];
export type FetcherError =
    | HttpError
    | (typeof fetcherErrors)[keyof typeof fetcherErrors];

const errorsByStatus: Readonly<Partial<Record<number, HttpError>>> = httpErrors;

export function resolveHttpError(httpStatus: number): FetcherError {
    return errorsByStatus[httpStatus] ?? fetcherErrors.unknown;
}
