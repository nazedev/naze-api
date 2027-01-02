/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import { ApiError, NazeConnectionError, NazeTimeoutError } from './ApiError';
import type { ApiRequestOptions } from './ApiRequestOptions';
import type { ApiResult } from './ApiResult';
import { CancelablePromise } from './CancelablePromise';
import type { OnCancel } from './CancelablePromise';
import type { OpenAPIConfig } from './OpenAPI';
import {
    DEFAULT_FALLBACK_COOLDOWN_MS,
    DEFAULT_TIMEOUT_MS,
    getOrderedBaseUrls,
    isGatewayErrorStatus,
    isIdempotentMethod,
    markPrimaryHealthy,
    markPrimaryUnhealthy,
    normalizeBaseUrl,
    shouldFailoverResponse,
} from './failover';
import {
    appendToFormData,
    createNazeMedia,
    isBinaryContentType,
    isBlobLike,
    isJsonContentType,
    normalizeJsonPayload,
} from './media';

// Synchronous per-call config slot for multi-instance Naze clients without mutating global OpenAPI
let pendingInstanceConfig: OpenAPIConfig | undefined;

export function runWithInstanceConfig<T>(config: OpenAPIConfig, fn: () => T): T {
    const prev = pendingInstanceConfig;
    pendingInstanceConfig = config;
    try {
        return fn();
    } finally {
        pendingInstanceConfig = prev;
    }
}

const isDefined = <T>(value: T | null | undefined): value is Exclude<T, null | undefined> => {
    return value !== undefined && value !== null;
};

const isString = (value: any): value is string => {
    return typeof value === 'string';
};

const isStringWithValue = (value: any): value is string => {
    return isString(value) && value !== '';
};

const isFormData = (value: any): value is FormData => {
    return typeof FormData !== 'undefined' && value instanceof FormData;
};

const base64 = (str: string): string => {
    try {
        return btoa(str);
    } catch {
        // @ts-ignore
        return Buffer.from(str).toString('base64');
    }
};

const getQueryString = (params: Record<string, any>): string => {
    const qs: string[] = [];

    const append = (key: string, value: any) => {
        qs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
    };

    const process = (key: string, value: any) => {
        if (isDefined(value)) {
            if (Array.isArray(value)) {
                value.forEach((v) => {
                    process(key, v);
                });
            } else if (typeof value === 'object') {
                Object.entries(value).forEach(([k, v]) => {
                    process(`${key}[${k}]`, v);
                });
            } else {
                append(key, value);
            }
        }
    };

    Object.entries(params).forEach(([key, value]) => {
        process(key, value);
    });

    if (qs.length > 0) {
        return `?${qs.join('&')}`;
    }

    return '';
};

const getUrl = (config: OpenAPIConfig, options: ApiRequestOptions, baseOverride?: string): string => {
    const encoder = config.ENCODE_PATH || encodeURI;

    const path = options.url
        .replace('{api-version}', config.VERSION)
        .replace(/{(.*?)}/g, (substring: string, group: string) => {
            if (options.path?.hasOwnProperty(group)) {
                return encoder(String(options.path[group]));
            }
            return substring;
        });

    const base = normalizeBaseUrl(baseOverride ?? config.BASE);
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const url = `${base}${normalizedPath}`;
    if (options.query) {
        return `${url}${getQueryString(options.query)}`;
    }
    return url;
};

const getFormData = (options: ApiRequestOptions): FormData | undefined => {
    if (options.formData) {
        const formData = new FormData();
        Object.entries(options.formData)
            .filter(([_, value]) => isDefined(value))
            .forEach(([key, value]) => {
                if (Array.isArray(value)) {
                    value.forEach((v) => appendToFormData(formData, key, v));
                } else {
                    appendToFormData(formData, key, value);
                }
            });
        return formData;
    }
    return undefined;
};

type Resolver<T> = (options: ApiRequestOptions) => Promise<T>;

const resolve = async <T>(options: ApiRequestOptions, resolver?: T | Resolver<T>): Promise<T | undefined> => {
    if (typeof resolver === 'function') {
        return (resolver as Resolver<T>)(options);
    }
    return resolver;
};

