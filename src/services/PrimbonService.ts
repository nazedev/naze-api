/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class PrimbonService {

    /**
     * Random "is it" question
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static apakah({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/apakah',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Fortune direction prediction based on weton
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static arahRejeki({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/arah-rejeki',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Dream interpretation
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artiMimpi({
mimpi,
}: {
mimpi: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/arti-mimpi',
            query: {
                'mimpi': mimpi,
            },
        });
    }

    /**
     * Meaning of someone name
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artiNama({
nama,
}: {
nama: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/arti-nama',
            query: {
                'nama': nama,
            },
        });
    }

    /**
     * Random "can it" question
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bisakah({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/bisakah',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Predict gender based on name
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cekgender({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/cekgender',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Check random spirit guardian
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cekkhodam(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/cekkhodam',
        });
    }

    /**
     * Predict age (death check) based on name
     * Name to be checked
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cekmati({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/cekmati',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Predict country of origin based on name
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ceknegara({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/ceknegara',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Check good & bad traits based on name
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ceksifat({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/ceksifat',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Calculation of good days based on birth date
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hariBaik({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/hari-baik',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Secret of the day dragon based on birth date
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hariNaga({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/hari-naga',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Check sangar taliwangke days
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hariSangar({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/hari-sangar',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Check unlucky days
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hariSial({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/hari-sial',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Random time prediction (when)
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kapankah({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/kapankah',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Random answer from magic conch shell
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kerangajaib({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/kerangajaib',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Fate prediction based on Javanese birthday (weton)
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasib({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/nasib',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Check lucky number
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nomerHoki({
nomer,
}: {
nomer: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/nomer-hoki',
            query: {
                'nomer': nomer,
            },
        });
    }

    /**
     * Career prediction based on Javanese birthday (weton)
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pekerjaan({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/pekerjaan',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Check potential diseases based on Javanese birthday (weton)
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static penyakit({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/penyakit',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Marriage anniversary date
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pernikahan({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/pernikahan',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Primbon Arti Nama Java & Numerology Lookup
     * Find character traits, life path, and meaning of a given name based on traditional Javanese Primbon.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static primbonArtinama({
nama,
}: {
/** Name to look up **/
nama: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/primbon/artinama',
            query: {
                'nama': nama,
            },
        });
    }

    /**
     * Primbon Arti Nama Java & Numerology Lookup
     * Find character traits, life path, and meaning of a given name based on traditional Javanese Primbon.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPrimbonArtinama({
nama,
}: {
/** Name to look up **/
nama: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/primbon/primbon/artinama',
            query: {
                'nama': nama,
            },
        });
    }

    /**
     * Primbon Tafsir Mimpi Traditional Dream Interpretation
     * Look up traditional Javanese dream meanings and omens by dream keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static primbonTafsirmimpi({
mimpi,
}: {
/** Dream keyword to interpret **/
mimpi: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/primbon/tafsirmimpi',
            query: {
                'mimpi': mimpi,
            },
        });
    }

    /**
     * Primbon Tafsir Mimpi Traditional Dream Interpretation
     * Look up traditional Javanese dream meanings and omens by dream keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPrimbonTafsirmimpi({
mimpi,
}: {
/** Dream keyword to interpret **/
mimpi: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/primbon/primbon/tafsirmimpi',
            query: {
                'mimpi': mimpi,
            },
        });
    }

    /**
     * Love prediction based on partner name and birth date
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ramalanCinta({
nama,
tanggal,
bulan,
tahun,
nama2,
tanggal2,
bulan2,
tahun2,
}: {
nama: string,
tanggal: string,
bulan: string,
tahun: string,
nama2: string,
tanggal2: string,
bulan2: string,
tahun2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/ramalan-cinta',
            query: {
                'nama': nama,
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
                'nama2': nama2,
                'tanggal2': tanggal2,
                'bulan2': bulan2,
                'tahun2': tahun2,
            },
        });
    }

    /**
     * Soulmate prediction based on partner name and birth date
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ramalanJodoh({
nama,
tanggal,
bulan,
tahun,
nama2,
tanggal2,
bulan2,
tahun2,
}: {
nama: string,
tanggal: string,
bulan: string,
tahun: string,
nama2: string,
tanggal2: string,
bulan2: string,
tahun2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/ramalan-jodoh',
            query: {
                'nama': nama,
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
                'nama2': nama2,
                'tanggal2': tanggal2,
                'bulan2': bulan2,
                'tahun2': tahun2,
            },
        });
    }

    /**
     * Balinese soulmate prediction based on partner name and birth date
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ramalanJodohBali({
nama,
tanggal,
bulan,
tahun,
nama2,
tanggal2,
bulan2,
tahun2,
}: {
nama: string,
tanggal: string,
bulan: string,
tahun: string,
nama2: string,
tanggal2: string,
bulan2: string,
tahun2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/ramalan-jodoh-bali',
            query: {
                'nama': nama,
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
                'nama2': nama2,
                'tanggal2': tanggal2,
                'bulan2': bulan2,
                'tahun2': tahun2,
            },
        });
    }

    /**
     * Weton fortune and luck prediction
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rejeki({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/rejeki',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Zodiac prediction based on query
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static shio({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/shio',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Business traits based on weton
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sifatUsaha({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/sifat-usaha',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Husband and wife compatibility prediction
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static suamiIstri({
nama,
tanggal,
bulan,
tahun,
nama2,
tanggal2,
bulan2,
tahun2,
}: {
nama: string,
tanggal: string,
bulan: string,
tahun: string,
nama2: string,
tanggal2: string,
bulan2: string,
tahun2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/suami-istri',
            query: {
                'nama': nama,
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
                'nama2': nama2,
                'tanggal2': tanggal2,
                'bulan2': bulan2,
                'tahun2': tahun2,
            },
        });
    }

    /**
     * Tarot card meaning based on birth date
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tarot({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/tarot',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

    /**
     * Weton Jawa berdasarkan tanggal lahir
     * This endpoint provides dynamic divination and fortune-telling capabilities based on traditional Primbon concepts or fun randomization algorithms. By accepting relevant parameters (such as names, dates, or specific queries), it calculates and returns an engaging prediction, trait analysis, or mystical insight. The resulting data is structured in a clear JSON payload. Developers can integrate this versatile endpoint into entertainment applications, astrology bots, or cultural platforms to offer users unique, interactive, and personalized mystical experiences without maintaining extensive local calculation models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static weton({
tanggal,
bulan,
tahun,
}: {
tanggal: string,
bulan: string,
tahun: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/primbon/weton',
            query: {
                'tanggal': tanggal,
                'bulan': bulan,
                'tahun': tahun,
            },
        });
    }

}