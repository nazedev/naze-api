import { OpenAPI } from './core/OpenAPI';
import type { OpenAPIConfig } from './core/OpenAPI';
import type { ApiRequestOptions } from './core/ApiRequestOptions';
import type { CancelablePromise } from './core/CancelablePromise';
import { request as __request, runWithInstanceConfig } from './core/request';
import {
    DEFAULT_BASE_URL,
    DEFAULT_FALLBACK_COOLDOWN_MS,
    DEFAULT_TIMEOUT_MS,
    normalizeBaseUrl,
    resolveFallbackBaseUrl,
} from './core/failover';
import {
    createMediaFile,
    fromFile,
    isBinaryInput,
    parseDataUri,
    type NazeMediaFile,
    type NazeMediaInput,
} from './core/media';

import { AuthenticationService } from './services/AuthenticationService';
import { AiService } from './services/AiService';
import { AnimalsService } from './services/AnimalsService';
import { AnimeService } from './services/AnimeService';
import { BypassService } from './services/BypassService';
import { CreateService } from './services/CreateService';
import { DeveloperService } from './services/DeveloperService';
import { DownloadService } from './services/DownloadService';
import { EducationService } from './services/EducationService';
import { EntertainmentService } from './services/EntertainmentService';
import { Ephoto360Service } from './services/Ephoto360Service';
import { FinanceService } from './services/FinanceService';
import { GamesService } from './services/GamesService';
import { GeographyService } from './services/GeographyService';
import { HealthService } from './services/HealthService';
import { MediaService } from './services/MediaService';
import { MusicService } from './services/MusicService';
import { NewsService } from './services/NewsService';
import { OtherService } from './services/OtherService';
import { PhotofuniaService } from './services/PhotofuniaService';
import { PrimbonService } from './services/PrimbonService';
import { RandomService } from './services/RandomService';
import { ReligionService } from './services/ReligionService';
import { SearchService } from './services/SearchService';
import { SocialService } from './services/SocialService';
import { SportsService } from './services/SportsService';
import { TextService } from './services/TextService';
import { TextproService } from './services/TextproService';
import { ToolsService } from './services/ToolsService';
import { UploadService } from './services/UploadService';
import { WeatherService } from './services/WeatherService';

export interface NazeConfig {
    apiKey?: string;
    baseUrl?: string;
    /**
     * Secondary base URL used automatically when the primary origin (`naze.dev`) is unreachable
     * (network/timeout error, Cloudflare Tunnel 530, or non-JSON 502/503/504 gateway error).
     * Defaults to `https://nazedev-api.hf.space` when using the default `naze.dev` baseUrl.
     * Pass `null` or `""` to disable automatic failover.
     */
    fallbackBaseUrl?: string | null;
    /**
     * How long (in ms) subsequent requests route directly to the fallback origin after a primary
     * outage before probing the primary domain again for automatic recovery. Default: `60000` (60s).
     */
    fallbackCooldownMs?: number;
    /**
     * Per-attempt HTTP request timeout in milliseconds. Default: `60000` (60s).
     */
    timeout?: number;
    headers?: Record<string, string>;
}

export type UploadServiceName =
    | 'uguuse'
    | 'quax'
    | 'tmpfiles'
    | 'imgbb'
    | 'github'
    | 'aceimg'
    | 'shz'
    | 'kappa'
    | 'pone'
    | 'leopard'
    | 'uploadee'
    | 'top4top';

function bindService<T extends object>(service: T, instanceConfig: OpenAPIConfig): T {
    return new Proxy(service, {
        get(target, prop, receiver) {
            const value = Reflect.get(target, prop, receiver);
            if (typeof value === 'function') {
                return (...args: any[]) =>
                    runWithInstanceConfig(instanceConfig, () => value.apply(target, args));
            }
            return value;
        },
    });
}

export class Naze {
    public readonly apiKey?: string;
    public readonly baseUrl: string;
    public readonly fallbackBaseUrl?: string;
    public readonly fallbackCooldownMs: number;
    public readonly timeout: number;

    private readonly _config: OpenAPIConfig;