const getHeaders = async (
    config: OpenAPIConfig,
    options: ApiRequestOptions,
    hasFormData: boolean,
): Promise<Headers> => {
    const token = await resolve(options, config.TOKEN);
    const username = await resolve(options, config.USERNAME);
    const password = await resolve(options, config.PASSWORD);
    const additionalHeaders = await resolve(options, config.HEADERS);

    const headers = Object.entries({
        Accept: 'application/json, */*;q=0.8',
        ...additionalHeaders,
        ...options.headers,
    })
        .filter(([_, value]) => isDefined(value))
        .reduce(
            (acc, [key, value]) => ({
                ...acc,
                [key]: String(value),
            }),
            {} as Record<string, string>,
        );

    if (isStringWithValue(token) && !headers['Authorization'] && !headers['authorization']) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    if (isStringWithValue(username) && isStringWithValue(password)) {
        const credentials = base64(`${username}:${password}`);
        headers['Authorization'] = `Basic ${credentials}`;
    }

    if (hasFormData || isFormData(options.body)) {
        // Let fetch generate multipart/form-data boundary automatically
        delete headers['Content-Type'];
        delete headers['content-type'];
    } else if (options.body !== undefined && options.body !== null) {
        if (options.mediaType && !options.mediaType.toLowerCase().startsWith('multipart/form-data')) {
            headers['Content-Type'] = options.mediaType;
        } else if (isBlobLike(options.body)) {
            headers['Content-Type'] = options.body.type || 'application/octet-stream';
        } else if (options.body instanceof Uint8Array || options.body instanceof ArrayBuffer || ArrayBuffer.isView(options.body)) {
            headers['Content-Type'] = 'application/octet-stream';
        } else if (isString(options.body)) {
            headers['Content-Type'] = 'text/plain';
        } else {
            headers['Content-Type'] = 'application/json';
        }
    }

    return new Headers(headers);
};

const getRequestBody = (options: ApiRequestOptions): any => {
    if (options.body !== undefined && options.body !== null) {
        if (options.mediaType?.includes('/json')) {
            return JSON.stringify(normalizeJsonPayload(options.body));
        }
        if (
            isString(options.body) ||
            isBlobLike(options.body) ||
            isFormData(options.body) ||
            options.body instanceof Uint8Array ||
            options.body instanceof ArrayBuffer ||
            ArrayBuffer.isView(options.body)
        ) {
            return options.body;
        }
        return JSON.stringify(normalizeJsonPayload(options.body));
    }
    return undefined;
};

const collectHeaders = (headers: Headers): Record<string, string> => {
    const out: Record<string, string> = {};
    headers.forEach((value, key) => {
        out[key.toLowerCase()] = value;
    });
    return out;
};

export const sendRequest = async (
    config: OpenAPIConfig,
    options: ApiRequestOptions,
    url: string,
    body: any,
    formData: FormData | undefined,
    headers: Headers,
    cancelController: { current?: AbortController },
    isCancelled: () => boolean,
): Promise<Response> => {
    const controller = new AbortController();
    cancelController.current = controller;

    if (isCancelled()) {
        controller.abort();
    }

    const requestInit: RequestInit = {
        headers,
        body: body ?? formData,
        method: options.method,
        signal: controller.signal,
    };

    if (config.WITH_CREDENTIALS) {
        requestInit.credentials = config.CREDENTIALS;
    }

    const timeoutMs = config.TIMEOUT ?? DEFAULT_TIMEOUT_MS;
    let timedOut = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (Number.isFinite(timeoutMs) && timeoutMs > 0) {
        timer = setTimeout(() => {
            timedOut = true;
            controller.abort();
        }, timeoutMs);
        if (typeof (timer as any)?.unref === 'function') {
            (timer as any).unref();
        }
    }

    try {
        return await fetch(url, requestInit);
    } catch (err: any) {
        if (timedOut && !isCancelled()) {
            throw new NazeTimeoutError(`Request timed out after ${timeoutMs}ms`, url, timeoutMs, err);
        }
        if (isCancelled()) {
            throw err;
        }
        const msg = err?.message ? `Network request failed: ${err.message}` : 'Network request failed';
        throw new NazeConnectionError(msg, url, err, false);
    } finally {
        if (timer !== undefined) {
            clearTimeout(timer);
        }
        if (cancelController.current === controller) {
            cancelController.current = undefined;
        }
    }
};

