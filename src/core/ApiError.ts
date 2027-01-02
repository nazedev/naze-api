/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResult } from './ApiResult';

export interface NazeErrorDetail {
    field?: string;
    issue?: string;
    message?: string;
}

const HTTP_STATUS_MESSAGES: Record<number, string> = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    405: 'Method Not Allowed',
    408: 'Request Timeout',
    413: 'Payload Too Large',
    422: 'Unprocessable Entity',
    429: 'Too Many Requests',
    500: 'Internal Server Error',
    502: 'Bad Gateway',
    503: 'Service Unavailable',
    504: 'Gateway Timeout',
};

function getHeaderCI(headers: Record<string, string> | undefined, name: string): string | undefined {
    if (!headers) return undefined;
    const lower = name.toLowerCase();
    for (const [k, v] of Object.entries(headers)) {
        if (k.toLowerCase() === lower) return v;
    }
    return undefined;
}

function extractMessageFromBody(body: any, fallback: string): string {
    if (!body) return fallback;
    if (typeof body === 'string') {
        const trimmed = body.trim();
        if (!trimmed || /^\s*<!doctype|^\s*<html/i.test(trimmed)) return fallback;
        return trimmed.slice(0, 300);
    }
    if (typeof body === 'object') {
        if (typeof body.message === 'string' && body.message.trim()) return body.message.trim();
        if (typeof body.error === 'string' && body.error.trim()) return body.error.trim();
        if (body.error && typeof body.error === 'object' && typeof body.error.message === 'string' && body.error.message.trim()) {
            return body.error.message.trim();
        }
        if (typeof body.detail === 'string' && body.detail.trim()) return body.detail.trim();
        if (typeof body.title === 'string' && body.title.trim()) return body.title.trim();
    }
    return fallback;
}

export class NazeError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'NazeError';
    }
}

export class NazeConnectionError extends NazeError {
    public readonly url: string;
    public readonly isTimeout: boolean;

    constructor(message: string, url: string, cause?: unknown, isTimeout = false) {
        super(message);
        this.name = isTimeout ? 'NazeTimeoutError' : 'NazeConnectionError';
        this.url = url;
        this.isTimeout = isTimeout;
        if (cause !== undefined) {
            (this as any).cause = cause;
        }
    }
}

export class NazeTimeoutError extends NazeConnectionError {
    public readonly timeoutMs: number;

    constructor(message: string, url: string, timeoutMs: number, cause?: unknown) {
        super(message, url, cause, true);
        this.name = 'NazeTimeoutError';
        this.timeoutMs = timeoutMs;
    }
}

export class ApiError extends NazeError {
    public readonly url: string;
    public readonly status: number;
    public readonly upstreamStatus?: number;
    public readonly statusText: string;
    public readonly body: any;
    public readonly headers: Record<string, string>;
    public readonly code: string;
    public readonly target: string | null;
    public readonly details: NazeErrorDetail[];
    public readonly requestId?: string;
    public readonly retryAfter?: number;

    public readonly isAuthError: boolean;
    public readonly isRateLimit: boolean;
    public readonly isValidationError: boolean;
    public readonly isNotFound: boolean;
    public readonly isUpstreamError: boolean;
    public readonly isTimeout: boolean;

    constructor(response: ApiResult, fallbackMessage?: string) {
        const body = response.body;
        const headers = response.headers || {};

        const xUpstreamRaw = getHeaderCI(headers, 'x-upstream-status');
        const xUpstreamNum = xUpstreamRaw && /^\d{3}$/.test(xUpstreamRaw.trim()) ? Number(xUpstreamRaw.trim()) : undefined;
        const bodyCodeNum = typeof body?.code === 'number' && body.code >= 400 ? body.code : undefined;
        const upstreamStatus = xUpstreamNum ?? (bodyCodeNum && bodyCodeNum !== response.status ? bodyCodeNum : undefined);
        const effectiveStatus = upstreamStatus ?? response.status;

        const defaultMsg =
            fallbackMessage ||
            HTTP_STATUS_MESSAGES[effectiveStatus] ||
            response.statusText ||
            `HTTP ${effectiveStatus}`;
        const resolvedMessage = extractMessageFromBody(body, defaultMsg);

        super(resolvedMessage);

        this.name = 'ApiError';
        this.url = response.url;
        this.status = response.status;
        this.upstreamStatus = upstreamStatus;
        this.statusText = response.statusText || HTTP_STATUS_MESSAGES[response.status] || '';
        this.body = body;
        this.headers = headers;

        const rawErrObj = body && typeof body === 'object' && body.error && typeof body.error === 'object' ? body.error : undefined;
        this.code =
            (typeof rawErrObj?.code === 'string' && rawErrObj.code) ||
            (typeof body?.error === 'string' && /^[A-Z0-9_]+$/.test(body.error) ? body.error : undefined) ||
            `HTTP_${effectiveStatus}`;
        this.target = typeof rawErrObj?.target === 'string' ? rawErrObj.target : null;
        this.details = Array.isArray(rawErrObj?.details) ? rawErrObj.details : [];
        this.requestId = typeof body?.meta?.requestId === 'string' ? body.meta.requestId : undefined;

        const retryRaw = getHeaderCI(headers, 'retry-after');
        this.retryAfter = retryRaw && /^\d+$/.test(retryRaw.trim()) ? Number(retryRaw.trim()) : undefined;

        this.isAuthError = response.status === 401 || response.status === 403;
        this.isRateLimit = response.status === 429;
        this.isValidationError = response.status === 400 || response.status === 422;
        this.isNotFound = response.status === 404;
        this.isTimeout = effectiveStatus === 504 || this.code === 'UPSTREAM_TIMEOUT';
        this.isUpstreamError = effectiveStatus === 502 || effectiveStatus === 503 || effectiveStatus === 504;
    }

    public toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            upstreamStatus: this.upstreamStatus,
            code: this.code,
            target: this.target,
            details: this.details,
            requestId: this.requestId,
            retryAfter: this.retryAfter,
            url: this.url,
        };
    }
}

export { ApiError as NazeApiError };
