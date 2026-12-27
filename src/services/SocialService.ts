/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class SocialService {

    /**
     * Daily Positive Affirmation
     * Retrieve a random positive daily affirmation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static affirmation(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/affirmation',
        });
    }

    /**
     * Famous Architecture and Landmarks
     * Returns a Wikipedia summary for a named landmark or architectural structure, including thumbnail if available.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static architectureInfo({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/architecture/info',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Bluesky Profile and Post Stalker
     * Fetch public Bluesky (AT Protocol) profile information including DID, handle, display name, description, avatar, banner, follower count, following count, post count, account creation date, and recent posts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blueskyStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/bluesky-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Bluesky Profile and Post Stalker
     * Fetch public Bluesky (AT Protocol) profile information including DID, handle, display name, description, avatar, banner, follower count, following count, post count, account creation date, and recent posts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBlueskyStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/bluesky-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Weton Jawa Calculator
     * Calculate Javanese Weton (Pasaran & Neptu) from a Gregorian birth date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateWeton({
date,
}: {
date: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/calculate/weton',
            query: {
                'date': date,
            },
        });
    }

    /**
     * Weton Jawa Calculator
     * Calculate Javanese Weton (Pasaran & Neptu) from a Gregorian birth date.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCalculateWeton({
date,
}: {
date: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/calculate/weton',
            query: {
                'date': date,
            },
        });
    }

    /**
     * All Countries List
     * Get a list of all 250 countries and territories with metadata.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static countriesAll(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/countries/all',
        });
    }

    /**
     * Countries by World Region
     * Get countries filtered by geographic region (e.g., Asia, Europe, Americas, Africa, Oceania).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static countriesRegion({
region,
}: {
region: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/countries/region',
            query: {
                'region': region,
            },
        });
    }

    /**
     * Country by Capital City
     * Get country details by capital city name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static countryCapital({
capital,
}: {
capital: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/country/capital',
            query: {
                'capital': capital,
            },
        });
    }

    /**
     * Country Flag by ISO Code
     * Returns flag and country data for a given ISO alpha-2 or alpha-3 country code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static countryFlag({
code,
}: {
code: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/country/flag',
            query: {
                'code': code,
            },
        });
    }

    /**
     * Country Facts and Culture
     * Returns detailed facts and cultural information for a country by name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static countryInfo({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/country/info',
            query: {
                'name': name,
            },
        });
    }

    /**
     * Countries by Language
     * Returns a list of countries that speak the given language.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static countryLanguage({
language,
}: {
language: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/country/language',
            query: {
                'language': language,
            },
        });
    }

    /**
     * Facebook Profile and Page Stalker
     * Fetch public Facebook profile or page information including user/page ID, display name, biography, follower count, engagement stats, canonical URL, and avatar by username.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static facebookStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/facebook-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Facebook Profile and Page Stalker
     * Fetch public Facebook profile or page information including user/page ID, display name, biography, follower count, engagement stats, canonical URL, and avatar by username.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFacebookStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/facebook-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Daily Horoscope
     * Returns the daily horoscope for a given zodiac sign.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static horoscope({
sign,
day,
}: {
sign: string,
day?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/horoscope',
            query: {
                'sign': sign,
                'day': day,
            },
        });
    }

    /**
     * Instagram Profile Stalker
     * Fetch public Instagram profile information including user ID, numeric PK, display name, biography, verification status, private status, follower count, following count, posts count, profile picture, and canonical URL by username.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static instagramStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/instagram-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Instagram Profile Stalker
     * Fetch public Instagram profile information including user ID, numeric PK, display name, biography, verification status, private status, follower count, following count, posts count, profile picture, and canonical URL by username.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postInstagramStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/instagram-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Lord of the Rings Books
     * Returns a list of Lord of the Rings books from The One API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lotrBooks(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/lotr/books',
        });
    }

    /**
     * Motivational Quotes Library
     * Returns a random motivational quote from the type.fit quotes library.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static motivationalQuotes(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/motivational/quotes',
        });
    }

    /**
     * Museum Object Details (Met API)
     * Returns detailed metadata for a Metropolitan Museum of Art object by its numeric ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static museumOpenAccess({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/museum/open/access',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Metropolitan Museum Art Search
     * Searches the Metropolitan Museum of Art collection and returns detailed object data for the top results.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static museumSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/museum/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Open Collective Data
     * Get public data about an Open Collective organization.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static opencollective({
slug,
}: {
slug: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/opencollective',
            query: {
                'slug': slug,
            },
        });
    }

    /**
     * Pinterest User and Board Stalker
     * Fetch public Pinterest profile information including user ID, full name, username, bio, website, follower count, following count, pin count, board count, verification status, avatar, and top public boards.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pinterestStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/pinterest-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Pinterest User and Board Stalker
     * Fetch public Pinterest profile information including user ID, full name, username, bio, website, follower count, following count, pin count, board count, verification status, avatar, and top public boards.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPinterestStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/pinterest-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Quote of the Day
     * Returns the quote of the day from ZenQuotes with automatic DummyJSON fallback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static quoteToday(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/quote/today',
        });
    }

    /**
     * Reddit User Profile Stalker
     * Fetch public Reddit user profile information including display name, username, biography, live avatar card, canonical URL, user subreddit link, and recent activity timeline (posts and comments).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static redditStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/reddit-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Reddit User Profile Stalker
     * Fetch public Reddit user profile information including display name, username, biography, live avatar card, canonical URL, user subreddit link, and recent activity timeline (posts and comments).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRedditStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/reddit-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Random Tarot Card
     * Returns one or more random tarot cards.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tarotRandom({
n,
}: {
n?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/tarot/random',
            query: {
                'n': n,
            },
        });
    }

    /**
     * Telegram Channel, User, and Bot Stalker
     * Fetch public Telegram channel, group, user, or bot preview information including display name, username, bio, verification status, classification type, subscriber/member/monthly user count, high-res avatar, and deep link.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static telegramStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/telegram-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Telegram Channel, User, and Bot Stalker
     * Fetch public Telegram channel, group, user, or bot preview information including display name, username, bio, verification status, classification type, subscriber/member/monthly user count, high-res avatar, and deep link.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTelegramStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/telegram-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Threads User and Post Stalker
     * Fetch public Threads profile information including user ID, username, full name, biography, follower count, verification badge, private status, avatar image, external links, and recent threads or posts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static threadsStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/threads-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Threads User and Post Stalker
     * Fetch public Threads profile information including user ID, username, full name, biography, follower count, verification badge, private status, avatar image, external links, and recent threads or posts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postThreadsStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/threads-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * TikTok Profile Stalker
     * Fetch public TikTok user profile metadata including user ID, secUid, nickname, biography, verification status, private status, follower count, following count, total likes received, total video count, friend count, account creation timestamp, and high-res avatar.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tiktokStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/tiktok-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * TikTok Profile Stalker
     * Fetch public TikTok user profile metadata including user ID, secUid, nickname, biography, verification status, private status, follower count, following count, total likes received, total video count, friend count, account creation timestamp, and high-res avatar.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTiktokStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/tiktok-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Twitter / X Profile Stalker
     * Fetch public Twitter / X profile data including user ID, name, username, biography, location, joined date, follower count, following count, tweets count, likes count, media count, verified status, high-res avatar, and header banner.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static twitterStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/twitter-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * Twitter / X Profile Stalker
     * Fetch public Twitter / X profile data including user ID, name, username, biography, location, joined date, follower count, following count, tweets count, likes count, media count, verified status, high-res avatar, and header banner.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTwitterStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/twitter-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * UNESCO World Heritage Sites
     * Returns a list of UNESCO World Heritage Sites with id, name, description, and region information.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static unescoHeritage(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/unesco/heritage',
        });
    }

    /**
     * X (Twitter) Profile Stalker
     * Alias endpoint for /twitter-stalk to fetch public X (Twitter) profile metadata by username handle.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static xStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/x-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * X (Twitter) Profile Stalker
     * Alias endpoint for /twitter-stalk to fetch public X (Twitter) profile metadata by username handle.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postXStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/x-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * YouTube Channel and User Stalker
     * Fetch YouTube channel and user profile data including subscriber count, total videos, verified status, high-res avatar, banner, channel ID, RSS feed, and latest uploads by username or handle.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static youtubeStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/social/youtube-stalk',
            query: {
                'username': username,
            },
        });
    }

    /**
     * YouTube Channel and User Stalker
     * Fetch YouTube channel and user profile data including subscriber count, total videos, verified status, high-res avatar, banner, channel ID, RSS feed, and latest uploads by username or handle.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postYoutubeStalk({
username,
}: {
username: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/social/youtube-stalk',
            query: {
                'username': username,
            },
        });
    }

}