const getResponseHeader = (response: Response, responseHeader?: string): string | undefined => {
    if (responseHeader) {
        const content = response.headers.get(responseHeader);
        if (isString(content)) {
            return content;
        }
    }
    return undefined;
};

const getResponseBody = async (
    response: Response,
    finalUrl: string,
    headersRecord: Record<string, string>,
): Promise<any> => {
    if (response.status === 204 || response.status === 205) {
        return undefined;
    }

    const contentType = response.headers.get('Content-Type');
    const contentDisposition = response.headers.get('Content-Disposition');

    if (isJsonContentType(contentType)) {
        const text = await response.text();
        if (!text) return undefined;
        try {
            return JSON.parse(text);
        } catch {
            return text;
        }
    }

    if (response.ok && isBinaryContentType(contentType, contentDisposition)) {
        const arrayBuf = await response.arrayBuffer();
        return createNazeMedia(new Uint8Array(arrayBuf), {
            contentType,
            contentDisposition,
            status: response.status,
            url: finalUrl,
            headers: headersRecord,
        });
    }

    // Fallback: inspect text (attempt JSON parse if Content-Type was missing but payload looks like JSON)
    const text = await response.text();
    if (!text) return undefined;
    const trimmed = text.trim();
    if (!contentType && (trimmed.startsWith('{') || trimmed.startsWith('['))) {
        try {
            return JSON.parse(trimmed);
        } catch {
            return text;
        }
    }
    return text;
};

const catchErrorCodes = (options: ApiRequestOptions, result: ApiResult): void => {
    const errors: Record<number, string> = {
        400: 'Bad Request',
        401: 'Unauthorized',
        403: 'Forbidden',
        404: 'Not Found',
        408: 'Request Timeout',
        413: 'Payload Too Large',
        422: 'Unprocessable Entity',
        429: 'Too Many Requests',
        500: 'Internal Server Error',
        502: 'Bad Gateway',
        503: 'Service Unavailable',
        504: 'Gateway Timeout',
        ...options.errors,
    };

    const mappedMessage = errors[result.status];
    if (mappedMessage) {
        throw new ApiError(result, mappedMessage);
    }

    if (!result.ok) {
        throw new ApiError(result);
    }

    // Defensive check: reject explicit { success: false } payloads even if HTTP 200
    if (
        result.body &&
        typeof result.body === 'object' &&
        !(result.body instanceof Uint8Array) &&
        result.body.success === false
    ) {
        throw new ApiError(result);
    }
};

/**
 * Request method
 * @param config The OpenAPI configuration object
 * @param options The request options from the service
 * @returns CancelablePromise<T>
 * @throws ApiError | NazeConnectionError | NazeTimeoutError
 */
