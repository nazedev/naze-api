/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class ReligionService {

    /**
     * Get Asmaul Husna
     * Returns the complete dataset of Asmaul Husna.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static asmaulHusna(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/asmaul-husna',
        });
    }

    /**
     * Bible Books List
     * Retrieve the list of all 66 Bible books. Falls back to static data if the remote API is unavailable.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bibleBooks(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/bible/books',
        });
    }

    /**
     * Bible Verse by Reference
     * Returns Bible verse text for a given reference string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bibleVerse({
reference,
}: {
reference: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/bible/verse',
            query: {
                'reference': reference,
            },
        });
    }

    /**
     * Hijri Islamic Calendar Date
     * Convert today's Gregorian date to the Hijri Islamic calendar date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calendarHijri(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/calendar/hijri',
        });
    }

    /**
     * Get Doa Harian
     * Returns the complete dataset of Doa Harian.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static doaHarian(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/doa-harian',
        });
    }

    /**
     * Random Hadith from Bukhari
     * Returns a random hadith from Sahih Bukhari collection.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hadithRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/hadith/random',
        });
    }

    /**
     * Get Hadith by Kitab
     * Specific hadith number to retrieve
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static haditsBykitab({
kitab,
number,
}: {
kitab: 'bukhari' | 'muslim' | 'nasai' | 'abu_dawud' | 'tirmidzi' | 'ibnu_majah' | 'malik' | 'ahmad' | 'darimi',
number?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/hadits/{kitab}',
            path: {
                'kitab': kitab,
            },
            query: {
                'number': number,
            },
        });
    }

    /**
     * Get Prayer Times
     * Name of the city
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jadwalSholat({
city,
}: {
city: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/jadwal-sholat',
            query: {
                'city': city,
            },
        });
    }

    /**
     * Islamic Prayer Times (Jadwal Shalat)
     * Accurate prayer times for Indonesian major cities or custom GPS coordinates via AlAdhan API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jadwalShalat({
kota = 'jakarta',
latitude,
longitude,
}: {
kota?: string,
latitude?: number,
longitude?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/jadwal/shalat',
            query: {
                'kota': kota,
                'latitude': latitude,
                'longitude': longitude,
            },
        });
    }

    /**
     * Get Kisah Nabi
     * Returns the complete dataset of Kisah Nabi.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kisahNabi(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/kisah-nabi',
        });
    }

    /**
     * Daily Prayer Times (Adhan)
     * Get Islamic prayer times for a given city and country.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static prayerTimes({
city,
country,
}: {
city: string,
country: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/prayer/times',
            query: {
                'city': city,
                'country': country,
            },
        });
    }

    /**
     * Get Surah from Al-Quran
     * Surah number (1 to 114)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quran({
number,
}: {
number: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/quran',
            query: {
                'number': number,
            },
        });
    }

    /**
     * Quran Audio Recitation
     * Returns audio URL for a Quran verse recited by Al-Afasy.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quranAudio({
surah,
ayah,
}: {
surah: number,
ayah: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/quran/audio',
            query: {
                'surah': surah,
                'ayah': ayah,
            },
        });
    }

    /**
     * Get Quran Surah MP3
     * Surah number (1 to 114)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quranMp3({
number,
}: {
number: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/quran/mp3',
            query: {
                'number': number,
            },
        });
    }

    /**
     * Search Quran Text
     * Search for a keyword across all Quran text in English translation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quranSearch({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/quran/search',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Random Bible Scripture
     * Get a random Bible verse.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scriptureRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/scripture/random',
        });
    }

    /**
     * Get Tahlil
     * Returns the complete dataset of Tahlil.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tahlil(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/religion/tahlil',
        });
    }

}