    public readonly auth: typeof AuthenticationService;
    public readonly authentication: typeof AuthenticationService;
    public readonly ai: typeof AiService;
    public readonly animals: typeof AnimalsService;
    public readonly anime: typeof AnimeService;
    public readonly bypass: typeof BypassService;
    public readonly create: typeof CreateService;
    public readonly developer: typeof DeveloperService;
    public readonly download: typeof DownloadService;
    public readonly downloader: typeof DownloadService;
    public readonly education: typeof EducationService;
    public readonly entertainment: typeof EntertainmentService;
    public readonly ephoto360: typeof Ephoto360Service;
    public readonly finance: typeof FinanceService;
    public readonly games: typeof GamesService;
    public readonly geography: typeof GeographyService;
    public readonly health: typeof HealthService;
    public readonly media: typeof MediaService;
    public readonly music: typeof MusicService;
    public readonly news: typeof NewsService;
    public readonly other: typeof OtherService;
    public readonly photofunia: typeof PhotofuniaService;
    public readonly primbon: typeof PrimbonService;
    public readonly random: typeof RandomService;
    public readonly religion: typeof ReligionService;
    public readonly search: typeof SearchService;
    public readonly social: typeof SocialService;
    public readonly sports: typeof SportsService;
    public readonly text: typeof TextService;
    public readonly textpro: typeof TextproService;
    public readonly tools: typeof ToolsService;
    public readonly upload: typeof UploadService;
    public readonly uploader: typeof UploadService;
    public readonly weather: typeof WeatherService;

    /**
     * Wrap raw binary data (Buffer, Uint8Array, ArrayBuffer, Blob, or base64/data URI)
     * with an explicit filename and MIME type for multipart uploads or JSON media payloads.
     */
    public static file(
        input: NazeMediaInput,
        filename?: string,
        contentType?: string,
    ): NazeMediaFile {
        return createMediaFile(input, filename, contentType);
    }

    /**
     * Read a local file from disk (Node.js only) into a NazeMediaFile ready for upload/media endpoints.
     */
    public static fromFile(
        filePath: string,
        filename?: string,
        contentType?: string,
    ): Promise<NazeMediaFile> {
        return fromFile(filePath, filename, contentType);
    }

    constructor(config: NazeConfig = {}) {
        const envKey =
            typeof globalThis !== 'undefined'
                ? ((globalThis as any).process?.env?.NAZE_API_KEY as string | undefined)
                : undefined;
        this.apiKey = config.apiKey || envKey;
        this.baseUrl = normalizeBaseUrl(config.baseUrl || DEFAULT_BASE_URL);
        this.fallbackBaseUrl = resolveFallbackBaseUrl(this.baseUrl, config.fallbackBaseUrl);
        this.fallbackCooldownMs = config.fallbackCooldownMs ?? DEFAULT_FALLBACK_COOLDOWN_MS;
        this.timeout = config.timeout ?? DEFAULT_TIMEOUT_MS;

        const instanceHeaders: Record<string, string> = {
            ...(config.headers || {}),
        };
        if (this.apiKey) {
            instanceHeaders['x-api-key'] = this.apiKey;
            instanceHeaders['apikey'] = this.apiKey;
        }

        this._config = {
            BASE: this.baseUrl,
            FALLBACK_BASE: this.fallbackBaseUrl,
            FALLBACK_COOLDOWN_MS: this.fallbackCooldownMs,
            TIMEOUT: this.timeout,
            VERSION: OpenAPI.VERSION,
            WITH_CREDENTIALS: OpenAPI.WITH_CREDENTIALS,
            CREDENTIALS: OpenAPI.CREDENTIALS,
            TOKEN: this.apiKey,
            HEADERS: Object.keys(instanceHeaders).length > 0 ? instanceHeaders : undefined,
        };

        // Keep legacy global OpenAPI synchronized cleanly (fresh headers, no cross-instance leak)
        OpenAPI.BASE = this._config.BASE;
        OpenAPI.FALLBACK_BASE = this._config.FALLBACK_BASE;
        OpenAPI.FALLBACK_COOLDOWN_MS = this._config.FALLBACK_COOLDOWN_MS;
        OpenAPI.TIMEOUT = this._config.TIMEOUT;
        OpenAPI.TOKEN = this._config.TOKEN;
        OpenAPI.HEADERS = this._config.HEADERS ? { ...instanceHeaders } : undefined;

        // Bind every category service to this instance's isolated config
        const boundAuth = bindService(AuthenticationService, this._config);
        this.auth = boundAuth;
        this.authentication = boundAuth;
        this.ai = bindService(AiService, this._config);
        this.animals = bindService(AnimalsService, this._config);
        this.anime = bindService(AnimeService, this._config);
        this.bypass = bindService(BypassService, this._config);
        this.create = bindService(CreateService, this._config);
        this.developer = bindService(DeveloperService, this._config);
        const boundDownload = bindService(DownloadService, this._config);
        this.download = boundDownload;
        this.downloader = boundDownload;
        this.education = bindService(EducationService, this._config);
        this.entertainment = bindService(EntertainmentService, this._config);
        this.ephoto360 = bindService(Ephoto360Service, this._config);
        this.finance = bindService(FinanceService, this._config);
        this.games = bindService(GamesService, this._config);
        this.geography = bindService(GeographyService, this._config);
        this.health = bindService(HealthService, this._config);
        this.media = bindService(MediaService, this._config);
        this.music = bindService(MusicService, this._config);
        this.news = bindService(NewsService, this._config);
        this.other = bindService(OtherService, this._config);
        this.photofunia = bindService(PhotofuniaService, this._config);
        this.primbon = bindService(PrimbonService, this._config);
        this.random = bindService(RandomService, this._config);
        this.religion = bindService(ReligionService, this._config);
        this.search = bindService(SearchService, this._config);
        this.social = bindService(SocialService, this._config);
        this.sports = bindService(SportsService, this._config);
        this.text = bindService(TextService, this._config);
        this.textpro = bindService(TextproService, this._config);
        this.tools = bindService(ToolsService, this._config);
        const boundUpload = bindService(UploadService, this._config);
        this.upload = boundUpload;
        this.uploader = boundUpload;
        this.weather = bindService(WeatherService, this._config);
    }

