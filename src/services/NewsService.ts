/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class NewsService {

    /**
     * CNN Indonesia News Scraper
     * Fetch headline news, category feeds, and article content details from CNN Indonesia.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cnnNews({
action = 'home',
category,
url,
}: {
action?: 'home' | 'category' | 'detail',
category?: string,
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/cnn/news',
            query: {
                'action': action,
                'category': category,
                'url': url,
            },
        });
    }

    /**
     * Detik.com Trending News Scraper
     * Fetch real-time trending news and latest headline articles from news.detik.com.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static detikNews(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/detik/news',
        });
    }

    /**
     * Information about the latest earthquake
     * Retrieves the latest earthquake information from the BMKG API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gempa(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/gempa',
        });
    }

    /**
     * HackerNews Stories
     * Get top, new, ask, show, or job stories from HackerNews.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hackernews({
type,
limit,
}: {
type?: 'top' | 'new' | 'ask' | 'show' | 'job',
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/hackernews',
            query: {
                'type': type,
                'limit': limit,
            },
        });
    }

    /**
     * HackerNews Item
     * Get a specific HackerNews item by ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hackernewsItem({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/hackernews/item',
            query: {
                'id': id,
            },
        });
    }

    /**
     * HackerNews User
     * Get a HackerNews user profile.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hackernewsUser({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/hackernews/user',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Search for international news
     * Searches for international news articles based on a provided query.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static international({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/international',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Kompas.com - Article Detail
     * Fetch full article content, images, videos, author, and metadata from Kompas.com by article GUID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kompasDetail({
guid,
}: {
/** Kompas article GUID obtained from /news/kompas/latest **/
guid: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/kompas/detail',
            query: {
                'guid': guid,
            },
        });
    }

    /**
     * Kompas.com - Latest News
     * Fetch the latest news articles from Kompas.com mobile API with pagination and limit support.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kompasLatest({
page = 1,
limit = 20,
}: {
/** Page number (default: 1) **/
page?: number,
/** Maximum number of articles returned (1-60, default: 20) **/
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/kompas/latest',
            query: {
                'page': page,
                'limit': limit,
            },
        });
    }

    /**
     * Kompas.com - Related Articles
     * Fetch recommended related articles from Kompas.com for a given Kompas article URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kompasRelated({
url,
limit = 10,
}: {
/** Kompas article page URL **/
url: string,
/** Maximum related articles to return (1-30, default: 10) **/
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/kompas/related',
            query: {
                'url': url,
                'limit': limit,
            },
        });
    }

    /**
     * MAGMA Indonesia Volcano & Geological Hazard Information
     * Get real-time Indonesian volcano status, recent eruption logs, and volcano catalog from official ESDM MAGMA.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static magma({
action = 'latest',
code,
page = 1,
}: {
/** Action type: 'latest' for recent eruptions, 'status' for real-time volcano observation report, 'catalog' for list of Indonesian volcanoes. **/
action?: 'latest' | 'status' | 'catalog',
/** Volcano code (e.g. SMR for Semeru, MER for Merapi, IBU for Ibu). Required when action is 'status', optional filter for 'latest'. **/
code?: string,
/** Page number for latest eruption list. **/
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/magma',
            query: {
                'action': action,
                'code': code,
                'page': page,
            },
        });
    }

    /**
     * MAGMA Indonesia Volcano & Geological Hazard Information
     * Get real-time Indonesian volcano status, recent eruption logs, and volcano catalog from official ESDM MAGMA.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMagma({
action = 'latest',
code,
page = 1,
}: {
/** Action type: 'latest' for recent eruptions, 'status' for real-time volcano observation report, 'catalog' for list of Indonesian volcanoes. **/
action?: 'latest' | 'status' | 'catalog',
/** Volcano code (e.g. SMR for Semeru, MER for Merapi, IBU for Ibu). Required when action is 'status', optional filter for 'latest'. **/
code?: string,
/** Page number for latest eruption list. **/
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/news/magma',
            query: {
                'action': action,
                'code': code,
                'page': page,
            },
        });
    }

    /**
     * Get weather forecast data from BMKG
     * City name
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static prakiraanCuaca({
city,
}: {
city: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/prakiraan-cuaca',
            query: {
                'city': city,
            },
        });
    }

    /**
     * Search for national and international news
     * Searches for national and international news articles based on a provided query.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static search({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/search',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Spaceflight News
     * Get the latest spaceflight-related news articles.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spaceflightNews({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/news/spaceflight/news',
            query: {
                'limit': limit,
            },
        });
    }

}