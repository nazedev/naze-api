/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class MusicService {

    /**
     * Random Music Genre
     * Generate a random, obscure music genre name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static genre(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/genre',
        });
    }

    /**
     * iTunes Lookup
     * Lookup an iTunes entity by ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static itunesLookup({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/itunes/lookup',
            query: {
                'id': id,
            },
        });
    }

    /**
     * iTunes Search
     * Search the iTunes store for songs, podcasts, movies, etc.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static itunesSearch({
term,
entity,
limit,
}: {
term: string,
entity?: 'song' | 'podcast' | 'movie' | 'audiobook' | 'software',
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/itunes/search',
            query: {
                'term': term,
                'entity': entity,
                'limit': limit,
            },
        });
    }

    /**
     * Song Lyrics
     * Get song lyrics by artist name and song title from Lyrics.ovh.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lyrics({
artist,
title,
}: {
artist: string,
title: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/lyrics',
            query: {
                'artist': artist,
                'title': title,
            },
        });
    }

    /**
     * MusicBrainz Area
     * MusicBrainz Area API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static musicbrainzArea({
query,
}: {
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/musicbrainz/area',
            query: {
                'query': query,
            },
        });
    }

    /**
     * MusicBrainz Artist Search
     * Search for music artists in the massive MusicBrainz open database.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static musicbrainzArtist({
q,
}: {
q: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/musicbrainz/artist',
            query: {
                'q': q,
            },
        });
    }

    /**
     * MusicBrainz Label
     * MusicBrainz label search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static musicbrainzLabel({
query,
}: {
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/musicbrainz/label',
            query: {
                'query': query,
            },
        });
    }

    /**
     * MusicBrainz Recording
     * MusicBrainz recording search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static musicbrainzRecording({
query,
}: {
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/musicbrainz/recording',
            query: {
                'query': query,
            },
        });
    }

    /**
     * MusicBrainz Release
     * MusicBrainz release search API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static musicbrainzRelease({
query,
}: {
query?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/musicbrainz/release',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Internet Radio Stations
     * Search for internet radio stations worldwide by name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static radioSearch({
name,
limit,
}: {
name: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/radio/search',
            query: {
                'name': name,
                'limit': limit,
            },
        });
    }

    /**
     * RannD Rocketune Music Search, Stream & Synced Lyrics
     * Search music tracks, fetch direct streaming and audio download URLs, and get synced LRC and plain lyrics via rannd.my.id.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rannd({
action,
query,
videoId,
artist,
}: {
action?: 'search' | 'stream' | 'lyrics',
query?: string,
videoId?: string,
artist?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/rannd',
            query: {
                'action': action,
                'query': query,
                'videoId': videoId,
                'artist': artist,
            },
        });
    }

    /**
     * RannD Rocketune Music Search, Stream & Synced Lyrics
     * Search music tracks, fetch direct streaming and audio download URLs, and get synced LRC and plain lyrics via rannd.my.id.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRannd({
action,
query,
videoId,
artist,
}: {
action?: 'search' | 'stream' | 'lyrics',
query?: string,
videoId?: string,
artist?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/music/rannd',
            query: {
                'action': action,
                'query': query,
                'videoId': videoId,
                'artist': artist,
            },
        });
    }

    /**
     * SoundCloud Music Track Search and Stream Extractor
     * Search for songs, audio tracks, and music on SoundCloud, returning stream links, download links, artist info, and artworks.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static soundcloudStream({
query,
limit = 5,
}: {
/** Song title, artist name, or keywords to search on SoundCloud. **/
query: string,
/** Maximum number of search results to return. **/
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/soundcloud/stream',
            query: {
                'query': query,
                'limit': limit,
            },
        });
    }

    /**
     * SoundCloud Music Track Search and Stream Extractor
     * Search for songs, audio tracks, and music on SoundCloud, returning stream links, download links, artist info, and artworks.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSoundcloudStream({
query,
limit = 5,
}: {
/** Song title, artist name, or keywords to search on SoundCloud. **/
query: string,
/** Maximum number of search results to return. **/
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/music/soundcloud/stream',
            query: {
                'query': query,
                'limit': limit,
            },
        });
    }

    /**
     * Spotify Partner Search, Metadata & 320kbps MP3 Downloader
     * Search tracks, albums, artists via Spotify Pathfinder GraphQL API, extract embed metadata (tracks, albums, playlists) with audio previews, and download full 320kbps MP3.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotifyPartner({
action,
query,
url,
id,
limit,
}: {
action?: 'search' | 'track' | 'album' | 'playlist' | 'download',
query?: string,
url?: string,
id?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/spotify/partner',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'id': id,
                'limit': limit,
            },
        });
    }

    /**
     * Spotify Partner Search, Metadata & 320kbps MP3 Downloader
     * Search tracks, albums, artists via Spotify Pathfinder GraphQL API, extract embed metadata (tracks, albums, playlists) with audio previews, and download full 320kbps MP3.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSpotifyPartner({
action,
query,
url,
id,
limit,
}: {
action?: 'search' | 'track' | 'album' | 'playlist' | 'download',
query?: string,
url?: string,
id?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/music/spotify/partner',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'id': id,
                'limit': limit,
            },
        });
    }

    /**
     * Spotify Info
     * Get info of a Spotify track/album from URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotifyInfo({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/spotify_info',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Spotify Info
     * Get info of a Spotify track/album from URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSpotifyInfo({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/music/spotify_info',
            query: {
                'url': url,
            },
        });
    }

    /**
     * YouTube Music Search & Filter
     * Search tracks, videos, albums, artists, and playlists on YouTube Music using native InnerTube with categorical protobuf filtering.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ytmusic({
query,
filter,
hl,
gl,
}: {
query: string,
filter?: 'all' | 'songs' | 'videos' | 'albums' | 'artists' | 'playlists',
hl?: string,
gl?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/music/ytmusic',
            query: {
                'query': query,
                'filter': filter,
                'hl': hl,
                'gl': gl,
            },
        });
    }

    /**
     * YouTube Music Search & Filter
     * Search tracks, videos, albums, artists, and playlists on YouTube Music using native InnerTube with categorical protobuf filtering.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postYtmusic({
query,
filter,
hl,
gl,
}: {
query: string,
filter?: 'all' | 'songs' | 'videos' | 'albums' | 'artists' | 'playlists',
hl?: string,
gl?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/music/ytmusic',
            query: {
                'query': query,
                'filter': filter,
                'hl': hl,
                'gl': gl,
            },
        });
    }

}