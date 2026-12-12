/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class GeographyService {

    /**
     * BPOM Product Registration & Authenticity Checker
     * Verify Indonesian BPOM registration number, validity status, product details, manufacturer, and packaging against the official BPOM RI database.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bpomCheck({
nomor,
query,
}: {
nomor?: string,
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/bpom-check',
            query: {
                'nomor': nomor,
                'query': query,
            },
        });
    }

    /**
     * BPOM Registration Prefix & Code Guide
     * Identify product regulation category, issuing authority, origin, and validity rules from BPOM prefix codes (MD, ML, P-IRT, NA, TR, SD, DKL, etc.).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bpomCode({
code,
}: {
code?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/bpom-code',
            query: {
                'code': code,
            },
        });
    }

    /**
     * US Congress Bills
     * Returns recent US Congress bills using the Congress.gov API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static congressBills({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/congress/bills',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * FBI Wanted List
     * Get a list of fugitives and missing persons from the FBI Wanted list.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fbiWanted({
page,
}: {
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/fbi/wanted',
            query: {
                'page': page,
            },
        });
    }

    /**
     * US Federal Election Candidates
     * Returns US federal election candidates from the FEC API. Office: P (President), S (Senate), H (House).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fecCandidates({
year,
office,
}: {
year?: number,
office?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/fec/candidates',
            query: {
                'year': year,
                'office': office,
            },
        });
    }

    /**
     * US Federal Register Documents
     * Returns most recent documents from the US Federal Register.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static federalRegister({
perPage,
}: {
perPage?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/federal/register',
            query: {
                'per_page': perPage,
            },
        });
    }

    /**
     * OpenMeteo Elevation
     * OpenMeteo Elevation API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geocodingOpenmeteoElevation(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/geocoding/openmeteo/elevation',
        });
    }

    /**
     * OpenMeteo Geocoding
     * OpenMeteo Geocoding API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geocodingOpenmeteoGeocoding(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/geocoding/openmeteo/geocoding',
        });
    }

    /**
     * OpenMeteo Marine
     * OpenMeteo Marine API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geocodingOpenmeteoMarine(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/geocoding/openmeteo/marine',
        });
    }

    /**
     * Postcodes IO Lookup
     * Postcodes IO Lookup API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geocodingPostcodesIoLookup(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/geocoding/postcodes/io/lookup',
        });
    }

    /**
     * Postcodes IO Nearest
     * Postcodes IO Nearest API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geocodingPostcodesIoNearest(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/geocoding/postcodes/io/nearest',
        });
    }

    /**
     * Postcodes IO Outcodes
     * Postcodes IO Outcodes API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geocodingPostcodesIoOutcodes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/geocoding/postcodes/io/outcodes',
        });
    }

    /**
     * IP Geolocation Lookup
     * Returns geolocation data for a given IP address using freeipapi.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geolocateIp({
ip,
}: {
ip: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/geolocate/ip',
            query: {
                'ip': ip,
            },
        });
    }

    /**
     * Komoditas Pangan Nasional & HET Bapanas
     * Daftar komoditas pangan pokok nasional, satuan, ambang batas harga minimal, dan Harga Eceran Tertinggi (HET) dari Badan Pangan Nasional RI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hargaPangan({
search,
}: {
search?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/harga-pangan',
            query: {
                'search': search,
            },
        });
    }

    /**
     * Wi-Fi BSSID Geolocation Lookup
     * Retrieve geographic coordinates (latitude, longitude, accuracy range) for a Wi-Fi BSSID access point.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static networkLocation({
bssid,
}: {
bssid: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/network-location',
            query: {
                'bssid': bssid,
            },
        });
    }

    /**
     * Indonesian NPWP Validator & Format Parser
     * Validate and decode Indonesian Tax ID (NPWP 15/16-digit) structure, Modulo 10 check digit, taxpayer type, and KPP code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static npwpParser({
npwp,
}: {
npwp: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/npwp-parser',
            query: {
                'npwp': npwp,
            },
        });
    }

    /**
     * OSM Geocoding
     * Search for a location by name and get its latitude and longitude (OpenStreetMap Nominatim).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static osmSearch({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/osm/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * US Patent Search
     * Searches US patents by keyword using the PatentsView API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static patentsSearch({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/patents/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Lookup UK Postcode
     * Lookup a specific UK postcode.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postcodesLookup({
postcode,
}: {
postcode: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/postcodes/lookup',
            query: {
                'postcode': postcode,
            },
        });
    }

    /**
     * Random UK Postcode
     * Get a random UK postcode and its geolocation data.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postcodesRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/postcodes/random',
        });
    }

    /**
     * Sunrise and Sunset Times
     * Get sunrise, sunset, and twilight times for a given latitude and longitude.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sunTimes({
lat,
lng,
}: {
lat: number,
lng: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/sun/times',
            query: {
                'lat': lat,
                'lng': lng,
            },
        });
    }

    /**
     * Postal Code Geocoding
     * Get location information for a specific postal/zip code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static zippopotamus({
country,
zip,
}: {
country: string,
zip: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/geography/zippopotamus',
            query: {
                'country': country,
                'zip': zip,
            },
        });
    }

}