/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class AnimeService {

    /**
     * Anichi.to - Anime Detail
     * Fetch anime metadata, synopsis, rating, genres, and MAL ID from an Anichi.to anime URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anichiDetail({
url,
}: {
/** Anichi.to / Anichi.cz anime detail URL **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/anichi/detail',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Anichi.to - Latest Updated Anime
     * Fetch the latest updated anime list from Anichi.to.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anichiLatest(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/anichi/latest',
        });
    }

    /**
     * Anichi.to - Most Viewed Anime
     * Fetch popular / most-viewed anime from Anichi.to.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anichiPopular(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/anichi/popular',
        });
    }

    /**
     * Anichi.to - Search Anime
     * Search anime titles on Anichi.to by keyword.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anichiSearch({
q,
}: {
/** Anime search keyword **/
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/anichi/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Anichin Donghua & Anime Sub Indo Scraper
     * Fetch latest releases, schedule, genres, anime details, episodes, and streaming/download links from anichin.moe.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anichin({
action,
query,
}: {
action?: 'home' | 'genres' | 'search' | 'info' | 'episode',
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/anichin',
            query: {
                'action': action,
                'query': query,
            },
        });
    }

    /**
     * Anichin Donghua & Anime Sub Indo Scraper
     * Fetch latest releases, schedule, genres, anime details, episodes, and streaming/download links from anichin.moe.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAnichin({
action,
query,
}: {
action?: 'home' | 'genres' | 'search' | 'info' | 'episode',
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/anime/anichin',
            query: {
                'action': action,
                'query': query,
            },
        });
    }

    /**
     * AniList User Profile Stalker
     * Fetch AniList user profile, avatar, anime/manga statistics, episodes watched, mean score, and banner via AniList GraphQL API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anilistStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/anilist-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * AniList User Profile Stalker
     * Fetch AniList user profile, avatar, anime/manga statistics, episodes watched, mean score, and banner via AniList GraphQL API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAnilistStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/anime/anilist-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Animasu Anime Scraper & Stream Resolver
     * Fetch latest anime releases, search anime titles, check airing schedule, get anime details and retrieve stream embed links from Animasu.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static animasu({
action = 'latest',
query,
url,
page = 1,
}: {
action?: 'latest' | 'search' | 'schedule' | 'detail' | 'episode',
query?: string,
url?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/animasu',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'page': page,
            },
        });
    }

    /**
     * AnimeIn Streaming Anime Sub Indo Scraper
     * Fetch anime catalog, hot releases, search catalog, weekly schedule, and genres from animeinweb.com (with automatic AniList fallback).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static animein({
action,
query,
day,
limit,
}: {
action?: 'home' | 'search' | 'genres' | 'schedule',
query?: string,
day?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/animein',
            query: {
                'action': action,
                'query': query,
                'day': day,
                'limit': limit,
            },
        });
    }

    /**
     * AnimeIn Streaming Anime Sub Indo Scraper
     * Fetch anime catalog, hot releases, search catalog, weekly schedule, and genres from animeinweb.com (with automatic AniList fallback).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAnimein({
action,
query,
day,
limit,
}: {
action?: 'home' | 'search' | 'genres' | 'schedule',
query?: string,
day?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/anime/animein',
            query: {
                'action': action,
                'query': query,
                'day': day,
                'limit': limit,
            },
        });
    }

    /**
     * BacaKomik Manga, Manhwa & Manhua Scraper
     * Browse latest manga updates, search titles, retrieve full chapter list, and extract chapter reader image URLs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bacakomik({
action,
query,
url,
page,
}: {
action?: 'latest' | 'search' | 'detail' | 'chapter',
query?: string,
url?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/bacakomik',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'page': page,
            },
        });
    }

    /**
     * BacaKomik Manga, Manhwa & Manhua Scraper
     * Browse latest manga updates, search titles, retrieve full chapter list, and extract chapter reader image URLs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBacakomik({
action,
query,
url,
page,
}: {
action?: 'latest' | 'search' | 'detail' | 'chapter',
query?: string,
url?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/anime/bacakomik',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'page': page,
            },
        });
    }

    /**
     * Digimon Level
     * Digimon Level API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static digimonLevel(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/digimon/level',
        });
    }

    /**
     * Random Digimon
     * Retrieve a random Digimon from the Digimon API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static digimonRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/digimon/random',
        });
    }

    /**
     * Digimon Search
     * Search for Digimon characters by name to get their level and image.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static digimonSearch({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/digimon/search',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Donghive Donghua Streaming & Details Scraper
     * Fetch donghua catalog, series metadata, episode list, and Dailymotion streaming video IDs from donghive.vip.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static donghive({
action,
query,
page,
}: {
action?: 'catalog' | 'series' | 'episode',
query?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/donghive',
            query: {
                'action': action,
                'query': query,
                'page': page,
            },
        });
    }

    /**
     * Donghive Donghua Streaming & Details Scraper
     * Fetch donghua catalog, series metadata, episode list, and Dailymotion streaming video IDs from donghive.vip.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDonghive({
action,
query,
page,
}: {
action?: 'catalog' | 'series' | 'episode',
query?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/anime/donghive',
            query: {
                'action': action,
                'query': query,
                'page': page,
            },
        });
    }

    /**
     * Jikan Characters
     * Jikan Characters API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanCharacters({
q,
}: {
q?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/characters',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Jikan Clubs
     * Jikan Clubs API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanClubs({
q,
}: {
q?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/clubs',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Jikan Anime Genres
     * Jikan Anime Genres API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanGenresAnime(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/genres/anime',
        });
    }

    /**
     * Jikan Manga Genres
     * Jikan Manga Genres API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanGenresManga(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/genres/manga',
        });
    }

    /**
     * Jikan Magazines
     * Jikan Magazines API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanMagazines(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/magazines',
        });
    }

    /**
     * Jikan Manga Search
     * Jikan Manga Search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanMangaSearch({
q,
}: {
q?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/manga/search',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Jikan People
     * Jikan People API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanPeople({
q,
}: {
q?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/people',
            query: {
                'q': q,
            },
        });
    }

    /**
     * Jikan Seasons Now
     * Jikan Seasons Now API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanSeasonsNow(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/seasons/now',
        });
    }

    /**
     * Jikan Seasons Upcoming
     * Jikan Seasons Upcoming API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanSeasonsUpcoming(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/seasons/upcoming',
        });
    }

    /**
     * Jikan Top Anime
     * Jikan Top Anime API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanTopAnime(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/top/anime',
        });
    }

    /**
     * Jikan Top Characters
     * Jikan Top Characters API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanTopCharacters(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/top/characters',
        });
    }

    /**
     * Jikan Top Manga
     * Jikan Top Manga API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static jikanTopManga(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/jikan/top/manga',
        });
    }

    /**
     * Kitsu Anime Search
     * Search for anime titles, descriptions, and ratings on Kitsu.io.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static kitsuAnime({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/kitsu/anime',
            query: {
                'q': q,
            },
        });
    }

    /**
     * KomikStation Manhwa and Manga Search & Details
     * Search manhwa, read Indonesian chapters, extract chapter links, synopsis, cover, and direct download links from KomikStation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static komikstation({
action = 'search',
query,
url,
limit = 5,
}: {
/** Action type: 'search' to find manga, 'detail' to fetch manga chapters and metadata. **/
action?: 'search' | 'detail',
/** Search keywords (required when action is 'search'). **/
query?: string,
/** KomikStation manga page URL (required when action is 'detail'). **/
url?: string,
/** Max number of search results to return. **/
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/komikstation',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'limit': limit,
            },
        });
    }

    /**
     * KomikStation Manhwa and Manga Search & Details
     * Search manhwa, read Indonesian chapters, extract chapter links, synopsis, cover, and direct download links from KomikStation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postKomikstation({
action = 'search',
query,
url,
limit = 5,
}: {
/** Action type: 'search' to find manga, 'detail' to fetch manga chapters and metadata. **/
action?: 'search' | 'detail',
/** Search keywords (required when action is 'search'). **/
query?: string,
/** KomikStation manga page URL (required when action is 'detail'). **/
url?: string,
/** Max number of search results to return. **/
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/anime/komikstation',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'limit': limit,
            },
        });
    }

    /**
     * Nakanime Anime Streaming and Database Scraper
     * Fetch latest anime releases, filter by genre, search anime titles, get anime details, and retrieve episode streaming video URLs from Nakanime.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nakanime({
action = 'latest',
query,
order = 'latest',
genre,
slug,
page = 1,
}: {
action?: 'latest' | 'search' | 'genre' | 'genres' | 'detail' | 'episode',
query?: string,
order?: 'latest' | 'popular' | 'rating' | 'update' | 'title' | 'titlereverse',
genre?: string,
slug?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nakanime',
            query: {
                'action': action,
                'query': query,
                'order': order,
                'genre': genre,
                'slug': slug,
                'page': page,
            },
        });
    }

    /**
     * NekosBest Random Media
     * Get random anime pictures or roleplay GIFs (hug, kiss, pat, etc).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekosbest({
type,
amount,
}: {
type?: 'neko' | 'husbando' | 'kitsune' | 'waifu' | 'hug' | 'kiss' | 'pat' | 'slap' | 'smug' | 'tickle' | 'yeet',
amount?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nekosbest',
            query: {
                'type': type,
                'amount': amount,
            },
        });
    }

    /**
     * NekosBest Hug
     * NekosBest Hug API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekosbestHug(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nekosbest/hug',
        });
    }

    /**
     * NekosBest Husbando
     * NekosBest Husbando API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekosbestHusbando(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nekosbest/husbando',
        });
    }

    /**
     * NekosBest Kiss
     * NekosBest Kiss API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekosbestKiss(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nekosbest/kiss',
        });
    }

    /**
     * NekosBest Kitsune
     * NekosBest Kitsune API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekosbestKitsune(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nekosbest/kitsune',
        });
    }

    /**
     * NekosBest Pat
     * NekosBest Pat API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekosbestPat(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nekosbest/pat',
        });
    }

    /**
     * NekosBest Waifu
     * NekosBest Waifu API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekosbestWaifu(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nekosbest/waifu',
        });
    }

    /**
     * NekosBest Yeet
     * NekosBest Yeet API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekosbestYeet(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/nekosbest/yeet',
        });
    }

    /**
     * OtakOtaku Anime Database & Search Scraper
     * Search Indonesian anime database and retrieve comprehensive anime metadata including synopsis, score, studios, characters, and voice actors.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static otakotaku({
action,
query,
id,
}: {
action?: 'search' | 'detail',
query?: string,
id?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/otakotaku',
            query: {
                'action': action,
                'query': query,
                'id': id,
            },
        });
    }

    /**
     * OtakOtaku Anime Database & Search Scraper
     * Search Indonesian anime database and retrieve comprehensive anime metadata including synopsis, score, studios, characters, and voice actors.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postOtakotaku({
action,
query,
id,
}: {
action?: 'search' | 'detail',
query?: string,
id?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/anime/otakotaku',
            query: {
                'action': action,
                'query': query,
                'id': id,
            },
        });
    }

    /**
     * Random Anime Quote
     * Returns a random anime quote from Animechan with resilient fallback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quote(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/quote',
        });
    }

    /**
     * Search Anime Quotes from OtakOtaku
     * Search iconic quotes from popular anime by keyword, character name, or anime title.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quotes({
query,
filter,
}: {
/** Search keyword, anime name, or character name **/
query: string,
/** Search filter mode: quote, character, or anime (default: quote) **/
filter?: 'quote' | 'character' | 'anime',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/quotes',
            query: {
                'query': query,
                'filter': filter,
            },
        });
    }

    /**
     * Search Anime Quotes from OtakOtaku
     * Search iconic quotes from popular anime by keyword, character name, or anime title.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postQuotes({
query,
filter,
}: {
/** Search keyword, anime name, or character name **/
query: string,
/** Search filter mode: quote, character, or anime (default: quote) **/
filter?: 'quote' | 'character' | 'anime',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/anime/quotes',
            query: {
                'query': query,
                'filter': filter,
            },
        });
    }

    /**
     * Trace Anime Scene
     * Search for the exact anime scene by image URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tracemoe({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/anime/tracemoe',
            query: {
                'url': url,
            },
        });
    }

}