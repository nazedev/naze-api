/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class BypassService {

    /**
     * Bypass redirectlink
     * This endpoint provides a reliable bypassing service specifically designed to extract direct URLs from various intermediate redirect links. By securely interfacing with an external bypass API and seamlessly handling dynamic token generation, it allows the application to circumvent annoying redirect loops or ad-supported intermediate pages. The API validates the provided URL and automatically resolves the final destination, returning the direct link along with caching status. This feature is extremely beneficial for applications that aim to improve user experience by offering safe, ad-free, and instantaneous access to intended web resources.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static redirectlink({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/bypass/redirectlink',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Bypass skiplink
     * This endpoint offers an advanced link bypassing and unshortening capability. Designed to effortlessly navigate through captchas, redirect chains, ad-links, and shortened URLs, it automatically resolves target URLs to their final destination destinations.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static skiplink({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/bypass/skiplink',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Bypass turnstile
     * This endpoint offers an automated solver and token generation for Cloudflare's Turnstile verification. By accepting the target URL and sitekey, it generates or retrieves a valid Turnstile challenge token for automated workflows.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static turnstile({
url,
sitekey,
headers,
}: {
url: string,
sitekey: string,
headers?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/bypass/turnstile',
            query: {
                'url': url,
                'sitekey': sitekey,
                'headers': headers,
            },
        });
    }

}