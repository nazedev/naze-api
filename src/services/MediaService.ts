/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class MediaService {

    /**
     * Bible Verse
     * Get Bible verses by reference. Supports multiple translations.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bible({
ref,
translation,
}: {
ref: string,
translation?: 'kjv' | 'web' | 'clementine' | 'almeida' | 'rccv',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/bible',
            query: {
                'ref': ref,
                'translation': translation,
            },
        });
    }

    /**
     * Bible Translations
     * Get supported Bible translations.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bibleTranslations(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/bible/translations',
        });
    }

    /**
     * Google Books Search
     * Search books using the Google Books API by keyword query.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static booksSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/books/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Project Gutenberg Free Books
     * Search for free books on Project Gutenberg.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gutenbergSearch({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/gutenberg/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Book Detail
     * Get detailed information about a book by its Open Library key (e.g. OL27448W).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static openlibraryBook({
key,
}: {
key: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/openlibrary/book',
            query: {
                'key': key,
            },
        });
    }

    /**
     * Search Books
     * Search books from Open Library by title, author, or any keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static openlibrarySearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/openlibrary/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Open Library Books by Subject
     * Get a list of books by subject from Open Library.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static openlibrarySubjects({
subject,
}: {
subject: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/openlibrary/subjects',
            query: {
                'subject': subject,
            },
        });
    }

    /**
     * List Poetry Authors
     * Get a list of all authors available in PoetryDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static poetryAuthors(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/poetry/authors',
        });
    }

    /**
     * Random Poem
     * Get a random poem from PoetryDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static poetryRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/poetry/random',
        });
    }

    /**
     * Search Poems
     * Search poems by author or title from PoetryDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static poetrySearch({
author,
title,
}: {
author?: string,
title?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/poetry/search',
            query: {
                'author': author,
                'title': title,
            },
        });
    }

    /**
     * Get Quran Ayah
     * Get a specific Ayah by reference (e.g. 2:255 or 262) with optional edition.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quranAyah({
ref,
edition,
}: {
ref: string,
edition?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/quran/ayah',
            query: {
                'ref': ref,
                'edition': edition,
            },
        });
    }

    /**
     * Get Quran Surah
     * Get a specific Surah by number with optional translation edition.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quranSurah({
number,
edition,
}: {
number: number,
edition?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/quran/surah',
            query: {
                'number': number,
                'edition': edition,
            },
        });
    }

    /**
     * List Quran Surahs
     * Get a list of all 114 Surahs in the Quran.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quranSurahs(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/media/quran/surahs',
        });
    }

}