    /**
     * Execute a raw HTTP request using this client instance's configuration and automatic failover.
     */
    public request<T = any>(options: ApiRequestOptions): CancelablePromise<T> {
        return __request<T>(this._config, options);
    }

    /**
     * Convenience GET request using this client instance's configuration.
     */
    public get<T = any>(
        path: string,
        query?: Record<string, any>,
        headers?: Record<string, string>,
    ): CancelablePromise<T> {
        return __request<T>(this._config, {
            method: 'GET',
            url: path,
            query,
            headers,
        });
    }

    /**
     * Convenience POST request (supports JSON body, multipart formData, and binary media inputs).
     */
    public post<T = any>(
        path: string,
        options?: {
            body?: any;
            formData?: Record<string, any>;
            query?: Record<string, any>;
            headers?: Record<string, string>;
            mediaType?: string;
        },
    ): CancelablePromise<T> {
        return __request<T>(this._config, {
            method: 'POST',
            url: path,
            body: options?.body,
            formData: options?.formData,
            query: options?.query,
            headers: options?.headers,
            mediaType: options?.mediaType,
        });
    }

    /**
     * Upload media to any Naze upload service (`uguuse`, `top4top`, `quax`, `tmpfiles`, `imgbb`, `github`, etc.).
     * Accepts a remote HTTP(S) URL, Buffer, Uint8Array, ArrayBuffer, Blob, File, Naze.file(), or base64 data URI.
     */
    public uploadMedia<T = any>(
        service: UploadServiceName | (string & {}),
        input: NazeMediaInput,
        options?: { filename?: string; contentType?: string },
    ): CancelablePromise<T> {
        const cleanService = String(service || '').trim().toLowerCase();
        if (typeof input === 'string' && /^https?:\/\//i.test(input.trim())) {
            return __request<T>(this._config, {
                method: 'POST',
                url: '/upload/{service}',
                path: { service: cleanService },
                body: { url: input.trim() },
                mediaType: 'application/json',
            });
        }
        const mediaValue =
            isBinaryInput(input) || (typeof input === 'string' && parseDataUri(input))
                ? options?.filename || options?.contentType
                    ? createMediaFile(input, options.filename, options.contentType)
                    : input
                : createMediaFile(input, options?.filename, options?.contentType);
        return __request<T>(this._config, {
            method: 'POST',
            url: '/upload/{service}',
            path: { service: cleanService },
            formData: { file: mediaValue },
            mediaType: 'multipart/form-data',
        });
    }

    public getConfig(): OpenAPIConfig {
        return { ...this._config };
    }
}

export default Naze;
