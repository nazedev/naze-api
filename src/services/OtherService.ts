/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class OtherService {

    /**
     * Search ArXiv Scientific Papers
     * Searches ArXiv for scientific papers and returns titles and summaries.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static arxivSearch({
query,
limit,
}: {
query: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/arxiv/search',
            query: {
                'query': query,
                'limit': limit,
            },
        });
    }

    /**
     * BC.VC Shortener
     * This specialized endpoint leverages the BC.VC URL shortener network to compress long web addresses. In addition to standard link shortening, BC.VC often integrates monetization or analytics tracking capabilities. By processing the target URL through an authenticated POST request, it retrieves the shortened link and returns it in a structured JSON payload. This tool is highly advantageous for developers seeking to implement specialized short links in their content distribution pipelines, forums, or automated marketing bots, allowing for trackable and monetized link sharing across various platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bcvc({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/bcvc',
            query: {
                'url': url,
            },
        });
    }

    /**
     * CityBikes Networks
     * Get a list of bike sharing networks worldwide.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static citybikes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/citybikes',
        });
    }

    /**
     * CleanURI Shortener
     * This specific endpoint interacts securely with the CleanURI API, offering a streamlined and privacy-focused URL shortening service. By accepting a long destination URL, it performs a structured POST request to quickly generate and return a concise, clean short link. The process strictly adheres to the provider standard JSON format. It is an excellent choice for developers seeking a no-nonsense, reliable shortener to integrate into automated notification systems, clean documentation generators, or messaging bots where straightforward and unobtrusive URL compression is required.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cleanurl({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/cleanurl',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Binance Ticker Price
     * Get the latest real-time cryptocurrency price from Binance.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cryptoBinancePrice({
symbol,
}: {
symbol?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/crypto/binance/price',
            query: {
                'symbol': symbol,
            },
        });
    }

    /**
     * Coinlore Crypto Tickers
     * Get global cryptocurrency prices and market cap data from Coinlore.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cryptoCoinlore({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/crypto/coinlore',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Gemini Crypto Price
     * Get the latest cryptocurrency price from the Gemini exchange.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cryptoGeminiPrice({
symbol,
}: {
symbol?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/crypto/gemini/price',
            query: {
                'symbol': symbol,
            },
        });
    }

    /**
     * Crypto Fear and Greed Index
     * Fetch current and historical cryptocurrency market sentiment score (0-100: Extreme Fear to Extreme Greed) from Alternative.me.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fearGreed({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/fear-greed',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Crypto Fear and Greed Index
     * Fetch current and historical cryptocurrency market sentiment score (0-100: Extreme Fear to Extreme Greed) from Alternative.me.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFearGreed({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/other/fear-greed',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Hugging Face AI Model Stalker
     * Fetch Hugging Face machine learning model metadata, pipeline task, downloads count, likes, tags, and commit SHA by repository ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static huggingfaceStalk({
model,
}: {
model: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/huggingface-stalk',
            query: {
                'model': model,
            },
        });
    }

    /**
     * Hugging Face AI Model Stalker
     * Fetch Hugging Face machine learning model metadata, pipeline task, downloads count, likes, tags, and commit SHA by repository ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postHuggingfaceStalk({
model,
}: {
model: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/other/huggingface-stalk',
            query: {
                'model': model,
            },
        });
    }

    /**
     * Indonesian Postal Code Lookup
     * Search Indonesian 5-digit postal code (Kode Pos), village (Kelurahan), subdistrict (Kecamatan), city/regency, and province.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kodepos({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/kodepos',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Indonesian Postal Code Lookup
     * Search Indonesian 5-digit postal code (Kode Pos), village (Kelurahan), subdistrict (Kecamatan), city/regency, and province.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postKodepos({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/other/kodepos',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Vehicle Models by Make
     * Get a list of vehicle models for a specific make (NHTSA API).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nhtsaModels({
make,
}: {
make: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/nhtsa/models',
            query: {
                'make': make,
            },
        });
    }

    /**
     * Remote Jobs
     * Get the latest remote jobs from RemoteOK.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static remoteok(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/remoteok',
        });
    }

    /**
     * Word Synonyms Finder
     * Returns synonyms for a given English word using the Datamuse API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static synonyms({
word,
}: {
word: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/synonyms',
            query: {
                'word': word,
            },
        });
    }

    /**
     * TinyURL Shortener
     * This endpoint provides robust URL shortening capabilities by seamlessly integrating with the official TinyURL API. By accepting a long, cumbersome URL via a query parameter, it processes the request and securely returns a highly compact, easily shareable TinyURL link. The response is encapsulated within a clean JSON structure for immediate parsing. This essential utility is perfectly suited for developers building social media management tools, SMS notification systems, or automated chat bots where character limits and aesthetic link presentation are critical to the user experience.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tinyurl({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/tinyurl',
            query: {
                'url': url,
            },
        });
    }

    /**
     * v.gd Shortener
     * This straightforward endpoint utilizes the classic v.gd service to generate highly compact, minimalist short URLs. By sending a structured GET request containing the encoded long URL, it rapidly retrieves the shortened equivalent in a straightforward JSON response. The v.gd platform is known for its simplicity and reliability, making this endpoint an excellent, lightweight alternative for developers constructing fast, low-overhead utility applications, SMS gateways, or simple bot commands where immediate, no-frills URL shortening is the primary objective.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static vgd({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/vgd',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Wiktionary Definition
     * Get definitions and parts of speech for a given word in English.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wiktionaryDefine({
word,
}: {
word: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/other/wiktionary/define',
            query: {
                'word': word,
            },
        });
    }

}