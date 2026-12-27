/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export {
    ApiError,
    NazeApiError,
    NazeError,
    NazeConnectionError,
    NazeTimeoutError,
} from './core/ApiError';
export type { NazeErrorDetail } from './core/ApiError';
export { CancelablePromise, CancelError } from './core/CancelablePromise';
export { OpenAPI } from './core/OpenAPI';
export type { OpenAPIConfig } from './core/OpenAPI';
export type { ApiRequestOptions } from './core/ApiRequestOptions';
export type { ApiResult } from './core/ApiResult';

export {
    createMediaFile,
    fromFile,
    detectMediaType,
    isNazeMedia,
    isNazeMediaFile,
    isBinaryInput,
    bytesToBase64,
    base64ToBytes,
} from './core/media';
export type {
    DetectedMediaType,
    NazeMedia,
    NazeMediaFile,
    NazeMediaInput,
    NazeMediaMetadata,
} from './core/media';

export type { ErrorResponse } from './models/ErrorResponse';
export type { FeatureUnavailableResponse } from './models/FeatureUnavailableResponse';
export type { SuccessResponse } from './models/SuccessResponse';

export { AiService } from './services/AiService';
export { AnimalsService } from './services/AnimalsService';
export { AnimeService } from './services/AnimeService';
export { AuthenticationService } from './services/AuthenticationService';
export { BypassService } from './services/BypassService';
export { CreateService } from './services/CreateService';
export { DeveloperService } from './services/DeveloperService';
export { DownloadService } from './services/DownloadService';
export { EducationService } from './services/EducationService';
export { EntertainmentService } from './services/EntertainmentService';
export { Ephoto360Service } from './services/Ephoto360Service';
export { FinanceService } from './services/FinanceService';
export { GamesService } from './services/GamesService';
export { GeographyService } from './services/GeographyService';
export { HealthService } from './services/HealthService';
export { MediaService } from './services/MediaService';
export { MusicService } from './services/MusicService';
export { NewsService } from './services/NewsService';
export { OtherService } from './services/OtherService';
export { PhotofuniaService } from './services/PhotofuniaService';
export { PrimbonService } from './services/PrimbonService';
export { RandomService } from './services/RandomService';
export { ReligionService } from './services/ReligionService';
export { SearchService } from './services/SearchService';
export { SocialService } from './services/SocialService';
export { SportsService } from './services/SportsService';
export { TextService } from './services/TextService';
export { TextproService } from './services/TextproService';
export { ToolsService } from './services/ToolsService';
export { UploadService } from './services/UploadService';
export { WeatherService } from './services/WeatherService';

export { Naze, default } from './Naze';
export type { NazeConfig, UploadServiceName } from './Naze';
export {
    DEFAULT_BASE_URL,
    DEFAULT_FALLBACK_BASE_URL,
    DEFAULT_FALLBACK_COOLDOWN_MS,
    DEFAULT_TIMEOUT_MS,
    resetFailoverState,
} from './core/failover';
