/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class AuthenticationService {

    /**
     * Verify & Introspect API Key
     * Check if an API key is valid and active, inspect assigned permissions/scopes, rate limits, and remaining daily quota without consuming request limits.
     * @returns any API key is valid and active
     * @throws ApiError
     */
    public static verifyApiKey({
xApiKey,
apikey,
}: {
/** Enterprise API key (Recommended format: nz_live_...) **/
xApiKey?: string,
/** Fallback API key via query string **/
apikey?: string,
}): CancelablePromise<{
success?: boolean;
valid?: boolean;
data?: {
key?: {
label?: string;
prefix?: string;
suffix?: string;
environment?: string;
scopes?: Array<string>;
ipRestricted?: boolean;
expiresAt?: string | null;
};
account?: {
username?: string;
plan?: string;
tier?: string;
};
quota?: {
dailyLimit?: number;
dailyUsed?: number;
dailyRemaining?: number;
resetDate?: string;
isQuotaExempt?: boolean;
};
};
message?: string;
}> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/auth/verify',
            headers: {
                'x-api-key': xApiKey,
            },
            query: {
                'apikey': apikey,
            },
            errors: {
                401: `Invalid or missing API key`,
                429: `Too many failed attempts (IP temporarily jailed)`,
            },
        });
    }

    /**
     * Verify & Introspect API Key
     * Check if an API key is valid and active, inspect assigned permissions/scopes, rate limits, and remaining daily quota without consuming request limits.
     * @returns any API key is valid and active
     * @throws ApiError
     */
    public static verifyApiKeyPost({
xApiKey,
apikey,
}: {
/** Enterprise API key (Recommended format: nz_live_...) **/
xApiKey?: string,
/** Fallback API key via query string **/
apikey?: string,
}): CancelablePromise<{
success?: boolean;
valid?: boolean;
data?: {
key?: {
label?: string;
prefix?: string;
suffix?: string;
environment?: string;
scopes?: Array<string>;
ipRestricted?: boolean;
expiresAt?: string | null;
};
account?: {
username?: string;
plan?: string;
tier?: string;
};
quota?: {
dailyLimit?: number;
dailyUsed?: number;
dailyRemaining?: number;
resetDate?: string;
isQuotaExempt?: boolean;
};
};
message?: string;
}> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/auth/verify',
            headers: {
                'x-api-key': xApiKey,
            },
            query: {
                'apikey': apikey,
            },
            errors: {
                401: `Invalid or missing API key`,
                429: `Too many failed attempts (IP temporarily jailed)`,
            },
        });
    }

}