export const request = <T>(config: OpenAPIConfig, options: ApiRequestOptions): CancelablePromise<T> => {
    const effectiveConfig = pendingInstanceConfig ?? config;

    return new CancelablePromise(async (resolve, reject, onCancel) => {
        const activeController: { current?: AbortController } = {};
        onCancel(() => {
            activeController.current?.abort();
        });

        try {
            const primaryBase = normalizeBaseUrl(effectiveConfig.BASE);
            const fallbackBase = effectiveConfig.FALLBACK_BASE
                ? normalizeBaseUrl(effectiveConfig.FALLBACK_BASE)
                : undefined;
            const candidates = getOrderedBaseUrls(primaryBase, fallbackBase);
            const cooldownMs = effectiveConfig.FALLBACK_COOLDOWN_MS ?? DEFAULT_FALLBACK_COOLDOWN_MS;
            const hasFormData = Boolean(options.formData);
            const headers = await getHeaders(effectiveConfig, options, hasFormData);
            const idempotent = isIdempotentMethod(options.method);

            if (onCancel.isCancelled) {
                return;
            }

            let finalResponse: Response | undefined;
            let finalUrl = getUrl(effectiveConfig, options, candidates[0]);
            let prefetchedBody: any;
            let hasPrefetchedBody = false;
            let prefetchedHeaders: Record<string, string> | undefined;
            let lastError: unknown;

            for (let i = 0; i < candidates.length; i++) {
                if (onCancel.isCancelled) {
                    return;
                }

                const candidateBase = candidates[i];
                const isLastCandidate = i === candidates.length - 1;
                const attemptUrl = getUrl(effectiveConfig, options, candidateBase);
                const formData = getFormData(options);
                const body = getRequestBody(options);

                try {
                    const response = await sendRequest(
                        effectiveConfig,
                        options,
                        attemptUrl,
                        body,
                        formData,
                        headers,
                        activeController,
                        () => onCancel.isCancelled,
                    );

                    const contentType = response.headers.get('Content-Type');
                    let candidateBody: any;
                    let candidateHeaders: Record<string, string> | undefined;
                    let readCandidateBody = false;

                    if (shouldFailoverResponse(response.status, contentType)) {
                        if (!isLastCandidate) {
                            try {
                                await response.body?.cancel?.();
                            } catch {
                                // Ignore body drain errors during failover
                            }
                            continue;
                        }
                    } else if (isGatewayErrorStatus(response.status) && isJsonContentType(contentType)) {
                        // Inspect JSON 502/503/504 once to detect Cloudflare RFC 7807 JSON gateway errors
                        candidateHeaders = collectHeaders(response.headers);
                        candidateBody = await getResponseBody(response, attemptUrl, candidateHeaders);
                        readCandidateBody = true;
                        if (!isLastCandidate && shouldFailoverResponse(response.status, contentType, candidateBody)) {
                            continue;
                        }
                    }

                    const isFailoverStatus = shouldFailoverResponse(
                        response.status,
                        contentType,
                        readCandidateBody ? candidateBody : undefined,
                    );

                    // Update sticky failover state based on which origin answered
                    if (fallbackBase) {
                        if (candidateBase === primaryBase) {
                            markPrimaryHealthy(primaryBase, fallbackBase);
                        } else if (
                            candidateBase === fallbackBase &&
                            candidates[0] === primaryBase &&
                            !isFailoverStatus
                        ) {
                            markPrimaryUnhealthy(primaryBase, fallbackBase, cooldownMs);
                        }
                    }

                    finalResponse = response;
                    finalUrl = attemptUrl;
                    if (readCandidateBody) {
                        prefetchedBody = candidateBody;
                        prefetchedHeaders = candidateHeaders;
                        hasPrefetchedBody = true;
                    }
                    break;
                } catch (err) {
                    if (onCancel.isCancelled) {
                        return;
                    }
                    lastError = err;
                    // Write-safety: never replay timed-out non-idempotent POST/PUT/PATCH/DELETE
                    if (err instanceof NazeTimeoutError && !idempotent) {
                        break;
                    }
                    if (!isLastCandidate) {
                        continue;
                    }
                }
            }

            if (!finalResponse) {
                throw lastError ?? new NazeConnectionError('Network request failed', finalUrl);
            }

            if (!onCancel.isCancelled) {
                const headersRecord = prefetchedHeaders ?? collectHeaders(finalResponse.headers);
                const responseBody = hasPrefetchedBody
                    ? prefetchedBody
                    : await getResponseBody(finalResponse, finalUrl, headersRecord);
                const responseHeader = getResponseHeader(finalResponse, options.responseHeader);

                const result: ApiResult = {
                    url: finalUrl,
                    ok: finalResponse.ok,
                    status: finalResponse.status,
                    statusText: finalResponse.statusText,
                    body: responseHeader ?? responseBody,
                    headers: headersRecord,
                };

                catchErrorCodes(options, result);

                resolve(result.body);
            }
        } catch (error) {
            reject(error);
        }
    });
};
