/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class TextService {

    /**
     * Datamuse Adjectives
     * Datamuse Adjectives API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static analysisDatamuseAdjectives(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/analysis/datamuse/adjectives',
        });
    }

    /**
     * Datamuse Antonyms
     * Datamuse Antonyms API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static analysisDatamuseAntonyms(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/analysis/datamuse/antonyms',
        });
    }

    /**
     * Datamuse Sounds Like
     * Datamuse Sounds Like API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static analysisDatamuseSoundsLike(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/analysis/datamuse/sounds/like',
        });
    }

    /**
     * Datamuse Synonyms
     * Datamuse Synonyms API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static analysisDatamuseSynonyms(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/analysis/datamuse/synonyms',
        });
    }

    /**
     * Datamuse Word Engine
     * Find words that rhyme with, mean the same as, or are related to a given word.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static datamuse({
ml,
sl,
relRhy,
}: {
/** Means like **/
ml?: string,
/** Sounds like **/
sl?: string,
/** Rhymes with **/
relRhy?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/datamuse',
            query: {
                'ml': ml,
                'sl': sl,
                'rel_rhy': relRhy,
            },
        });
    }

    /**
     * String Similarity (Levenshtein)
     * Calculate the Levenshtein edit distance between two strings to find their similarity.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static distance({
str1,
str2,
}: {
str1: string,
str2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/distance',
            query: {
                'str1': str1,
                'str2': str2,
            },
        });
    }

    /**
     * Plagiarism Checker (Jaccard Index)
     * Calculate the Jaccard similarity index to determine vocabulary overlap between two sentences (useful for basic plagiarism checking).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jaccardSimilarity({
text1,
text2,
}: {
text1: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/jaccard/similarity',
            query: {
                'text1': text1,
                'text2': text2,
            },
        });
    }

    /**
     * Language Detector
     * Detects the language of the given text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static languageDetect({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/language/detect',
            query: {
                'text': text,
            },
        });
    }

    /**
     * ISO 639 Language Codes Reference
     * Get a list of common ISO 639 language codes.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static languagesCodes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/languages/codes',
        });
    }

    /**
     * World Languages Reference
     * Returns a curated list of 12 major world languages with name, native script, language family, speaker count, and regions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static languagesWorld(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/languages/world',
        });
    }

    /**
     * Sandi Pramuka
     * Encode or Decode classic Indonesian Scout ciphers (Sandi AN, AZ, Angka).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sandiPramuka({
text,
sandi,
}: {
text: string,
sandi: 'an' | 'az' | 'angka',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/sandi/pramuka',
            query: {
                'text': text,
                'sandi': sandi,
            },
        });
    }

    /**
     * Sandi Pramuka
     * Encode or Decode classic Indonesian Scout ciphers (Sandi AN, AZ, Angka).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSandiPramuka({
text,
sandi,
}: {
text: string,
sandi: 'an' | 'az' | 'angka',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/text/sandi/pramuka',
            query: {
                'text': text,
                'sandi': sandi,
            },
        });
    }

    /**
     * Text Translator (MyMemory)
     * Translate text between languages using the MyMemory free translation API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static translate({
text,
from,
to,
}: {
text: string,
from: string,
to: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/translate',
            query: {
                'text': text,
                'from': from,
                'to': to,
            },
        });
    }

    /**
     * Zalgo Text Generator
     * Generate corrupted Zalgo text by applying random combining diacritics.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static zalgo({
text,
intensity,
trend = 'uniform',
}: {
text: string,
intensity?: number,
trend?: 'uniform' | 'worsen' | 'recover',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/text/zalgo',
            query: {
                'text': text,
                'intensity': intensity,
                'trend': trend,
            },
        });
    }

    /**
     * Zalgo Text Generator
     * Generate corrupted Zalgo text by applying random combining diacritics.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postZalgo({
text,
intensity,
trend = 'uniform',
}: {
text: string,
intensity?: number,
trend?: 'uniform' | 'worsen' | 'recover',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/text/zalgo',
            query: {
                'text': text,
                'intensity': intensity,
                'trend': trend,
            },
        });
    }

}