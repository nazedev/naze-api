/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class DownloadService {

    /**
     * Multi Platform Video Downloader
     * Download videos from Tiktok, Twitter, YouTube, etc using 9xbuddy bypass.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static xbuddy({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/9xbuddy',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Multi Platform Video Downloader
     * Download videos from Tiktok, Twitter, YouTube, etc using 9xbuddy bypass.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post9Xbuddy({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/9xbuddy',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download aio
     * This endpoint provides an all-in-one downloader functionality utilizing an internal scraping library. By accepting a valid URL, it automatically detects the target platform and attempts to extract downloadable media content. The result is returned as structured JSON containing media links and relevant metadata.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aio({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/aio',
            query: {
                'url': url,
            },
        });
    }

    /**
     * All-In-One Media Downloader
     * Download video and audio streams from supported platforms including YouTube, TikTok, Facebook, and Instagram.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aioDownloader({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/aio/downloader',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download aio 2
     * This secondary all-in-one downloader endpoint leverages an external generative API (eepy.today) to extract media from a wide range of unsupported or strictly protected platforms. It accepts a target URL via POST and returns the scraped media metadata in a structured JSON response.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aio2({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/aio2',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Bilibili Downloader
     * Get direct video & audio URL from Bilibili.tv
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bilibili({
url,
quality,
}: {
url: string,
quality?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/bilibili',
            query: {
                'url': url,
                'quality': quality,
            },
        });
    }

    /**
     * CapCut Template Video and Metadata Downloader
     * Download CapCut template direct video MP4, title, duration, author details, and play statistics from template URLs or IDs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static capcutDownload({
url,
}: {
/** CapCut template link or template ID. **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/capcut/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * CapCut Template Video and Metadata Downloader
     * Download CapCut template direct video MP4, title, duration, author details, and play statistics from template URLs or IDs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCapcutDownload({
url,
}: {
/** CapCut template link or template ID. **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/capcut/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download douyin
     * This highly specialized endpoint enables the extraction and downloading of media from Douyin (Chinese TikTok). Utilizing a complex scraping mechanism that bypasses token validation, calculates specific hashes, and handles dynamic cookies, it successfully retrieves high-quality video formats without watermarks. The response includes comprehensive metadata alongside the video streamed directly as a Base64-encoded string. This is essential for applications looking to bridge cross-region content barriers and automate the archiving of popular Douyin videos securely and reliably.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static douyin({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/douyin',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Douyin Video and Image Carousel Downloader
     * Download watermark-free videos, slide images, and MP3 audio from Douyin and TikTok URLs via tiktokio engine.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static douyinDownload({
url,
}: {
/** Douyin or TikTok video / photo carousel URL. **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/douyin/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Douyin Video and Image Carousel Downloader
     * Download watermark-free videos, slide images, and MP3 audio from Douyin and TikTok URLs via tiktokio engine.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDouyinDownload({
url,
}: {
/** Douyin or TikTok video / photo carousel URL. **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/douyin/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Stream douyin video
     * Proxy endpoint to stream douyin video using token
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static douyinStream({
token,
}: {
token: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/douyin/stream',
            query: {
                'token': token,
            },
        });
    }

    /**
     * DownVideo All-in-One Downloader
     * Supports YouTube natively, and optionally TikTok/Instagram via downvideo API (though it might fail on bot protection).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static downvideo({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/downvideo',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download facebook
     * This endpoint offers a streamlined solution for downloading public media content directly from Facebook. By supplying a valid Facebook video or post URL, the internal scraper parses the page and extracts the direct download links for the media, typically in both SD and HD qualities if available. This functionality is crucial for developers integrating social media archiving, offline viewing features, or versatile media management bots without needing complex API authentications.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static facebook({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/facebook',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download gdrive
     * This endpoint facilitates the extraction of direct download links from publicly shared Google Drive files. By scraping the provided Drive URL, it elegantly bypasses the standard Drive viewer interface, retrieves the actual file name, and constructs a direct, automatable download link using the unique file ID. This tool is highly advantageous for developers building file management utilities or download managers who need to programmatically fetch assets hosted on Google Drive without requiring OAuth integration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gdrive({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/gdrive',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Google Drive File Downloader
     * Direct download link generator and metadata extractor for public Google Drive files.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gdriveDownload({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/gdrive/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Google Drive File Downloader
     * Direct download link generator and metadata extractor for public Google Drive files.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGdriveDownload({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/gdrive/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download github
     * This versatile endpoint parses and fetches metadata from various GitHub URLs, including repositories, individual files, and gists. Utilizing the GitHub REST API, it intelligently identifies the URL type and retrieves comprehensive data such as repository statistics, raw file contents (decoded from Base64), and gist structures. This endpoint provides developers with an essential utility to programmatically inspect codebases, download raw file assets, and integrate GitHub repository insights directly into their applications or developer tools.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static github({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/github',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download github
     * This versatile endpoint parses and fetches metadata from various GitHub URLs, including repositories, individual files, and gists. Utilizing the GitHub REST API, it intelligently identifies the URL type and retrieves comprehensive data such as repository statistics, raw file contents (decoded from Base64), and gist structures. This endpoint provides developers with an essential utility to programmatically inspect codebases, download raw file assets, and integrate GitHub repository insights directly into their applications or developer tools.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGithub({
requestBody,
}: {
requestBody: {
url: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/github',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * GitHub Repository Downloader
     * Get direct archive ZIP and TAR.GZ download links and metadata for any public GitHub repository.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static githubDownload({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/github/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download instagram
     * This endpoint provides robust media downloading capabilities for Instagram content. By processing a valid Instagram post or reel URL, it utilizes an internal scraper to securely bypass generic access restrictions and extracts the highest available quality media links (videos or images). It seamlessly formats and returns the media data in a structured JSON response. This is highly recommended for developers needing to build social media aggregators or personal archive tools with reliable Instagram integration without relying on complex, heavily rate-limited official APIs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static instagram({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/instagram',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Instagram Native + Fallback Combo Downloader
     * Multi-layered Instagram Downloader using GraphQL, FastDL, DownloadGram, and Direct Fetch to bypass limits.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static instagram2({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/instagram2',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download instagram 3
     * This endpoint offers a powerful tertiary method for downloading Instagram media by leveraging an alternative API provider (SaveVid).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static instagram3({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/instagram3',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Instagram Media Downloader
     * Download Instagram Reels, Videos, Photos, and Carousel posts with direct CDN download URLs using the Instaloadr service.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static instaloadr({
url,
mediaType,
}: {
url: string,
mediaType?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/instaloadr',
            query: {
                'url': url,
                'media_type': mediaType,
            },
        });
    }

    /**
     * Instagram Media Downloader
     * Download Instagram Reels, Videos, Photos, and Carousel posts with direct CDN download URLs using the Instaloadr service.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postInstaloadr({
url,
mediaType,
}: {
url: string,
mediaType?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/instaloadr',
            query: {
                'url': url,
                'media_type': mediaType,
            },
        });
    }

    /**
     * Download mediafire
     * This endpoint simplifies the process of retrieving direct download links from MediaFire file hosting pages. By scraping the provided MediaFire URL, it navigates the site structure to extract the actual underlying file URI, bypassing the standard user-facing download landing page. The service automatically returns the direct link alongside file metadata if available. This functionality is ideal for developers creating specialized download managers or automated file-fetching utilities that require uninterrupted access to user-uploaded MediaFire assets without manual intervention.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mediafire({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/mediafire',
            query: {
                'url': url,
            },
        });
    }

    /**
     * MediaFire Downloader
     * Extract direct download link and file metadata from MediaFire URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mediafireDownload({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/mediafire/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download meganz
     * This endpoint provides a specialized solution for downloading files hosted on MEGA.nz. Utilizing a custom scraper built to interact with MEGA cloud unique encryption and URL structure, it successfully retrieves the direct streaming or downloading link for the requested asset. It bypasses the standard web interface to return a clean JSON payload containing the accessible media URI. Developers can seamlessly integrate this endpoint to automate secure file fetching from MEGA, making it an essential tool for comprehensive cloud storage aggregators and bot utilities.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static meganz({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/meganz',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Nekopoi detail
     * This endpoint fetches detailed information and media links for specific entries on the Nekopoi platform. By providing a valid ID, it queries the internal library to retrieve comprehensive metadata, including titles, descriptions, and available download or streaming links. This premium-restricted API is tailored for specialized content aggregators and automated bots operating within niche anime communities, ensuring reliable and structured access to detailed media profiles.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekopoi({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/nekopoi',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Nekopoi Anime & AV Downloader Scraper
     * Scrape home episodes, search titles, and extract download/streaming links from Nekopoi with automatic DoH bypass.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekopoiDownload({
action,
query,
url,
page,
}: {
action?: 'home' | 'search' | 'detail',
query?: string,
url?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/nekopoi/download',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'page': page,
            },
        });
    }

    /**
     * Nekopoi Anime & AV Downloader Scraper
     * Scrape home episodes, search titles, and extract download/streaming links from Nekopoi with automatic DoH bypass.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNekopoiDownload({
action,
query,
url,
page,
}: {
action?: 'home' | 'search' | 'detail',
query?: string,
url?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/nekopoi/download',
            query: {
                'action': action,
                'query': query,
                'url': url,
                'page': page,
            },
        });
    }

    /**
     * Nekopoi series
     * This endpoint retrieves complete series data from the Nekopoi platform. Utilizing a specific series ID, it extracts comprehensive information about the entire series, including episodes, related media, and overall metadata. Protected by premium access controls, this endpoint is an invaluable tool for developers building specialized cataloging applications or niche streaming bots, allowing them to programmatically index and present entire series collections efficiently and reliably.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nekopoiSeries({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/nekopoi/series',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Download nhentai
     * This endpoint retrieves highly detailed metadata and image links for specific doujinshi galleries hosted on nHentai. By providing a valid gallery ID, the service utilizes a dedicated scraper to bypass standard viewing restrictions and parses the site structure. It returns a comprehensive JSON object containing high-resolution image links, tags, upload dates, and scanlator information. As a premium-restricted feature, it allows developers building niche manga readers or archiving bots to programmatically fetch complete gallery details reliably and efficiently.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nhentai({
id,
}: {
id: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/nhentai',
            query: {
                'id': id,
            },
        });
    }

    /**
     * YouTube Downloader via NoTube
     * Download YouTube videos or audio using NoTube API
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static notube({
url,
format,
}: {
url: string,
format?: 'mp4' | 'mp3' | 'm4a',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/notube',
            query: {
                'url': url,
                'format': format,
            },
        });
    }

    /**
     * Download pinterest
     * This endpoint provides reliable media downloading capabilities tailored specifically for Pinterest. Accepting a valid Pinterest pin or video URL, it interacts with an internal scraping mechanism to extract the direct source link of the image or video asset. It bypasses the standard UI overlays and returns the direct media URI within a structured JSON response. Developers can integrate this endpoint to effortlessly enhance content aggregation boards, social media archiving tools, and image downloader applications with robust Pinterest compatibility.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pinterest({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/pinterest',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Pinterest Downloader 2
     * Download image/video from Pinterest using Snappin
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pinterest2({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/pinterest2',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download rule34video
     * This specialized endpoint extracts detailed metadata and direct streaming links from the Rule34Video platform. By accepting a valid video URL, it deploys a custom scraper designed to navigate the platform layout and bypass basic viewing constraints. The resulting JSON response contains comprehensive video details, including titles, durations, and direct media URIs. As a premium-restricted API, it enables developers within niche communities to automate the indexing and retrieval of adult animated content securely and without maintaining complex local scraping logic.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rule34Video({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/rule34video',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download from savefrom
     * This highly versatile endpoint leverages the renowned SaveFrom.net architecture to extract download links from a multitude of popular video-sharing platforms. By supplying a target media URL, it mimics a browser request, parses the standard SaveFrom response, and retrieves all available video qualities and formats. The extracted download links are neatly packaged in a JSON response. Developers can utilize this generic downloader as a powerful, multi-platform fallback or primary scraping tool for building comprehensive video downloading bots and utilities.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static savefrom({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/savefrom',
            query: {
                'url': url,
            },
        });
    }

    /**
     * SaveFrom Multi-Platform Video Downloader
     * Universal media scraper utilizing SaveFrom API with DoH bypass to extract download streams for YouTube, TikTok, and other platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static savefromDownload({
url,
}: {
/** Target video URL (YouTube, TikTok, Facebook, etc.) **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/savefrom/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * SaveFrom Multi-Platform Video Downloader
     * Universal media scraper utilizing SaveFrom API with DoH bypass to extract download streams for YouTube, TikTok, and other platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSavefromDownload({
url,
}: {
/** Target video URL (YouTube, TikTok, Facebook, etc.) **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/savefrom/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Savefromins Downloader
     * Download videos and images from Instagram and TikTok via savefromins.com
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static savefromins({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/savefromins',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download YouTube via Savetube
     * This endpoint extracts YouTube media (MP4/MP3) using the Savetube scraper engine with automatic external fallbacks.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static savetube({
url,
format,
}: {
url: string,
format?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/savetube',
            query: {
                'url': url,
                'format': format,
            },
        });
    }

    /**
     * Download seegore
     * This endpoint provides robust scraping capabilities for the SeeGore platform, extracting detailed metadata and direct video links from individual posts. Utilizing Cheerio to parse the HTML structure, it reliably retrieves the post title, author, upload date, engagement metrics (views, comments, ratings), and the raw MP4 video source URI. This service is designed for specialized content archiving and bot integrations, allowing developers to programmatically fetch detailed statistics and media files from the platform securely and efficiently.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static seegore({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/seegore',
            query: {
                'url': url,
            },
        });
    }

    /**
     * snack video
     * This API endpoint allows you to retrieve detailed information and the direct download link for a video hosted on Snack Video. By providing the Snack Video URL, the API scrapes the necessary data, including the video's title, description, thumbnail, upload date, direct video URL, duration, and interaction statistics (views, likes, shares). It also extracts information about the video's creator, such as their name, profile URL, and bio. This endpoint is designed for developers who need to integrate Snack Video content into their applications or services, offering a comprehensive data payload for each video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static snackvideo({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/snackvideo',
            query: {
                'url': url,
            },
        });
    }

    /**
     * snack video
     * This API endpoint allows you to retrieve detailed information and the direct download link for a video hosted on Snack Video. By providing the Snack Video URL, the API scrapes the necessary data, including the video's title, description, thumbnail, upload date, direct video URL, duration, and interaction statistics (views, likes, shares). It also extracts information about the video's creator, such as their name, profile URL, and bio. This endpoint is designed for developers who need to integrate Snack Video content into their applications or services, offering a comprehensive data payload for each video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSnackvideo({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/snackvideo',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Snaptik TikTok Video Downloader
     * Download watermark-free MP4 videos and HD streams from TikTok URLs via Snaptik.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static snaptik({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/snaptik',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Snaptik TikTok Video Downloader
     * Download watermark-free MP4 videos and HD streams from TikTok URLs via Snaptik.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSnaptik({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/snaptik',
            query: {
                'url': url,
            },
        });
    }

    /**
     * SnapYT YouTube Video & Audio Formats Downloader
     * Download YouTube videos and audio formats with signed direct GoogleVideo streams, proxy downloads, and adaptive formats via SnapYT.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static snapyt({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/snapyt',
            query: {
                'url': url,
            },
        });
    }

    /**
     * SnapYT YouTube Video & Audio Formats Downloader
     * Download YouTube videos and audio formats with signed direct GoogleVideo streams, proxy downloads, and adaptive formats via SnapYT.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSnapyt({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/snapyt',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download soundcloud
     * This endpoint facilitates the extraction of high-quality audio streams and track metadata from SoundCloud. By processing a valid SoundCloud track URL, it interfaces with a dedicated scraper to bypass standard player restrictions and retrieves the direct audio URI along with details such as track title, artist, and cover art. This is highly useful for developers building music aggregator applications, custom audio players, or archiving tools that require reliable and programmatic access to SoundCloud extensive audio catalog without complex API authentication.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static soundcloud({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/soundcloud',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Spotidown Spotify Downloader & Search
     * Search tracks or download MP3 audio and HD cover art from Spotify URLs using Spotidown.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotidown({
query,
download,
}: {
query: string,
download?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/spotidown',
            query: {
                'query': query,
                'download': download,
            },
        });
    }

    /**
     * Spotidown Spotify Downloader & Search
     * Search tracks or download MP3 audio and HD cover art from Spotify URLs using Spotidown.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSpotidown({
query,
download,
}: {
query: string,
download?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/spotidown',
            query: {
                'query': query,
                'download': download,
            },
        });
    }

    /**
     * Download spotify
     * This endpoint provides a robust solution for extracting metadata and downloading tracks directly from Spotify. Accepting a valid Spotify track URL, it utilizes specialized scraping logic to securely bypass platform barriers and fetch the direct audio streaming link alongside comprehensive track details like artist, album, and release date. This functionality is essential for developers integrating seamless music downloading features into utility bots or personal media archiving platforms, offering users a quick and reliable way to access Spotify tracks.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotify({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/spotify',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download Spotify Audio
     * Extract direct MP3 download URL and track metadata from Spotify track URL or ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotifyDownload({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/spotify/download',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Spotify Universal Scraper & 320kbps MP3 Downloader
     * Universal Spotify scraper supporting tracks, albums, playlists, artists, and podcasts via native Next.js embed hydration, official 128kbps previews, and direct 320kbps MP3 download resolution.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotifyUniversal({
url,
download,
track,
}: {
url: string,
download?: boolean,
track?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/spotify/universal',
            query: {
                'url': url,
                'download': download,
                'track': track,
            },
        });
    }

    /**
     * Spotify Universal Scraper & 320kbps MP3 Downloader
     * Universal Spotify scraper supporting tracks, albums, playlists, artists, and podcasts via native Next.js embed hydration, official 128kbps previews, and direct 320kbps MP3 download resolution.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSpotifyUniversal({
url,
download,
track,
}: {
url: string,
download?: boolean,
track?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/spotify/universal',
            query: {
                'url': url,
                'download': download,
                'track': track,
            },
        });
    }

    /**
     * Spotify Downloader
     * Download a Spotify track by matching with YouTube Music.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spotify2({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/spotify2',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Spotify Downloader
     * Download a Spotify track by matching with YouTube Music.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSpotify2({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/spotify2',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Pinterest Video Downloader
     * Download Pinterest videos, covers, and media in HD quality using the SSSpin service.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ssspin({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/ssspin',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Pinterest Video Downloader
     * Download Pinterest videos, covers, and media in HD quality using the SSSpin service.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSsspin({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/ssspin',
            query: {
                'url': url,
            },
        });
    }

    /**
     * TikTok, SnackVideo, Likee Downloader
     * Mendownload video TikTok, SnackVideo, atau Likee tanpa watermark menggunakan appdl.pro
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sstik({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/sstik',
            query: {
                'url': url,
            },
        });
    }

    /**
     * TikTok, SnackVideo, Likee Downloader
     * Mendownload video TikTok, SnackVideo, atau Likee tanpa watermark menggunakan appdl.pro
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSstik({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/sstik',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Terabox Info & Download
     * Extract info from Terabox link. Note: For downloading, it requires ndus cookie.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static terabox({
url,
ndus,
}: {
url: string,
ndus?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/terabox',
            query: {
                'url': url,
                'ndus': ndus,
            },
        });
    }

    /**
     * Terabox Info & Download
     * Extract info from Terabox link. Note: For downloading, it requires ndus cookie.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTerabox({
url,
ndus,
}: {
url: string,
ndus?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/terabox',
            query: {
                'url': url,
                'ndus': ndus,
            },
        });
    }

    /**
     * TeraBox Link Resolver & API Client
     * Resolve TeraBox share links, extract file metadata and folder structure, or fetch TeraBox system configuration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static teraboxDownload({
action = 'resolve',
url,
ndus,
dir = '',
page = 1,
}: {
action?: 'resolve' | 'config' | 'check',
url?: string,
ndus?: string,
dir?: string,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/terabox/download',
            query: {
                'action': action,
                'url': url,
                'ndus': ndus,
                'dir': dir,
                'page': page,
            },
        });
    }

    /**
     * Download tiktok
     * This endpoint serves as the primary TikTok media downloader, leveraging an internal scraping library to extract high-quality, watermark-free videos and metadata. By accepting a standard TikTok video URL, it rapidly parses the platform data structures and returns the direct video URI within a clean JSON response. This reliable tool is perfect for developers building social media archiving utilities or content reposting bots that require immediate, unimpeded access to trending TikTok media.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tiktok({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/tiktok',
            query: {
                'url': url,
            },
        });
    }

    /**
     * TikTok Comment Sticker Scraper
     * Extract custom animated or static stickers sent in comments of any TikTok video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tiktokStickers({
url,
pages,
}: {
url: string,
pages?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/tiktok/stickers',
            query: {
                'url': url,
                'pages': pages,
            },
        });
    }

    /**
     * Download tiktok2
     * This secondary TikTok downloader endpoint offers an alternative scraping mechanism through a dedicated external API provider (BK9). It accepts a TikTok URL and securely proxies the request to retrieve both video and audio assets, typically without watermarks. By returning the comprehensive media URIs in a structured format, it acts as an invaluable fallback for developers aiming to maintain high availability in their media download applications, ensuring consistent service even if primary internal scraping methods are temporarily disrupted.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tiktok2({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/tiktok2',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download tiktok3
     * This supplementary TikTok downloader endpoint provides a third, highly resilient method for extracting TikTok media utilizing another distinct external service (eepy.today). Functioning via a POST request, it securely transmits the target URL and returns a detailed JSON response encompassing various available video formats and audio tracks. This API is strategically implemented as a final fallback layer, guaranteeing maximum download success rates for developers managing high-traffic, versatile social media aggregation and archiving platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tiktok3({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/tiktok3',
            query: {
                'url': url,
            },
        });
    }

    /**
     * TikTok Video Downloader
     * Download TikTok videos without watermark using RapidAPI
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ttdl({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/ttdl',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Twitter Video & Image Downloader
     * Download high-quality videos, GIFs, and high-resolution photos from Twitter/X tweets without browser automation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static twitterDownloader({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/twitter/downloader',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Twitter Video & Image Downloader
     * Download high-quality videos, GIFs, and high-resolution photos from Twitter/X tweets without browser automation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTwitterDownloader({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/twitter/downloader',
            query: {
                'url': url,
            },
        });
    }

    /**
     * VideoDropper Instagram Media Downloader
     * Download Instagram videos, reels, and photos with direct CDN and turbosave mirrors via VideoDropper.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static videodropper({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/videodropper',
            query: {
                'url': url,
            },
        });
    }

    /**
     * VideoDropper Instagram Media Downloader
     * Download Instagram videos, reels, and photos with direct CDN and turbosave mirrors via VideoDropper.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postVideodropper({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/videodropper',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Download x (twitter)
     * This endpoint provides comprehensive media extraction capabilities for X (formerly Twitter). By accepting a valid post URL, it utilizes a custom scraper to parse the tweet and retrieve direct download links for associated media, including images, videos, and GIFs, often in multiple resolutions. The neatly formatted JSON response ensures developers can easily integrate Twitter media archiving or reposting functionalities into their applications, utility bots, or news aggregators with high reliability and zero rate-limiting from official APIs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static x({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/x',
            query: {
                'url': url,
            },
        });
    }

    /**
     * X (Twitter) Media Downloader
     * Alias endpoint for /twitter-downloader to fetch media assets, video streams, and photos from X.com tweets.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static xDownloader({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/x/downloader',
            query: {
                'url': url,
            },
        });
    }

    /**
     * X (Twitter) Media Downloader
     * Alias endpoint for /twitter-downloader to fetch media assets, video streams, and photos from X.com tweets.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postXDownloader({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/x/downloader',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Y2Meta - Video Info
     * Get metadata for a YouTube video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static y2MetaInfo({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/y2meta/info',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Y2Meta - Video Info
     * Get metadata for a YouTube video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postY2MetaInfo({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/y2meta/info',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Y2Meta - Download MP3
     * Get MP3 direct download link for a YouTube video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static y2MetaMp3({
url,
quality = '128',
}: {
url: string,
quality?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/y2meta/mp3',
            query: {
                'url': url,
                'quality': quality,
            },
        });
    }

    /**
     * Y2Meta - Download MP3
     * Get MP3 direct download link for a YouTube video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postY2MetaMp3({
url,
quality = '128',
}: {
url: string,
quality?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/y2meta/mp3',
            query: {
                'url': url,
                'quality': quality,
            },
        });
    }

    /**
     * Y2Meta - Download MP4
     * Get MP4 direct download link for a YouTube video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static y2MetaMp4({
url,
quality = '720',
}: {
url: string,
quality?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/y2meta/mp4',
            query: {
                'url': url,
                'quality': quality,
            },
        });
    }

    /**
     * Y2Meta - Download MP4
     * Get MP4 direct download link for a YouTube video.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postY2MetaMp4({
url,
quality = '720',
}: {
url: string,
quality?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/y2meta/mp4',
            query: {
                'url': url,
                'quality': quality,
            },
        });
    }

    /**
     * VIP Local YouTube Downloader (Direct URL & Zero-Disk Stream/Pipe)
     * VIP-only YouTube video/audio downloader supporting direct URL resolution (delivery=url) and zero-disk copy-remux streaming (delivery=stream) for separated DASH audio/video tracks on naze.dev.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static youtube({
url,
quality = '720',
format = 'mp4',
delivery = 'auto',
faststart = '0',
download = '0',
}: {
url: string,
quality?: '144' | '240' | '360' | '480' | '720' | '1080' | '1440' | '2160' | 'audio',
format?: 'mp4' | 'webm' | 'm4a' | 'opus' | 'mp3',
delivery?: 'auto' | 'url' | 'stream',
faststart?: '0' | '1',
download?: '0' | '1',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/youtube',
            query: {
                'url': url,
                'quality': quality,
                'format': format,
                'delivery': delivery,
                'faststart': faststart,
                'download': download,
            },
        });
    }

    /**
     * VIP Local YouTube Downloader (Direct URL & Zero-Disk Stream/Pipe)
     * VIP-only YouTube video/audio downloader supporting direct URL resolution (delivery=url) and zero-disk copy-remux streaming (delivery=stream) for separated DASH audio/video tracks on naze.dev.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postYoutube({
url,
quality = '720',
format = 'mp4',
delivery = 'auto',
faststart = '0',
download = '0',
}: {
url: string,
quality?: '144' | '240' | '360' | '480' | '720' | '1080' | '1440' | '2160' | 'audio',
format?: 'mp4' | 'webm' | 'm4a' | 'opus' | 'mp3',
delivery?: 'auto' | 'url' | 'stream',
faststart?: '0' | '1',
download?: '0' | '1',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/youtube',
            query: {
                'url': url,
                'quality': quality,
                'format': format,
                'delivery': delivery,
                'faststart': faststart,
                'download': download,
            },
        });
    }

    /**
     * VIP Local YouTube Info & Formats Resolver
     * VIP-only first-party YouTube metadata and format discovery (progressive + separated adaptive DASH video/audio streams) with PO token, cookie pool rotation, and external fallback on naze.dev.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static youtubeInfo({
url,
}: {
/** YouTube watch/shorts/live/youtu.be URL or 11-character video ID **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/youtube/info',
            query: {
                'url': url,
            },
        });
    }

    /**
     * VIP Local YouTube Info & Formats Resolver
     * VIP-only first-party YouTube metadata and format discovery (progressive + separated adaptive DASH video/audio streams) with PO token, cookie pool rotation, and external fallback on naze.dev.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postYoutubeInfo({
url,
}: {
/** YouTube watch/shorts/live/youtu.be URL or 11-character video ID **/
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/youtube/info',
            query: {
                'url': url,
            },
        });
    }

    /**
     * YouTube Playlist Scraper
     * Fetch YouTube playlist details and list of videos with metadata including title, author, duration, thumbnail, and video URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static youtubePlaylist({
list,
}: {
list: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/youtube/playlist',
            query: {
                'list': list,
            },
        });
    }

    /**
     * YouTube Playlist Scraper
     * Fetch YouTube playlist details and list of videos with metadata including title, author, duration, thumbnail, and video URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postYoutubePlaylist({
list,
}: {
list: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/youtube/playlist',
            query: {
                'list': list,
            },
        });
    }

    /**
     * VIP Local YouTube Zero-Disk Media Stream
     * Dedicated VIP streaming endpoint that pipes progressive/audio tracks directly or remuxes separated DASH video+audio tracks via ffmpeg (-c:v copy -c:a copy) with zero disk overhead.
     * @returns any Binary media stream
     * @throws ApiError
     */
    public static youtubeStream({
token,
url,
quality = '720',
format = 'mp4',
faststart = '0',
download = '0',
}: {
/** HMAC-SHA256 user-bound stream token issued by /download/youtube **/
token?: string,
url?: string,
quality?: '144' | '240' | '360' | '480' | '720' | '1080' | '1440' | '2160' | 'audio',
format?: 'mp4' | 'webm' | 'm4a' | 'opus' | 'mp3',
faststart?: '0' | '1',
download?: '0' | '1',
}): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/youtube/stream',
            query: {
                'token': token,
                'url': url,
                'quality': quality,
                'format': format,
                'faststart': faststart,
                'download': download,
            },
        });
    }

    /**
     * YouTube to MP3 Converter
     * Mendownload audio dari YouTube menggunakan ht.flvto.online
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ytmp3Flvto({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/ytmp3-flvto',
            query: {
                'url': url,
            },
        });
    }

    /**
     * YouTube to MP3 Converter
     * Mendownload audio dari YouTube menggunakan ht.flvto.online
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postYtmp3Flvto({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/download/ytmp3-flvto',
            query: {
                'url': url,
            },
        });
    }

    /**
     * YouTube to MP4 Downloader
     * Download YouTube videos as MP4 from ytb.rip
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ytmp4({
url,
quality,
}: {
url: string,
quality?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/download/ytmp4',
            query: {
                'url': url,
                'quality': quality,
            },
        });
    }

}