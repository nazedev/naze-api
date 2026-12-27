/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class WeatherService {

    /**
     * Real-time Air Quality Index
     * Returns current air quality metrics (PM10, PM2.5, CO2, Ozone) for the given coordinates using Open-Meteo.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static airQuality({
lat,
lon,
}: {
lat: number,
lon: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/air/quality',
            query: {
                'lat': lat,
                'lon': lon,
            },
        });
    }

    /**
     * US Severe Weather Alerts (NWS)
     * Returns active severe weather alerts for a US state from the National Weather Service API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static alerts({
area,
}: {
area: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/alerts',
            query: {
                'area': area,
            },
        });
    }

    /**
     * BMKG Info Gempa Terbaru
     * Get the latest real-time earthquake information in Indonesia from BMKG (AutoGempa).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bmkgEarthquakeLatest(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/bmkg/earthquake/latest',
        });
    }

    /**
     * BMKG Daftar Gempa Terkini
     * Get a list of the 15 most recent earthquakes M > 5.0 in Indonesia from BMKG.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bmkgEarthquakeRecent(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/bmkg/earthquake/recent',
        });
    }

    /**
     * BMKG Daftar Wilayah Cuaca
     * Get a list of all supported cities/regencies in Indonesia and their IDs for BMKG weather forecasts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bmkgWeatherAreas(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/bmkg/weather/areas',
        });
    }

    /**
     * BMKG Prakiraan Cuaca
     * Get the official BMKG weather forecast for an Indonesian region (supports official adm4 code e.g. 31.71.01.1001 or legacy region ID).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bmkgWeatherForecast({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/bmkg/weather/forecast',
            query: {
                'id': id,
            },
        });
    }

    /**
     * BMKG Cari Wilayah Cuaca
     * Search for BMKG weather region IDs by matching the name of a province, city, or district (kecamatan).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bmkgWeatherSearch({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/bmkg/weather/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * UK Carbon Intensity
     * Get current carbon intensity levels in Great Britain.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static carbonintensity(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/carbonintensity',
        });
    }

    /**
     * Historical Weather Data
     * Retrieve historical weather data by coordinates and date range using Open-Meteo.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static historical({
lat,
lon,
start,
end,
}: {
lat: number,
lon: number,
start: string,
end: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/historical',
            query: {
                'lat': lat,
                'lon': lon,
                'start': start,
                'end': end,
            },
        });
    }

    /**
     * NASA Earth Natural Events (EONET)
     * Returns open natural events from NASA EONET API v3. Optionally filter by category (e.g. volcanoes, wildfires, floods).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasaEarthEvents({
category,
limit,
}: {
category?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/nasa/earth/events',
            query: {
                'category': category,
                'limit': limit,
            },
        });
    }

    /**
     * NASA Active Wildfire Events
     * Returns open wildfire events from NASA EONET API v3.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nasaWildfires({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/nasa/wildfires',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * NOAA Ocean Tide Predictions
     * Returns hourly tide predictions for today from NOAA Tides and Currents API. Default station: Miami Beach (8724580).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static oceanTides({
station,
}: {
station?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/ocean/tides',
            query: {
                'station': station,
            },
        });
    }

    /**
     * wttr.in Weather
     * Get current weather and forecast for any location.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wttr({
location,
}: {
location: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/weather/wttr',
            query: {
                'location': location,
            },
        });
    }

}