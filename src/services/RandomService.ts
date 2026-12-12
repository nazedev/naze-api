/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class RandomService {

    /**
     * Get a random alpaca image
     * Fetches a random alpaca image from the Sefinek API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static alpaca(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/alpaca',
        });
    }

    /**
     * Get a random anime image by category (ass)
     * Fetches a Random anime image for the ass category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ass(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/ass',
        });
    }

    /**
     * Get random Bijak
     * Returns a single random entry from the Bijak collection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bijak(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/bijak',
        });
    }

    /**
     * Get a random bird image
     * Fetches a random bird image from the Sefinek API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bird(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/bird',
        });
    }

    /**
     * Get random Bucin
     * Returns a single random entry from the Bucin collection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bucin(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/bucin',
        });
    }

    /**
     * Get a random cat image
     * Fetches a random cat image from the Sefinek API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cat(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/cat',
        });
    }

    /**
     * Get a random cat image (TheCatAPI)
     * Fetches a random cat image from TheCatAPI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cat2(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/cat2',
        });
    }

    /**
     * Get a randomly generated solid color image
     * Generates a solid-color PNG image using a randomly chosen color and returns it as binary image data, ready to be displayed or downloaded.
 * 
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static color(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/color',
        });
    }

    /**
     * Get a random color blindness test image
     * Returns a single random entry from a curated collection of color blindness (Ishihara-style) test images. Data is sourced from a remote JSON dataset and cached in memory for up to 30 minutes to reduce upstream requests.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorBlind(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/color-blind',
        });
    }

    /**
     * Get a random couple profile picture
     * Returns a single random entry from a curated collection of matching couple profile pictures. Data is sourced from a remote JSON dataset and cached in memory for up to 30 minutes to reduce upstream requests.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static coupel(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/coupel',
        });
    }

    /**
     * Get random Dare
     * Returns a single random entry from the Dare collection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dare(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/dare',
        });
    }

    /**
     * Get a random dog image
     * Fetches a random dog image from the Sefinek API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dog(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/dog',
        });
    }

    /**
     * Get a random anime image by category (ecchi)
     * Fetches a Random anime image for the ecchi category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ecchi(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/ecchi',
        });
    }

    /**
     * Get a random anime image by category (ero)
     * Fetches a Random anime image for the ero category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ero(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/ero',
        });
    }

    /**
     * Get a random fish image
     * Fetches a random fish image from the Sefinek API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fish(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/fish',
        });
    }

    /**
     * Get a random fox image
     * Fetches a random fox image from the Sefinek API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fox(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/fox',
        });
    }

    /**
     * Get a random anime image by category (hentai)
     * Fetches a Random anime image for the hentai category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hentai(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/hentai',
        });
    }

    /**
     * Get a random loli image
     * Fetches a random anime image from the loliapi.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static loli(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/loli',
        });
    }

    /**
     * Get a random maid image
     * Image type (Safe for Work or Not Safe for Work)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static maid({
type = 'sfw',
}: {
type?: 'sfw' | 'nsfw',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/maid',
            query: {
                'type': type,
            },
        });
    }

    /**
     * Get a random anime image by category (milf)
     * Fetches a Random anime image for the milf category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static milf(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/milf',
        });
    }

    /**
     * Get random Motivasi
     * Returns a single random entry from the Motivasi collection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static motivasi(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/motivasi',
        });
    }

    /**
     * Get a random neko image
     * Image type (currently defaults to sfw based on the API)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neko({
type = 'sfw',
}: {
type?: 'sfw' | 'nsfw',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/neko',
            query: {
                'type': type,
            },
        });
    }

    /**
     * Get a random anime image by category (oral)
     * Fetches a Random anime image for the oral category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static oral(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/oral',
        });
    }

    /**
     * Get a random anime image by category (paizuri)
     * Fetches a Random anime image for the paizuri category.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static paizuri(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/paizuri',
        });
    }

    /**
     * Get random Quotes
     * Returns a single random entry from the Quotes collection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quotes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/quotes',
        });
    }

    /**
     * Get random Renungan
     * Returns a single random entry from the Renungan collection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static renungan(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/renungan',
        });
    }

    /**
     * Get random Truth
     * Returns a single random entry from the Truth collection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static truth(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/truth',
        });
    }

    /**
     * Get a random waifu image
     * Image type (Safe for Work or Not Safe for Work)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static waifu({
type = 'sfw',
}: {
type?: 'sfw' | 'nsfw',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/waifu',
            query: {
                'type': type,
            },
        });
    }

    /**
     * Random English Words
     * Generate an array of random English words.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static words({
count,
}: {
count?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/random/words',
            query: {
                'count': count,
            },
        });
    }

}