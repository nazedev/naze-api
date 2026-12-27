/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class SearchService {

    /**
     * AN1 Android APK MOD Search & Details
     * Search Android games and applications from AN1 with MOD info, ratings, and download details.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static an1Apk({
query,
url,
}: {
/** App/Game search keyword (used when url is not provided) **/
query?: string,
/** AN1 app page URL to fetch download info and file details **/
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/an1/apk',
            query: {
                'query': query,
                'url': url,
            },
        });
    }

    /**
     * AN1 Android APK MOD Search & Details
     * Search Android games and applications from AN1 with MOD info, ratings, and download details.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAn1Apk({
query,
url,
}: {
/** App/Game search keyword (used when url is not provided) **/
query?: string,
/** AN1 app page URL to fetch download info and file details **/
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/an1/apk',
            query: {
                'query': query,
                'url': url,
            },
        });
    }

    /**
     * Search anime by trace.moe
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anime({
query,
url,
}: {
query?: string,
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/anime',
            query: {
                'query': query,
                'url': url,
            },
        });
    }

    /**
     * Search anime character from myanimelist
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static animeCharacter({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/anime-character',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search anime using jikan api
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anime2({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/anime2',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search anime using animekita api
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anime3({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/anime3',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search songs on apple music
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static appleMusic({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/apple/music',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search apps on aptoide
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aptoid({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/aptoid',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search videos on bilibili
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bilibili({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/bilibili',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search results using bing
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bing({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/bing',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search images using bing
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bingImage({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/bing/image',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search videos using bing
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bingVideo({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/bing/video',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search capcut templates
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static capcut({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/capcut',
            query: {
                'query': query,
            },
        });
    }

    /**
     * DaFont - Search Fonts
     * Search free downloadable fonts on DaFont.com by keyword, returning titles, authors, preview images, and font page links.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dafont({
q,
}: {
/** Font search keyword **/
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/dafont',
            query: {
                'q': q,
            },
        });
    }

    /**
     * DaFont - Font Detail & Download Link
     * Extract font metadata, included font filenames, preview image, and direct ZIP download URL from a DaFont.com font page.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dafontDetail({
url,
}: {
/** DaFont.com font page URL **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/dafont/detail',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Search images on danbooru
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static danbooru({
tags,
}: {
tags: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/danbooru',
            query: {
                'tags': tags,
            },
        });
    }

    /**
     * Search videos on douyin
     * Douyin search keyword
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static douyin({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/douyin',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search short dramas and series on DramaBox
     * Searches short drama series on DramaBox by keyword and retrieves episode counts, ratings, covers, and direct web links.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dramaboxSearch({
q,
lang,
}: {
q: string,
lang?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/dramabox/search',
            query: {
                'q': q,
                'lang': lang,
            },
        });
    }

    /**
     * Search short dramas and series on DramaBox
     * Searches short drama series on DramaBox by keyword and retrieves episode counts, ratings, covers, and direct web links.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDramaboxSearch({
q,
lang,
}: {
q: string,
lang?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/dramabox/search',
            query: {
                'q': q,
                'lang': lang,
            },
        });
    }

    /**
     * DramaWeave API for Homepage, Search, Detail, and Streaming
     * Scrape drama information and stream links from DramaWave. Supports multiple actions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dramawave({
action,
query,
id,
epsid,
}: {
action: 'homepage' | 'search' | 'detail' | 'stream',
query?: string,
id?: string,
epsid?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/dramawave',
            query: {
                'action': action,
                'query': query,
                'id': id,
                'epsid': epsid,
            },
        });
    }

    /**
     * DramaWeave API for Homepage, Search, Detail, and Streaming
     * Scrape drama information and stream links from DramaWave. Supports multiple actions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDramawave({
action,
query,
id,
epsid,
}: {
action: 'homepage' | 'search' | 'detail' | 'stream',
query?: string,
id?: string,
epsid?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/dramawave',
            query: {
                'action': action,
                'query': query,
                'id': id,
                'epsid': epsid,
            },
        });
    }

    /**
     * DuckDuckGo Instant Answers
     * Get instant answers and abstract summaries from DuckDuckGo.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static duckduckgo({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/duckduckgo',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Search music on genius
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geniusMusic({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/genius/music',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Giphy - Search Channels
     * Search official creator and brand channels on Giphy.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static giphyChannels({
q,
limit = 25,
offset,
}: {
/** Channel search keyword **/
q: string,
limit?: number,
offset?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/giphy/channels',
            query: {
                'q': q,
                'limit': limit,
                'offset': offset,
            },
        });
    }

    /**
     * Giphy - GIF / Sticker Detail by ID
     * Retrieve full metadata and media renditions for a specific Giphy GIF or sticker ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static giphyDetail({
id,
}: {
/** Giphy GIF or sticker ID **/
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/giphy/detail',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Giphy - Search Stickers
     * Search animated transparent stickers on Giphy by keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static giphyStickers({
q,
limit = 25,
offset,
rating = 'pg-13',
}: {
/** Search keyword **/
q: string,
limit?: number,
offset?: number,
rating?: 'g' | 'pg' | 'pg-13' | 'r',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/giphy/stickers',
            query: {
                'q': q,
                'limit': limit,
                'offset': offset,
                'rating': rating,
            },
        });
    }

    /**
     * Giphy - Trending Stickers
     * Fetch currently trending animated stickers from Giphy.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static giphyStickersTrending({
limit = 25,
offset,
rating = 'pg-13',
}: {
limit?: number,
offset?: number,
rating?: 'g' | 'pg' | 'pg-13' | 'r',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/giphy/stickers/trending',
            query: {
                'limit': limit,
                'offset': offset,
                'rating': rating,
            },
        });
    }

    /**
     * Giphy - Trending Search Terms
     * Get currently trending search keywords on Giphy.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static giphyTrendingSearches(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/giphy/trending-searches',
        });
    }

    /**
     * Search on github repositories (custom grep)
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static github({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/github',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search source code on github
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubCode({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/github/code',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search repositories on github (official api)
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubRepo({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/github/repo',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search using google
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static google({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/google',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Google Custom Search Engine OSINT Aggregator
     * Executes searches across 30 curated Google Custom Search Engines without needing an API key. Supports general queries, target dorking, category-specific engines, and multi-engine aggregation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static googleCse({
query,
engine,
num,
start,
}: {
query: string,
engine?: string,
num?: number,
start?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/google-cse',
            query: {
                'query': query,
                'engine': engine,
                'num': num,
                'start': start,
            },
        });
    }

    /**
     * Google Custom Search Engine OSINT Aggregator
     * Executes searches across 30 curated Google Custom Search Engines without needing an API key. Supports general queries, target dorking, category-specific engines, and multi-engine aggregation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGoogleCse({
query,
engine,
num,
start,
}: {
query: string,
engine?: string,
num?: number,
start?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/google-cse',
            query: {
                'query': query,
                'engine': engine,
                'num': num,
                'start': start,
            },
        });
    }

    /**
     * Search on google scholar
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static googleScholar({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/google/scholar',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Google Image Search
     * Endpoint to search for images using Google Search.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gsi({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/gsi',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Kemono.cr Search
     * This endpoint performs a search for posts on Kemono.cr, returning optimally distributed media links and thumbnails for seamless integration across multiple content delivery servers.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kemono({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/kemono',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Search memes/posts from lahelu
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lahelu({
query,
page,
}: {
query: string,
page?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/lahelu',
            query: {
                'query': query,
                'page': page,
            },
        });
    }

    /**
     * Lahelu Meme Downloader and Post Detail
     * Fetch post details and direct media video/image download link for a Lahelu post.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static laheluDownloader({
url,
}: {
/** Lahelu post URL or post ID **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/lahelu/downloader',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Lahelu Meme Downloader and Post Detail
     * Fetch post details and direct media video/image download link for a Lahelu post.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLaheluDownloader({
url,
}: {
/** Lahelu post URL or post ID **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/lahelu/downloader',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Search Meme Posts on Lahelu
     * Search funny meme posts on Lahelu community platform by query keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static laheluSearch({
query,
page,
}: {
/** Search query keyword **/
query: string,
/** Pagination page index (default 0) **/
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/lahelu/search',
            query: {
                'query': query,
                'page': page,
            },
        });
    }

    /**
     * Search Meme Posts on Lahelu
     * Search funny meme posts on Lahelu community platform by query keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLaheluSearch({
query,
page,
}: {
/** Search query keyword **/
query: string,
/** Pagination page index (default 0) **/
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/lahelu/search',
            query: {
                'query': query,
                'page': page,
            },
        });
    }

    /**
     * Search mahasiswa data (pddikti)
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mahasiswa({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/mahasiswa',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Minecraft PE / Bedrock Mods, Addons & Texture Packs Scraper
     * Browse latest submissions and retrieve full addon details with direct download URLs from MCPEDL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mcpedl({
action,
slug,
size,
from,
}: {
action?: 'latest' | 'detail',
slug?: string,
size?: number,
from?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/mcpedl',
            query: {
                'action': action,
                'slug': slug,
                'size': size,
                'from': from,
            },
        });
    }

    /**
     * Minecraft PE / Bedrock Mods, Addons & Texture Packs Scraper
     * Browse latest submissions and retrieve full addon details with direct download URLs from MCPEDL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMcpedl({
action,
slug,
size,
from,
}: {
action?: 'latest' | 'detail',
slug?: string,
size?: number,
from?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/mcpedl',
            query: {
                'action': action,
                'slug': slug,
                'size': size,
                'from': from,
            },
        });
    }

    /**
     * Search ringtone on meloboom
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static meloboom({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/meloboom',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search Nekopoi (NSFW)
     * Search for anime episodes or series on Nekopoi based on the provided query string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekopoi({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/nekopoi',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Get Nekopoi by Genre (NSFW)
     * Retrieve anime lists on Nekopoi categorized by specific genres.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekopoiGenre({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/nekopoi/genre',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Get Latest Nekopoi Releases (NSFW)
     * Retrieve the latest updated anime episodes and releases from Nekopoi.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekopoiLatest(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/nekopoi/latest',
        });
    }

    /**
     * Get Nekopoi by Type/Index (NSFW)
     * Browse Nekopoi index directory by specifying type, alphabet letter, and page number.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekopoiType({
type,
letter,
page = '1',
}: {
type: string,
letter: string,
page?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/nekopoi/type',
            query: {
                'type': type,
                'letter': letter,
                'page': page,
            },
        });
    }

    /**
     * Search nHentai (NSFW)
     * Search for doujinshi and manga on nHentai using a query string or fetch popular releases.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nhentai({
query,
popular = true,
}: {
query?: string,
popular?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/nhentai',
            query: {
                'query': query,
                'popular': popular,
            },
        });
    }

    /**
     * Search nHentai Alternative (NSFW)
     * Alternative endpoint to search for doujinshi and manga on nHentai using a query string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nhentai2({
query,
popular = true,
}: {
query?: string,
popular?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/nhentai2',
            query: {
                'query': query,
                'popular': popular,
            },
        });
    }

    /**
     * NontonDrama Asian & K-Drama Scraper
     * Fetch home recommendations, ongoing series, latest Asian dramas, search titles, and get full episode listing and drama details from tv9.nontondrama.my.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nontondrama({
action = 'home',
query,
slug,
}: {
action?: 'home' | 'latest' | 'ongoing' | 'popular' | 'search' | 'detail',
query?: string,
slug?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/nontondrama',
            query: {
                'action': action,
                'query': query,
                'slug': slug,
            },
        });
    }

    /**
     * Search npm packages
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static npm({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/npm',
            query: {
                'query': query,
            },
        });
    }

    /**
     * PicSurf Media Uploader & URL Shortener
     * Anonymous image/media host, link shortener, and URL expander via pic.surf.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static picsurf({
action,
url,
}: {
action?: 'shorten' | 'resolve' | 'upload',
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/picsurf',
            query: {
                'action': action,
                'url': url,
            },
        });
    }

    /**
     * PicSurf Media Uploader & URL Shortener
     * Anonymous image/media host, link shortener, and URL expander via pic.surf.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPicsurf({
action,
url,
}: {
action?: 'shorten' | 'resolve' | 'upload',
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/picsurf',
            query: {
                'action': action,
                'url': url,
            },
        });
    }

    /**
     * Search pinterest
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pinterest({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/pinterest',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Pinterest Lens Upload
     * This endpoint performs a visual search on Pinterest by uploading an image from a URL. It validates the image URL via a HEAD request before processing.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pinterestLens({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/pinterest/lens',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Pinterest Lens Upload (POST)
     * This endpoint performs a visual search on Pinterest via POST by passing an image URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPinterestLens({
requestBody,
}: {
requestBody: {
url: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/pinterest/lens',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Pinterest Search
     * Search pins and images from Pinterest using official web session API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pinterestSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/pinterest/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Search videos on pixabay
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pixabay({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/pixabay',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search artworks on pixiv
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pixiv({
query,
page,
}: {
query: string,
page?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/pixiv',
            query: {
                'query': query,
                'page': page,
            },
        });
    }

    /**
     * Search tags on pixiv
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pixivTag({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/pixiv-tag',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search apps on google play store
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static playstore({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/playstore',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search posts on reddit
     * Search Reddit posts and return the Reddit listing, including valid empty results.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static reddit({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/reddit',
            query: {
                'query': query,
            },
        });
    }

    /**
     * ResepKoki Indonesian Food Recipe Search & Detail
     * Search Indonesian recipes or get detailed ingredients and step-by-step instructions from ResepKoki.id.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static resepkoki({
query,
url,
}: {
/** Recipe search keyword (used when url is not provided) **/
query?: string,
/** ResepKoki recipe URL to fetch full recipe details **/
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/resepkoki',
            query: {
                'query': query,
                'url': url,
            },
        });
    }

    /**
     * ResepKoki Indonesian Food Recipe Search & Detail
     * Search Indonesian recipes or get detailed ingredients and step-by-step instructions from ResepKoki.id.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postResepkoki({
query,
url,
}: {
/** Recipe search keyword (used when url is not provided) **/
query?: string,
/** ResepKoki recipe URL to fetch full recipe details **/
url?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/resepkoki',
            query: {
                'query': query,
                'url': url,
            },
        });
    }

    /**
     * Search Rule34Video (NSFW)
     * Search for videos on Rule34Video using a specific query string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rule34Video({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/rule34video',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Rule34Video Downloader (NSFW)
     * Search and retrieve download links for videos from Rule34Video based on the provided query.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rule34VideoDl({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/rule34video-dl',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search Seegore (NSFW)
     * Search and scrape video titles, thumbnails, and links from Seegore based on a query.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static seegore({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/seegore',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search messages on SendTheSong
     * Search for a specific name's messages on sendthesong.xyz
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sendthesong({
name,
page,
}: {
name: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/sendthesong',
            query: {
                'name': name,
                'page': page,
            },
        });
    }

    /**
     * Search sfile
     * This robust endpoint provides advanced search capabilities specifically tailored for sfile.mobi and sfile.co file sharing platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sfile({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/sfile',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search tracks on soundcloud
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static soundcloud({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/soundcloud',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search lagu dari soundcloud
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static soundcloud2({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/soundcloud2',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search the Spotify catalog
     * Return Spotify tracks, artists, albums and related catalog sections. Empty sections are arrays.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotify({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/spotify',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search albums on spotify
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotifyAlbum({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/spotify/album',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Search Spotify
     * Search tracks, artists, and albums from Spotify via SpotMP3 catalog API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotifySearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/spotify/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Spotify Search 2
     * Spotify tracks with duration in seconds. Preview is null when unavailable.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotify2({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/spotify2',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Spotify Search 2
     * Spotify tracks with duration in seconds. Preview is null when unavailable.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSpotify2({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/spotify2',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search stickers
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sticker({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/sticker',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search gifs from tenor
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tenor({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/tenor',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search videos on tiktok
     * Type of search (default video)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tiktok({
query,
type = 'video',
}: {
query: string,
type?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/tiktok',
            query: {
                'query': query,
                'type': type,
            },
        });
    }

    /**
     * TinEye Reverse Image Search
     * Find matching and similar images across the web using TinEye reverse image search engine.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tineye({
url,
page,
sort,
order,
}: {
url: string,
page?: number,
sort?: string,
order?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/tineye',
            query: {
                'url': url,
                'page': page,
                'sort': sort,
                'order': order,
            },
        });
    }

    /**
     * TinEye Reverse Image Search
     * Find matching and similar images across the web using TinEye reverse image search engine.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTineye({
url,
page,
sort,
order,
}: {
url: string,
page?: number,
sort?: string,
order?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/tineye',
            query: {
                'url': url,
                'page': page,
                'sort': sort,
                'order': order,
            },
        });
    }

    /**
     * Search Movie/TV
     * Search for movies or tv shows to get ID and type.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static unfilm({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/unfilm',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Get Movie/TV Detail and Embed
     * Get movie/tv details along with streaming embed URLs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static unfilmDetail({
type,
id,
season,
episode,
}: {
type: string,
id: string,
season?: number,
episode?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/unfilm/detail',
            query: {
                'type': type,
                'id': id,
                'season': season,
                'episode': episode,
            },
        });
    }

    /**
     * Get Trending Movies
     * Get weekly trending movies and tv shows.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static unfilmTrending(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/unfilm/trending',
        });
    }

    /**
     * Movie & TV Streaming Embed Servers Resolver
     * Search movies and TV shows via TMDB, returning ratings, posters, backdrops, IMDB IDs, and 30+ embed video streaming servers.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static vidbox({
query,
limit = 5,
season = 1,
episode = 1,
}: {
/** Movie or TV series title to search. **/
query: string,
/** Maximum number of search results to return. **/
limit?: number,
/** Season number for TV shows. **/
season?: number,
/** Episode number for TV shows. **/
episode?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/vidbox',
            query: {
                'query': query,
                'limit': limit,
                'season': season,
                'episode': episode,
            },
        });
    }

    /**
     * Movie & TV Streaming Embed Servers Resolver
     * Search movies and TV shows via TMDB, returning ratings, posters, backdrops, IMDB IDs, and 30+ embed video streaming servers.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postVidbox({
query,
limit = 5,
season = 1,
episode = 1,
}: {
/** Movie or TV series title to search. **/
query: string,
/** Maximum number of search results to return. **/
limit?: number,
/** Season number for TV shows. **/
season?: number,
/** Episode number for TV shows. **/
episode?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/vidbox',
            query: {
                'query': query,
                'limit': limit,
                'season': season,
                'episode': episode,
            },
        });
    }

    /**
     * Viu API for Homepage, Search, Detail, and Streaming
     * Scrape drama information and stream links from Viu. Supports homepage, search, detail, and streaming actions. Does not bypass premium paywalls.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static viu({
action,
query,
id,
epsid,
quality,
}: {
action: 'homepage' | 'search' | 'detail' | 'stream',
query?: string,
id?: string,
epsid?: string,
quality?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/viu',
            query: {
                'action': action,
                'query': query,
                'id': id,
                'epsid': epsid,
                'quality': quality,
            },
        });
    }

    /**
     * Viu API for Homepage, Search, Detail, and Streaming
     * Scrape drama information and stream links from Viu. Supports homepage, search, detail, and streaming actions. Does not bypass premium paywalls.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postViu({
action,
query,
id,
epsid,
quality,
}: {
action: 'homepage' | 'search' | 'detail' | 'stream',
query?: string,
id?: string,
epsid?: string,
quality?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/search/viu',
            query: {
                'action': action,
                'query': query,
                'id': id,
                'epsid': epsid,
                'quality': quality,
            },
        });
    }

    /**
     * Search wallpapers
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wallpaper({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/wallpaper',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search wikipedia indonesia
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wikipedia({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/wikipedia',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search images from yahoo
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static yahooImage({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/yahoo/image',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search videos on youtube
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static youtube({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/youtube',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Get search suggestions from youtube
     * This robust endpoint provides advanced search capabilities specifically tailored for the target platform or media type. By accepting a specific user query, it interfaces seamlessly with the corresponding external search engine, data repository, or API service to fetch highly relevant, up-to-date results. The endpoint processes the raw response and returns a cleanly structured JSON payload, typically containing titles, descriptions, direct URLs, and associated metadata. Developers can leverage this powerful tool to easily integrate comprehensive search functionalities into their chatbots, digital assistants, or customized aggregation dashboards without building complex, platform-specific scraping logic from scratch.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static youtubeSuggestion({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/youtube/suggestion',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Search YouTube Music
     * Search songs, videos, artists, albums, and playlists on YouTube Music.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ytmusicSearch({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/search/ytmusic/search',
            query: {
                'q': q,
            },
        });
    }

}