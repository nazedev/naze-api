import { OpenAPI } from './core/OpenAPI';
import type { OpenAPIConfig } from './core/OpenAPI';
import {
    DEFAULT_BASE_URL,
    DEFAULT_FALLBACK_COOLDOWN_MS,
    DEFAULT_TIMEOUT_MS,
    normalizeBaseUrl,
    resolveFallbackBaseUrl,
} from './core/failover';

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
     * Per-attempt HTTP request timeout in milliseconds. Default: `30000` (30s).
     */
    timeout?: number;
    headers?: Record<string, string>;
}

export class Naze {
    public readonly apiKey?: string;
    public readonly baseUrl: string;
    public readonly fallbackBaseUrl?: string;
    public readonly fallbackCooldownMs: number;
    public readonly timeout: number;

    public readonly auth = AuthenticationService;
    public readonly authentication = AuthenticationService;
    public readonly ai = AiService;
    public readonly animals = AnimalsService;
    public readonly anime = AnimeService;
    public readonly bypass = BypassService;
    public readonly create = CreateService;
    public readonly developer = DeveloperService;
    public readonly download = DownloadService;
    public readonly downloader = DownloadService;
    public readonly education = EducationService;
    public readonly entertainment = EntertainmentService;
    public readonly ephoto360 = Ephoto360Service;
    public readonly finance = FinanceService;
    public readonly games = GamesService;
    public readonly geography = GeographyService;
    public readonly health = HealthService;
    public readonly media = MediaService;
    public readonly music = MusicService;
    public readonly news = NewsService;
    public readonly other = OtherService;
    public readonly photofunia = PhotofuniaService;
    public readonly primbon = PrimbonService;
    public readonly random = RandomService;
    public readonly religion = ReligionService;
    public readonly search = SearchService;
    public readonly social = SocialService;
    public readonly sports = SportsService;
    public readonly text = TextService;
    public readonly textpro = TextproService;
    public readonly tools = ToolsService;
    public readonly upload = UploadService;
    public readonly uploader = UploadService;
    public readonly weather = WeatherService;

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

        OpenAPI.BASE = this.baseUrl;
        OpenAPI.FALLBACK_BASE = this.fallbackBaseUrl;
        OpenAPI.FALLBACK_COOLDOWN_MS = this.fallbackCooldownMs;
        OpenAPI.TIMEOUT = this.timeout;

        if (this.apiKey) {
            OpenAPI.TOKEN = this.apiKey;
            OpenAPI.HEADERS = {
                ...((OpenAPI.HEADERS as Record<string, string>) || {}),
                'x-api-key': this.apiKey,
                'apikey': this.apiKey,
                ...(config.headers || {}),
            };
        } else if (config.headers) {
            OpenAPI.HEADERS = {
                ...((OpenAPI.HEADERS as Record<string, string>) || {}),
                ...config.headers,
            };
        }
    }

    public getConfig(): OpenAPIConfig {
        return OpenAPI;
    }
}

export default Naze;
