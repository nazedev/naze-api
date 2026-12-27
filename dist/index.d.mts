type ApiResult = {
    readonly url: string;
    readonly ok: boolean;
    readonly status: number;
    readonly statusText: string;
    readonly body: any;
    readonly headers?: Record<string, string>;
};

interface NazeErrorDetail {
    field?: string;
    issue?: string;
    message?: string;
}
declare class NazeError extends Error {
    constructor(message: string);
}
declare class NazeConnectionError extends NazeError {
    readonly url: string;
    readonly isTimeout: boolean;
    constructor(message: string, url: string, cause?: unknown, isTimeout?: boolean);
}
declare class NazeTimeoutError extends NazeConnectionError {
    readonly timeoutMs: number;
    constructor(message: string, url: string, timeoutMs: number, cause?: unknown);
}
declare class ApiError extends NazeError {
    readonly url: string;
    readonly status: number;
    readonly upstreamStatus?: number;
    readonly statusText: string;
    readonly body: any;
    readonly headers: Record<string, string>;
    readonly code: string;
    readonly target: string | null;
    readonly details: NazeErrorDetail[];
    readonly requestId?: string;
    readonly retryAfter?: number;
    readonly isAuthError: boolean;
    readonly isRateLimit: boolean;
    readonly isValidationError: boolean;
    readonly isNotFound: boolean;
    readonly isUpstreamError: boolean;
    readonly isTimeout: boolean;
    constructor(response: ApiResult, fallbackMessage?: string);
    toJSON(): {
        name: string;
        message: string;
        status: number;
        upstreamStatus: number | undefined;
        code: string;
        target: string | null;
        details: NazeErrorDetail[];
        requestId: string | undefined;
        retryAfter: number | undefined;
        url: string;
    };
}

declare class CancelError extends Error {
    constructor(message: string);
    get isCancelled(): boolean;
}
interface OnCancel {
    readonly isResolved: boolean;
    readonly isRejected: boolean;
    readonly isCancelled: boolean;
    (cancelHandler: () => void): void;
}
declare class CancelablePromise<T> implements Promise<T> {
    #private;
    readonly [Symbol.toStringTag]: string;
    constructor(executor: (resolve: (value: T | PromiseLike<T>) => void, reject: (reason?: any) => void, onCancel: OnCancel) => void);
    then<TResult1 = T, TResult2 = never>(onFulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null, onRejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null): Promise<TResult1 | TResult2>;
    catch<TResult = never>(onRejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null): Promise<T | TResult>;
    finally(onFinally?: (() => void) | null): Promise<T>;
    cancel(): void;
    get isCancelled(): boolean;
}

type ApiRequestOptions = {
    readonly method: 'GET' | 'PUT' | 'POST' | 'DELETE' | 'OPTIONS' | 'HEAD' | 'PATCH';
    readonly url: string;
    readonly path?: Record<string, any>;
    readonly cookies?: Record<string, any>;
    readonly headers?: Record<string, any>;
    readonly query?: Record<string, any>;
    readonly formData?: Record<string, any>;
    readonly body?: any;
    readonly mediaType?: string;
    readonly responseHeader?: string;
    readonly errors?: Record<number, string>;
};

type Resolver<T> = (options: ApiRequestOptions) => Promise<T>;
type Headers = Record<string, string>;
type OpenAPIConfig = {
    BASE: string;
    FALLBACK_BASE?: string;
    FALLBACK_COOLDOWN_MS?: number;
    TIMEOUT?: number;
    VERSION: string;
    WITH_CREDENTIALS: boolean;
    CREDENTIALS: 'include' | 'omit' | 'same-origin';
    TOKEN?: string | Resolver<string>;
    USERNAME?: string | Resolver<string>;
    PASSWORD?: string | Resolver<string>;
    HEADERS?: Headers | Resolver<Headers>;
    ENCODE_PATH?: (path: string) => string;
};
declare const OpenAPI: OpenAPIConfig;

interface DetectedMediaType {
    mimeType: string;
    extension: string;
}
interface NazeMediaFile {
    readonly __nazeMediaFile: true;
    readonly data: Uint8Array | Blob;
    readonly filename: string;
    readonly contentType: string;
}
type NazeMediaInput = NazeMediaFile | Blob | Uint8Array | ArrayBuffer | ArrayBufferView | string;
interface NazeMediaMetadata {
    contentType: string;
    mimeType: string;
    filename: string;
    extension: string;
    size: number;
    status: number;
    url: string;
    headers: Record<string, string>;
}
type NazeMedia = Uint8Array & NazeMediaMetadata & {
    readonly isMedia: true;
    toBuffer(): Uint8Array;
    toUint8Array(): Uint8Array;
    toBase64(): string;
    toDataUri(): string;
    toBlob(): Blob;
    save(filePath: string): Promise<string>;
};
declare function detectMediaType(bytes: Uint8Array, fallbackName?: string): DetectedMediaType;
declare function bytesToBase64(bytes: Uint8Array): string;
declare function base64ToBytes(b64: string): Uint8Array;
declare function isNazeMediaFile(value: any): value is NazeMediaFile;
declare function isNazeMedia(value: any): value is NazeMedia;
declare function isBinaryInput(value: any): boolean;
declare function createMediaFile(input: NazeMediaInput, filename?: string, contentType?: string): NazeMediaFile;
declare function fromFile(filePath: string, filename?: string, contentType?: string): Promise<NazeMediaFile>;

type ErrorResponse = {
    success?: boolean;
    code?: number;
    message?: string;
    error?: {
        code?: string;
        target?: string | null;
        details?: Array<{
            field?: string;
            issue?: string;
            message?: string;
        }>;
    };
    meta?: {
        timestamp?: string;
        requestId?: string;
        path?: string;
    };
};

type FeatureUnavailableResponse = {
    success?: boolean;
    error?: string;
    status?: 'maintenance' | 'paused' | 'sleep';
    message?: string;
};

type SuccessResponse = {
    success?: boolean;
    code?: number;
    result?: any;
    data?: any;
    meta?: {
        timestamp?: string;
        requestId?: string;
        path?: string;
        executionTime?: string;
    };
};

declare class AiService {
    static aiartImage({ prompt, modelId, ratio, }: {
        prompt: string;
        modelId?: string;
        ratio?: string;
    }): CancelablePromise<SuccessResponse>;
    static postAiartImage({ prompt, modelId, ratio, requestBody, }: {
        prompt: string;
        modelId?: string;
        ratio?: string;
        requestBody?: {
            prompt?: string;
            modelId?: 'dream_shape_lighting' | 'juggernaut_lighting' | 'redcraft_illustrious' | 'ilustreal_illustrious' | 'babes_illustrious' | 'raemu_lighting' | 'wai_Illustrious' | 'illustrij_Illustrious' | 'prefect_illustrious' | 'goddess_illustrious' | 'perfectdeliberate_illustrious' | 'guofeng_sdxl' | 'disney_cartoon_sdxl' | 'samaritan_sdxl' | 'prefectious_illustrious' | 'realvis_lighting' | 'flux2_klein_fast' | 'flux2_klein' | 'redzimage_zimg';
            ratio?: '1:1' | '9:16' | '16:9' | '3:4' | '4:3' | '2:3' | '3:2';
        };
    }): CancelablePromise<SuccessResponse>;
    static aiartVideo({ prompt, workType, videoDuration, }: {
        prompt: string;
        workType?: 'text2video_wan' | 'image2video_wan' | 'text2video_hunyuan' | 'image2video_hunyuan' | 'text2video_ltx2' | 'image2video_ltx2';
        videoDuration?: number;
    }): CancelablePromise<SuccessResponse>;
    static postAiartVideo({ prompt, workType, videoDuration, requestBody, }: {
        prompt: string;
        workType?: 'text2video_wan' | 'image2video_wan' | 'text2video_hunyuan' | 'image2video_hunyuan' | 'text2video_ltx2' | 'image2video_ltx2';
        videoDuration?: number;
        requestBody?: {
            prompt?: string;
            workType?: 'text2video_wan' | 'image2video_wan' | 'text2video_hunyuan' | 'image2video_hunyuan' | 'text2video_ltx2' | 'image2video_ltx2';
            videoDuration?: 5 | 10 | 20;
        };
    }): CancelablePromise<SuccessResponse>;
    static aigacor({ action, prompt, image, style, email, width, height, seed, }: {
        action?: string;
        prompt?: string;
        image?: string;
        style?: string;
        email?: string;
        width?: number;
        height?: number;
        seed?: number;
    }): CancelablePromise<SuccessResponse>;
    static postAigacor({ action, prompt, image, style, email, width, height, seed, }: {
        action?: string;
        prompt?: string;
        image?: string;
        style?: string;
        email?: string;
        width?: number;
        height?: number;
        seed?: number;
    }): CancelablePromise<SuccessResponse>;
    static ailyrics({ prompt, }: {
        prompt: string;
    }): CancelablePromise<SuccessResponse>;
    static postAilyrics({ prompt, }: {
        prompt: string;
    }): CancelablePromise<SuccessResponse>;
    static aimorph({ image, style, strength, gender, ratio, raw, }: {
        image?: string;
        style?: string;
        strength?: number;
        gender?: 'female' | 'male';
        ratio?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAimorph({ image, style, strength, gender, ratio, raw, formData, }: {
        image?: string;
        style?: string;
        strength?: number;
        gender?: 'female' | 'male';
        ratio?: string;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            style?: string;
            strength?: number;
            gender?: 'female' | 'male';
            ratio?: string;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static aimorphChatEdit({ prompt, image, styleName, model, raw, }: {
        prompt: string;
        image?: string;
        styleName?: string;
        model?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAimorphChatEdit({ prompt, image, styleName, model, raw, formData, }: {
        prompt: string;
        image?: string;
        styleName?: string;
        model?: string;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            prompt?: string;
            style_name?: string;
            model?: string;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static aimorphChatPresets(): CancelablePromise<SuccessResponse>;
    static aimorphEnhance({ image, raw, }: {
        image?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAimorphEnhance({ image, raw, formData, }: {
        image?: string;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static aimorphInpaint({ image, mask, raw, }: {
        image?: string;
        mask?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAimorphInpaint({ image, mask, raw, formData, }: {
        image?: string;
        mask?: string;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            mask?: NazeMediaInput;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static aimorphRemove({ image, raw, }: {
        image?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAimorphRemove({ image, raw, formData, }: {
        image?: string;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static aimorphRetake({ image, expression, count, raw, }: {
        image?: string;
        expression?: 'Calm' | 'Smile' | 'Surprise' | 'Sad' | 'Funny';
        count?: number;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAimorphRetake({ image, expression, count, raw, formData, }: {
        image?: string;
        expression?: 'Calm' | 'Smile' | 'Surprise' | 'Sad' | 'Funny';
        count?: number;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            expression?: 'Calm' | 'Smile' | 'Surprise' | 'Sad' | 'Funny';
            count?: number;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static aimorphStyles(): CancelablePromise<SuccessResponse>;
    static aimorphVideo({ image, style, gender, wait, }: {
        image?: string;
        style?: string;
        gender?: 'female' | 'male';
        wait?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAimorphVideo({ image, style, gender, wait, formData, }: {
        image?: string;
        style?: string;
        gender?: 'female' | 'male';
        wait?: boolean;
        formData?: {
            image?: NazeMediaInput;
            style?: string;
            gender?: 'female' | 'male';
            wait?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static aimorphVideoCustom({ prompt, image, wait, }: {
        prompt: string;
        image?: string;
        wait?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAimorphVideoCustom({ prompt, image, wait, formData, }: {
        prompt: string;
        image?: string;
        wait?: boolean;
        formData?: {
            image?: NazeMediaInput;
            prompt?: string;
            wait?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static aimorphVideoStyles(): CancelablePromise<SuccessResponse>;
    static aimorphVideoStatus({ taskId, }: {
        taskId: string;
    }): CancelablePromise<SuccessResponse>;
    static postAimorphVideoStatus({ taskId, }: {
        taskId: string;
    }): CancelablePromise<SuccessResponse>;
    static aiseekChat({ prompt, model, }: {
        prompt: string;
        model?: string;
    }): CancelablePromise<SuccessResponse>;
    static postAiseekChat({ prompt, model, }: {
        prompt: string;
        model?: string;
    }): CancelablePromise<SuccessResponse>;
    static aiseekImage({ prompt, }: {
        prompt: string;
    }): CancelablePromise<SuccessResponse>;
    static postAiseekImage({ prompt, }: {
        prompt: string;
    }): CancelablePromise<SuccessResponse>;
    static artGen({ query, negPrompt, }: {
        query: string;
        negPrompt?: string;
    }): CancelablePromise<SuccessResponse>;
    static chat({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static postChat({ requestBody, }: {
        requestBody: {
            messages: Array<{
                role: string;
                content: string;
            }>;
        };
    }): CancelablePromise<SuccessResponse>;
    static chat2({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static postChat2({ requestBody, }: {
        requestBody: {
            messages: Array<{
                role: string;
                content: string;
            }>;
        };
    }): CancelablePromise<SuccessResponse>;
    static chat3({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static postChat3({ requestBody, }: {
        requestBody: {
            messages: Array<{
                role: string;
                content: string;
            }>;
        };
    }): CancelablePromise<SuccessResponse>;
    static chat4({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static postChat4({ requestBody, }: {
        requestBody: {
            prompt?: string;
            messages?: Array<{
                role: string;
                content: string;
            }>;
        };
    }): CancelablePromise<SuccessResponse>;
    static chat5({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static postChat5({ requestBody, }: {
        requestBody: {
            message?: string;
            chat?: string;
            query?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static chatai(): CancelablePromise<SuccessResponse>;
    static chataiChat({ query, model, }: {
        query: string;
        model?: string;
    }): CancelablePromise<SuccessResponse>;
    static postChataiChat({ requestBody, }: {
        requestBody: {
            messages: Array<{
                role: string;
                content: string;
            }>;
            model?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static chataiRefresh(): CancelablePromise<SuccessResponse>;
    static chatgpt({ message, }: {
        message: string;
    }): CancelablePromise<SuccessResponse>;
    static postChatgpt({ message, requestBody, }: {
        message: string;
        requestBody?: {
            message?: string;
            auth?: any;
            chatId?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static chatgpt35({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static chatgpt40Mini({ query, messages, }: {
        query: string;
        messages?: string;
    }): CancelablePromise<SuccessResponse>;
    static postChatgpt40Mini({ query, messages, }: {
        query: string;
        messages?: string;
    }): CancelablePromise<SuccessResponse>;
    static chatgpt41({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static chatgpt41Mini({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static chatgpt41Nano({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static chatgpt5({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static chatgpt5Mini({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static chatgptApp({ prompt, chatId, auth, }: {
        prompt: string;
        chatId?: string;
        auth?: string;
    }): CancelablePromise<SuccessResponse>;
    static postChatgptApp({ prompt, chatId, auth, }: {
        prompt: string;
        chatId?: string;
        auth?: string;
    }): CancelablePromise<SuccessResponse>;
    static chatgpt2({ prompt, messages, }: {
        prompt?: string;
        messages?: string;
    }): CancelablePromise<SuccessResponse>;
    static postChatgpt2({ requestBody, }: {
        requestBody: {
            prompt?: string;
            messages?: Array<any>;
        };
    }): CancelablePromise<SuccessResponse>;
    static claude({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static cloudflare({ system, prompt, model, }: {
        system: string;
        prompt: string;
        model?: string;
    }): CancelablePromise<SuccessResponse>;
    static copilot({ query, id, }: {
        query: string;
        id?: string;
    }): CancelablePromise<SuccessResponse>;
    static deepImage({ prompt, width, height, }: {
        prompt: string;
        width?: number;
        height?: number;
    }): CancelablePromise<SuccessResponse>;
    static postDeepImage({ prompt, width, height, }: {
        prompt: string;
        width?: number;
        height?: number;
    }): CancelablePromise<SuccessResponse>;
    static deepai({ prompt, type, model, preset, image, style, shape, }: {
        prompt?: string;
        type?: string;
        model?: string;
        preset?: string;
        image?: string;
        style?: string;
        shape?: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepai({ prompt, type, model, preset, image, style, shape, }: {
        prompt?: string;
        type?: string;
        model?: string;
        preset?: string;
        image?: string;
        style?: string;
        shape?: string;
    }): CancelablePromise<SuccessResponse>;
    static deepaiChat({ prompt, model, preset, image, webAccess, }: {
        prompt: string;
        model?: string;
        preset?: string;
        image?: string;
        webAccess?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postDeepaiChat({ prompt, model, preset, image, webAccess, }: {
        prompt: string;
        model?: string;
        preset?: string;
        image?: string;
        webAccess?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static deepaiColorize({ image, }: {
        image: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepaiColorize({ image, }: {
        image: string;
    }): CancelablePromise<SuccessResponse>;
    static deepaiImg2Img({ image, prompt, version, }: {
        image: string;
        prompt: string;
        version?: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepaiImg2Img({ image, prompt, version, }: {
        image: string;
        prompt: string;
        version?: string;
    }): CancelablePromise<SuccessResponse>;
    static deepaiRembg({ image, }: {
        image: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepaiRembg({ image, }: {
        image: string;
    }): CancelablePromise<SuccessResponse>;
    static deepaiText2Img({ prompt, style, shape, version, }: {
        prompt: string;
        style?: string;
        shape?: string;
        version?: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepaiText2Img({ prompt, style, shape, version, }: {
        prompt: string;
        style?: string;
        shape?: string;
        version?: string;
    }): CancelablePromise<SuccessResponse>;
    static deepaiUpscale({ image, }: {
        image: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepaiUpscale({ image, }: {
        image: string;
    }): CancelablePromise<SuccessResponse>;
    static deepseek({ prompt, model, system, }: {
        prompt: string;
        model?: string;
        system?: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepseek({ prompt, model, system, }: {
        prompt: string;
        model?: string;
        system?: string;
    }): CancelablePromise<SuccessResponse>;
    static deepseekAndroid({ token, prompt, thinking, search, fileUrl, sessionId, parentMessageId, }: {
        token: string;
        prompt: string;
        thinking?: boolean;
        search?: boolean;
        fileUrl?: string;
        sessionId?: string;
        parentMessageId?: number;
    }): CancelablePromise<SuccessResponse>;
    static postDeepseekAndroid({ token, prompt, thinking, search, fileUrl, sessionId, parentMessageId, }: {
        token: string;
        prompt: string;
        thinking?: boolean;
        search?: boolean;
        fileUrl?: string;
        sessionId?: string;
        parentMessageId?: number;
    }): CancelablePromise<SuccessResponse>;
    static deepseekChat({ prompt, model, }: {
        prompt: string;
        model?: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepseekChat({ prompt, model, }: {
        prompt: string;
        model?: string;
    }): CancelablePromise<SuccessResponse>;
    static deepseekR1({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static deepseekV3({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static detector({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postDetector({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static docsbotText({ prompt, context, tone, answerLength, formatPreference, }: {
        prompt: string;
        context?: string;
        tone?: 'Neutral Expert' | 'Academic Researcher' | 'Friendly Guide' | 'Persuasive Pitch' | 'Support Hero' | 'Technical Mentor';
        answerLength?: 'Quick Snapshot' | 'Balanced Breakdown' | 'Deep Dive';
        formatPreference?: 'Guided Paragraphs' | 'Bullet Answers' | 'Step-by-Step Playbook';
    }): CancelablePromise<SuccessResponse>;
    static postDocsbotText({ prompt, context, tone, answerLength, formatPreference, requestBody, }: {
        prompt: string;
        context?: string;
        tone?: 'Neutral Expert' | 'Academic Researcher' | 'Friendly Guide' | 'Persuasive Pitch' | 'Support Hero' | 'Technical Mentor';
        answerLength?: 'Quick Snapshot' | 'Balanced Breakdown' | 'Deep Dive';
        formatPreference?: 'Guided Paragraphs' | 'Bullet Answers' | 'Step-by-Step Playbook';
        requestBody?: {
            prompt?: string;
            context?: string;
            tone?: 'Neutral Expert' | 'Academic Researcher' | 'Friendly Guide' | 'Persuasive Pitch' | 'Support Hero' | 'Technical Mentor';
            answerLength?: 'Quick Snapshot' | 'Balanced Breakdown' | 'Deep Dive';
            formatPreference?: 'Guided Paragraphs' | 'Bullet Answers' | 'Step-by-Step Playbook';
        };
    }): CancelablePromise<SuccessResponse>;
    static docsbotYoutube({ url, type, }: {
        url: string;
        type?: 'summary' | 'transcript' | 'chapters';
    }): CancelablePromise<SuccessResponse>;
    static postDocsbotYoutube({ url, type, requestBody, }: {
        url: string;
        type?: 'summary' | 'transcript' | 'chapters';
        requestBody?: {
            url?: string;
            type?: 'summary' | 'transcript' | 'chapters';
        };
    }): CancelablePromise<SuccessResponse>;
    static fluxPro({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static fluxschnell(): CancelablePromise<SuccessResponse>;
    static gemini({ query, prompt, media, }: {
        query: string;
        prompt?: string;
        media?: string;
    }): CancelablePromise<SuccessResponse>;
    static geminiFlash({ query, id, }: {
        query: string;
        id?: string;
    }): CancelablePromise<SuccessResponse>;
    static geminiFlashLite({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static geminiPro({ query, id, }: {
        query: string;
        id?: string;
    }): CancelablePromise<SuccessResponse>;
    static geminiRealtime({ text, session, prompt, }: {
        text: string;
        session?: string;
        prompt?: string;
    }): CancelablePromise<SuccessResponse>;
    static postGeminiRealtime({ text, session, prompt, }: {
        text: string;
        session?: string;
        prompt?: string;
    }): CancelablePromise<SuccessResponse>;
    static gemmy({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static gemmy2({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static grok({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static imgedit({ imageUrl, prompt, }: {
        imageUrl: string;
        prompt: string;
    }): CancelablePromise<SuccessResponse>;
    static postImgedit({ imageUrl, prompt, requestBody, }: {
        imageUrl: string;
        prompt: string;
        requestBody?: {
            imageUrl?: string;
            prompt?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static islamic({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static llama({ query, messages, }: {
        query: string;
        messages?: string;
    }): CancelablePromise<SuccessResponse>;
    static postLlama({ query, messages, }: {
        query: string;
        messages?: string;
    }): CancelablePromise<SuccessResponse>;
    static llama33({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static message({ requestBody, }: {
        requestBody: {
            messages: Array<{
                role: string;
                content: string;
            }>;
        };
    }): CancelablePromise<SuccessResponse>;
    static metaAi({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static mimo({ prompt, model, }: {
        prompt: string;
        model?: string;
    }): CancelablePromise<SuccessResponse>;
    static postMimo({ prompt, model, }: {
        prompt: string;
        model?: string;
    }): CancelablePromise<SuccessResponse>;
    static mimoModels(): CancelablePromise<SuccessResponse>;
    static mimo2({ query, language, system, }: {
        query: string;
        language?: string;
        system?: string;
    }): CancelablePromise<SuccessResponse>;
    static postMimo2({ query, language, system, }: {
        query: string;
        language?: string;
        system?: string;
    }): CancelablePromise<SuccessResponse>;
    static muslimai({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static muslimaiV2({ query, lang, }: {
        query: string;
        lang?: 'id' | 'en';
    }): CancelablePromise<SuccessResponse>;
    static postMuslimaiV2({ query, lang, }: {
        query: string;
        lang?: 'id' | 'en';
    }): CancelablePromise<SuccessResponse>;
    static notegpt({ action, mode, sessionId, prompt, image, aspectRatio, resolution, cookie, }: {
        action?: string;
        mode?: string;
        sessionId?: string;
        prompt?: string;
        image?: string;
        aspectRatio?: string;
        resolution?: string;
        cookie?: string;
    }): CancelablePromise<SuccessResponse>;
    static postNotegpt({ action, mode, sessionId, prompt, image, aspectRatio, resolution, cookie, }: {
        action?: string;
        mode?: string;
        sessionId?: string;
        prompt?: string;
        image?: string;
        aspectRatio?: string;
        resolution?: string;
        cookie?: string;
    }): CancelablePromise<SuccessResponse>;
    static perplexity({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static pollinationsModels(): CancelablePromise<SuccessResponse>;
    static postPollinationsModels(): CancelablePromise<SuccessResponse>;
    static pollinationsText2Img({ prompt, shape, seed, }: {
        prompt: string;
        shape?: 'square' | 'portrait' | 'landscape' | 'hd' | 'wide';
        seed?: string;
    }): CancelablePromise<SuccessResponse>;
    static poseGen({ query, negPrompt, }: {
        query: string;
        negPrompt?: string;
    }): CancelablePromise<SuccessResponse>;
    static searchAi({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static sunora(): CancelablePromise<SuccessResponse>;
    static toanime({ image, style, lookId, raw, }: {
        image?: string;
        style?: 'anime' | 'detective-adventure-days' | 'chibi' | 'ghibli' | 'urban-crime-legends' | 'anime-josei' | 'dreamy-candy-seduction-anime' | 'halloween-anime' | 'rose-garden' | 'manga' | 'school-life' | 'crayon-painting' | 'maid-coffee' | 'christmas-anime' | 'sweet-temptation' | 'seaside-summer-dreams' | 'anime-shounen' | 'eternal-spring' | 'angle-core' | 'ocean-sailor' | 'anime-magical-girl' | 'retro-90s' | 'anime-mermaid-romance' | 'cat-cosplay-anime' | 'cyberpunk' | 'idol' | 'kawaii' | 'epic-indian-fantasy' | 'character-sheet' | 'cursed-energy-chronicles' | 'easter-spring-anime' | 'demon-blade-legends' | 'thanksgiving-harvest-anime';
        lookId?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postToanime({ image, style, lookId, raw, formData, }: {
        image?: string;
        style?: 'anime' | 'detective-adventure-days' | 'chibi' | 'ghibli' | 'urban-crime-legends' | 'anime-josei' | 'dreamy-candy-seduction-anime' | 'halloween-anime' | 'rose-garden' | 'manga' | 'school-life' | 'crayon-painting' | 'maid-coffee' | 'christmas-anime' | 'sweet-temptation' | 'seaside-summer-dreams' | 'anime-shounen' | 'eternal-spring' | 'angle-core' | 'ocean-sailor' | 'anime-magical-girl' | 'retro-90s' | 'anime-mermaid-romance' | 'cat-cosplay-anime' | 'cyberpunk' | 'idol' | 'kawaii' | 'epic-indian-fantasy' | 'character-sheet' | 'cursed-energy-chronicles' | 'easter-spring-anime' | 'demon-blade-legends' | 'thanksgiving-harvest-anime';
        lookId?: string;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            style?: 'anime' | 'detective-adventure-days' | 'chibi' | 'ghibli' | 'urban-crime-legends' | 'anime-josei' | 'dreamy-candy-seduction-anime' | 'halloween-anime' | 'rose-garden' | 'manga' | 'school-life' | 'crayon-painting' | 'maid-coffee' | 'christmas-anime' | 'sweet-temptation' | 'seaside-summer-dreams' | 'anime-shounen' | 'eternal-spring' | 'angle-core' | 'ocean-sailor' | 'anime-magical-girl' | 'retro-90s' | 'anime-mermaid-romance' | 'cat-cosplay-anime' | 'cyberpunk' | 'idol' | 'kawaii' | 'epic-indian-fantasy' | 'character-sheet' | 'cursed-energy-chronicles' | 'easter-spring-anime' | 'demon-blade-legends' | 'thanksgiving-harvest-anime';
            lookId?: string;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static toanimeStyles(): CancelablePromise<SuccessResponse>;
    static waifuIlustration({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static webpilot({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static wombo({ prompt, style, aspectRatio, raw, }: {
        prompt: string;
        style?: string;
        aspectRatio?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postWombo({ prompt, style, aspectRatio, raw, requestBody, }: {
        prompt: string;
        style?: string;
        aspectRatio?: string;
        raw?: boolean;
        requestBody?: {
            prompt?: string;
            style?: string;
            aspect_ratio?: string;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static womboAspectRatios(): CancelablePromise<SuccessResponse>;
    static womboImg2Img({ prompt, image, style, weight, aspectRatio, raw, }: {
        prompt: string;
        image?: string;
        style?: string;
        weight?: number;
        aspectRatio?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postWomboImg2Img({ prompt, image, style, weight, aspectRatio, raw, formData, }: {
        prompt: string;
        image?: string;
        style?: string;
        weight?: number;
        aspectRatio?: string;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            prompt?: string;
            style?: string;
            weight?: number;
            aspect_ratio?: string;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static womboPromptSuggestion(): CancelablePromise<SuccessResponse>;
    static womboStyles({ free, }: {
        free?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static zerogpt({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postZerogpt({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static zoneraiTxt2Img(): CancelablePromise<SuccessResponse>;
}

declare class AnimalsService {
    static bird(): CancelablePromise<SuccessResponse>;
    static calculateAnimalYears({ humanYears, }: {
        humanYears: number;
    }): CancelablePromise<SuccessResponse>;
    static catBreeds(): CancelablePromise<SuccessResponse>;
    static catCataas(): CancelablePromise<SuccessResponse>;
    static catfactninjaBreeds(): CancelablePromise<SuccessResponse>;
    static catfactninjaFact(): CancelablePromise<SuccessResponse>;
    static dogBreeds(): CancelablePromise<SuccessResponse>;
    static dogCeoHoundImages(): CancelablePromise<SuccessResponse>;
    static dogCeoRandomMultiple(): CancelablePromise<SuccessResponse>;
    static dogapiBreeds(): CancelablePromise<SuccessResponse>;
    static dogapiFacts(): CancelablePromise<SuccessResponse>;
    static dogfacts({ number, }: {
        number?: number;
    }): CancelablePromise<SuccessResponse>;
    static dogimage({ count, breed, }: {
        count?: number;
        breed?: string;
    }): CancelablePromise<SuccessResponse>;
    static dogimageBreeds(): CancelablePromise<SuccessResponse>;
    static duck(): CancelablePromise<SuccessResponse>;
    static fox(): CancelablePromise<SuccessResponse>;
    static koala(): CancelablePromise<SuccessResponse>;
    static meowfacts(): CancelablePromise<SuccessResponse>;
    static panda(): CancelablePromise<SuccessResponse>;
    static sound({ animal, }: {
        animal?: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class AnimeService {
    static anichiDetail({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static anichiLatest(): CancelablePromise<SuccessResponse>;
    static anichiPopular(): CancelablePromise<SuccessResponse>;
    static anichiSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static anichin({ action, query, }: {
        action?: 'home' | 'genres' | 'search' | 'info' | 'episode';
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static postAnichin({ action, query, }: {
        action?: 'home' | 'genres' | 'search' | 'info' | 'episode';
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static anilistStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postAnilistStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static animasu({ action, query, url, page, }: {
        action?: 'latest' | 'search' | 'schedule' | 'detail' | 'episode';
        query?: string;
        url?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static animein({ action, query, day, limit, }: {
        action?: 'home' | 'search' | 'genres' | 'schedule';
        query?: string;
        day?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static postAnimein({ action, query, day, limit, }: {
        action?: 'home' | 'search' | 'genres' | 'schedule';
        query?: string;
        day?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static bacakomik({ action, query, url, page, }: {
        action?: 'latest' | 'search' | 'detail' | 'chapter';
        query?: string;
        url?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static postBacakomik({ action, query, url, page, }: {
        action?: 'latest' | 'search' | 'detail' | 'chapter';
        query?: string;
        url?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static digimonLevel(): CancelablePromise<SuccessResponse>;
    static digimonRandom(): CancelablePromise<SuccessResponse>;
    static digimonSearch({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static donghive({ action, query, page, }: {
        action?: 'catalog' | 'series' | 'episode';
        query?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static postDonghive({ action, query, page, }: {
        action?: 'catalog' | 'series' | 'episode';
        query?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static jikanCharacters({ q, }: {
        q?: string;
    }): CancelablePromise<SuccessResponse>;
    static jikanClubs({ q, }: {
        q?: string;
    }): CancelablePromise<SuccessResponse>;
    static jikanGenresAnime(): CancelablePromise<SuccessResponse>;
    static jikanGenresManga(): CancelablePromise<SuccessResponse>;
    static jikanMagazines(): CancelablePromise<SuccessResponse>;
    static jikanMangaSearch({ q, }: {
        q?: string;
    }): CancelablePromise<SuccessResponse>;
    static jikanPeople({ q, }: {
        q?: string;
    }): CancelablePromise<SuccessResponse>;
    static jikanSeasonsNow(): CancelablePromise<SuccessResponse>;
    static jikanSeasonsUpcoming(): CancelablePromise<SuccessResponse>;
    static jikanTopAnime(): CancelablePromise<SuccessResponse>;
    static jikanTopCharacters(): CancelablePromise<SuccessResponse>;
    static jikanTopManga(): CancelablePromise<SuccessResponse>;
    static kitsuAnime({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static komikstation({ action, query, url, limit, }: {
        action?: 'search' | 'detail';
        query?: string;
        url?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static postKomikstation({ action, query, url, limit, }: {
        action?: 'search' | 'detail';
        query?: string;
        url?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static nakanime({ action, query, order, genre, slug, page, }: {
        action?: 'latest' | 'search' | 'genre' | 'genres' | 'detail' | 'episode';
        query?: string;
        order?: 'latest' | 'popular' | 'rating' | 'update' | 'title' | 'titlereverse';
        genre?: string;
        slug?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static nekosbest({ type, amount, }: {
        type?: 'neko' | 'husbando' | 'kitsune' | 'waifu' | 'hug' | 'kiss' | 'pat' | 'slap' | 'smug' | 'tickle' | 'yeet';
        amount?: number;
    }): CancelablePromise<SuccessResponse>;
    static nekosbestHug(): CancelablePromise<SuccessResponse>;
    static nekosbestHusbando(): CancelablePromise<SuccessResponse>;
    static nekosbestKiss(): CancelablePromise<SuccessResponse>;
    static nekosbestKitsune(): CancelablePromise<SuccessResponse>;
    static nekosbestPat(): CancelablePromise<SuccessResponse>;
    static nekosbestWaifu(): CancelablePromise<SuccessResponse>;
    static nekosbestYeet(): CancelablePromise<SuccessResponse>;
    static otakotaku({ action, query, id, }: {
        action?: 'search' | 'detail';
        query?: string;
        id?: string;
    }): CancelablePromise<SuccessResponse>;
    static postOtakotaku({ action, query, id, }: {
        action?: 'search' | 'detail';
        query?: string;
        id?: string;
    }): CancelablePromise<SuccessResponse>;
    static quote(): CancelablePromise<SuccessResponse>;
    static quotes({ query, filter, }: {
        query: string;
        filter?: 'quote' | 'character' | 'anime';
    }): CancelablePromise<SuccessResponse>;
    static postQuotes({ query, filter, }: {
        query: string;
        filter?: 'quote' | 'character' | 'anime';
    }): CancelablePromise<SuccessResponse>;
    static tracemoe({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class AuthenticationService {
    static verifyApiKey({ xApiKey, apikey, }: {
        xApiKey?: string;
        apikey?: string;
    }): CancelablePromise<{
        success?: boolean;
        valid?: boolean;
        data?: {
            key?: {
                label?: string;
                prefix?: string;
                suffix?: string;
                environment?: string;
                scopes?: Array<string>;
                ipRestricted?: boolean;
                expiresAt?: string | null;
            };
            account?: {
                username?: string;
                plan?: string;
                tier?: string;
            };
            quota?: {
                dailyLimit?: number;
                dailyUsed?: number;
                dailyRemaining?: number;
                resetDate?: string;
                isQuotaExempt?: boolean;
            };
        };
        message?: string;
    }>;
    static verifyApiKeyPost({ xApiKey, apikey, }: {
        xApiKey?: string;
        apikey?: string;
    }): CancelablePromise<{
        success?: boolean;
        valid?: boolean;
        data?: {
            key?: {
                label?: string;
                prefix?: string;
                suffix?: string;
                environment?: string;
                scopes?: Array<string>;
                ipRestricted?: boolean;
                expiresAt?: string | null;
            };
            account?: {
                username?: string;
                plan?: string;
                tier?: string;
            };
            quota?: {
                dailyLimit?: number;
                dailyUsed?: number;
                dailyRemaining?: number;
                resetDate?: string;
                isQuotaExempt?: boolean;
            };
        };
        message?: string;
    }>;
}

declare class BypassService {
    static redirectlink({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static skiplink({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static turnstile({ url, sitekey, headers, }: {
        url: string;
        sitekey: string;
        headers?: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class CreateService {
    static absoluteCinema({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postAbsoluteCinema({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static artDesignArtInstituteAgents(): CancelablePromise<SuccessResponse>;
    static artDesignArtInstituteGalleries(): CancelablePromise<SuccessResponse>;
    static artDesignArtInstitutePlaces(): CancelablePromise<SuccessResponse>;
    static artDesignArtInstituteSearch({ q, limit, }: {
        q?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static artDesignMetMuseumObjectsAll({ departmentIds, limit, }: {
        departmentIds?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static artworks({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static artworksSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static attp({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static attp2({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static attp3({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static attp4({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static blurface({ image, formData, }: {
        image?: string;
        formData?: {
            image?: NazeMediaInput;
        };
    }): CancelablePromise<SuccessResponse>;
    static brat({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static bratVideo({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static brat2({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static brat3({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static brat4({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static carbon({ code, theme, language, backgroundColor, exportSize, }: {
        code: string;
        theme?: string;
        language?: string;
        backgroundColor?: string;
        exportSize?: string;
    }): CancelablePromise<SuccessResponse>;
    static postCarbon({ requestBody, }: {
        requestBody?: {
            code: string;
            theme?: string;
            language?: string;
            backgroundColor?: string;
            exportSize?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static carbonOptions(): CancelablePromise<SuccessResponse>;
    static color({ hex, }: {
        hex: string;
    }): CancelablePromise<SuccessResponse>;
    static colorContrast({ foreground, background, }: {
        foreground?: string;
        background?: string;
    }): CancelablePromise<SuccessResponse>;
    static colorGradient({ colors, direction, }: {
        colors: string;
        direction?: string;
    }): CancelablePromise<SuccessResponse>;
    static colorInvert({ hex, }: {
        hex: string;
    }): CancelablePromise<SuccessResponse>;
    static colorName({ hex, }: {
        hex: string;
    }): CancelablePromise<SuccessResponse>;
    static colorPalette({ hex, mode, }: {
        hex?: string;
        mode?: string;
    }): CancelablePromise<SuccessResponse>;
    static colormind({ input, }: {
        input?: string;
    }): CancelablePromise<SuccessResponse>;
    static compress({ image, formData, }: {
        image?: string;
        formData?: {
            image?: NazeMediaInput;
        };
    }): CancelablePromise<SuccessResponse>;
    static convphoto({ template, style, image, }: {
        template: 'sketch_v2' | 'anime';
        style: string;
        image?: string;
    }): CancelablePromise<SuccessResponse>;
    static postConvphoto({ template, style, image, formData, }: {
        template: 'sketch_v2' | 'anime';
        style: string;
        image?: string;
        formData?: {
            image?: NazeMediaInput;
            template?: string;
            style?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static dicebear({ seed, style, }: {
        seed: string;
        style?: 'adventurer' | 'bottts' | 'pixel-art' | 'identicon' | 'fun-emoji';
    }): CancelablePromise<SuccessResponse>;
    static dummyimage({ width, height, bg, fg, text, redirect, }: {
        width: number;
        height: number;
        bg?: string;
        fg?: string;
        text?: string;
        redirect?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static emojimixV2({ emoji1, emoji2, }: {
        emoji1: string;
        emoji2?: string;
    }): CancelablePromise<SuccessResponse>;
    static postEmojimixV2({ emoji1, emoji2, }: {
        emoji1: string;
        emoji2?: string;
    }): CancelablePromise<SuccessResponse>;
    static faceswap({ image1, image2, }: {
        image1?: string;
        image2?: string;
    }): CancelablePromise<SuccessResponse>;
    static postFaceswap({ image1, image2, formData, }: {
        image1?: string;
        image2?: string;
        formData?: {
            image1?: NazeMediaInput;
            image2?: NazeMediaInput;
        };
    }): CancelablePromise<SuccessResponse>;
    static fakeStory({ username, caption, profile, }: {
        username: string;
        caption: string;
        profile: string;
    }): CancelablePromise<SuccessResponse>;
    static fakeTweet({ username, fullname, profile, comment, }: {
        username: string;
        fullname: string;
        profile: string;
        comment: string;
    }): CancelablePromise<SuccessResponse>;
    static fakeGopay({ saldo, koin, terpakai, bulan, }: {
        saldo?: string;
        koin?: string;
        terpakai?: string;
        bulan?: string;
    }): CancelablePromise<SuccessResponse>;
    static postFakeGopay({ saldo, koin, terpakai, bulan, }: {
        saldo?: string;
        koin?: string;
        terpakai?: string;
        bulan?: string;
    }): CancelablePromise<SuccessResponse>;
    static fakeIgqc({ txt, imgUrl, menuTimeStr, }: {
        txt: string;
        imgUrl?: string;
        menuTimeStr?: string;
    }): CancelablePromise<SuccessResponse>;
    static postFakeIgqc({ txt, imgUrl, menuTimeStr, }: {
        txt: string;
        imgUrl?: string;
        menuTimeStr?: string;
    }): CancelablePromise<SuccessResponse>;
    static favicon({ domain, redirect, }: {
        domain: string;
        redirect?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static imageExif({ url, image, }: {
        url?: string;
        image?: string;
    }): CancelablePromise<SuccessResponse>;
    static postImageExif({ url, image, }: {
        url?: string;
        image?: string;
    }): CancelablePromise<SuccessResponse>;
    static image2Jpg({ image, formData, }: {
        image?: string;
        formData?: {
            image?: NazeMediaInput;
        };
    }): CancelablePromise<SuccessResponse>;
    static image2Png({ image, formData, }: {
        image?: string;
        formData?: {
            image?: NazeMediaInput;
        };
    }): CancelablePromise<SuccessResponse>;
    static iqc({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static meme({ url, text, text2, }: {
        url: string;
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postMeme({ url, text, text2, }: {
        url: string;
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static meme2({ url, text, text2, }: {
        url?: string;
        text?: string;
        text2?: string;
    }): CancelablePromise<SuccessResponse>;
    static postMeme2({ url, text, text2, }: {
        url?: string;
        text?: string;
        text2?: string;
    }): CancelablePromise<SuccessResponse>;
    static metmuseumDepartments(): CancelablePromise<SuccessResponse>;
    static metmuseumObject({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static noise({ hex, redirect, }: {
        hex?: string;
        redirect?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static nulisBymode({ mode, text, }: {
        mode: 'nuliskiri' | 'nuliskanan' | 'foliokiri' | 'foliokanan';
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNulisBymode({ mode, text, }: {
        mode: 'nuliskiri' | 'nuliskanan' | 'foliokiri' | 'foliokanan';
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static nulis2Bymode({ mode, text, }: {
        mode: 'nuliskiri' | 'nuliskanan' | 'foliokiri' | 'foliokanan';
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNulis2Bymode({ mode, text, }: {
        mode: 'nuliskiri' | 'nuliskanan' | 'foliokiri' | 'foliokanan';
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static periodicMeme({ text, elements, bg, maxWidth, raw, }: {
        text: string;
        elements?: string;
        bg?: string;
        maxWidth?: number;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postPeriodicMeme({ text, elements, bg, maxWidth, raw, }: {
        text: string;
        elements?: string;
        bg?: string;
        maxWidth?: number;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static photoRandom(): CancelablePromise<SuccessResponse>;
    static picsum({ width, height, id, grayscale, blur, }: {
        width?: number;
        height?: number;
        id?: number;
        grayscale?: boolean;
        blur?: number;
    }): CancelablePromise<SuccessResponse>;
    static picsumList({ limit, page, }: {
        limit?: number;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static qc({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postQc({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static qc2({ text, name, avatar, }: {
        text: string;
        name?: string;
        avatar?: string;
    }): CancelablePromise<SuccessResponse>;
    static postQc2({ text, name, avatar, }: {
        text: string;
        name?: string;
        avatar?: string;
    }): CancelablePromise<SuccessResponse>;
    static qc3({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postQc3({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static removebg({ image, formData, }: {
        image?: string;
        formData?: {
            image?: NazeMediaInput;
        };
    }): CancelablePromise<SuccessResponse>;
    static removebgV2({ image, raw, }: {
        image?: string;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postRemovebgV2({ image, raw, formData, }: {
        image?: string;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static resmush({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static robohash({ text, set, }: {
        text: string;
        set?: 'set1' | 'set2' | 'set3' | 'set4' | 'set5';
    }): CancelablePromise<SuccessResponse>;
    static skinTone({ url, style, }: {
        url: string;
        style?: string;
    }): CancelablePromise<SuccessResponse>;
    static postSkinTone({ url, style, }: {
        url: string;
        style?: string;
    }): CancelablePromise<SuccessResponse>;
    static skinToneStyles(): CancelablePromise<SuccessResponse>;
    static postSkinToneStyles(): CancelablePromise<SuccessResponse>;
    static skinTone2({ url, style, }: {
        url: string;
        style?: string;
    }): CancelablePromise<SuccessResponse>;
    static postSkinTone2({ url, style, }: {
        url: string;
        style?: string;
    }): CancelablePromise<SuccessResponse>;
    static skinTone3({ url, style, }: {
        url: string;
        style?: string;
    }): CancelablePromise<SuccessResponse>;
    static postSkinTone3({ url, style, }: {
        url: string;
        style?: string;
    }): CancelablePromise<SuccessResponse>;
    static textMatchcut({ text, ratio, sound, }: {
        text: string;
        ratio?: string;
        sound?: string;
    }): CancelablePromise<SuccessResponse>;
    static postTextMatchcut({ text, ratio, sound, }: {
        text: string;
        ratio?: string;
        sound?: string;
    }): CancelablePromise<SuccessResponse>;
    static triggered({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postTriggered({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static ttp({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static ttp2({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static ttp3({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static upscale({ image, scale, formData, }: {
        image?: string;
        scale?: 2 | 4;
        formData?: {
            image?: NazeMediaInput;
            scale?: 2 | 4;
        };
    }): CancelablePromise<SuccessResponse>;
    static upscaleEsrgan({ image, scale, mode, raw, }: {
        image?: string;
        scale?: '2' | '4';
        mode?: 'photo' | 'anime';
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postUpscaleEsrgan({ image, scale, mode, raw, formData, }: {
        image?: string;
        scale?: '2' | '4';
        mode?: 'photo' | 'anime';
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            scale?: '2' | '4';
            mode?: 'photo' | 'anime';
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static upscaleImglarger({ image, scale, raw, }: {
        image?: string;
        scale?: 2 | 4;
        raw?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postUpscaleImglarger({ image, scale, raw, formData, }: {
        image?: string;
        scale?: 2 | 4;
        raw?: boolean;
        formData?: {
            image?: NazeMediaInput;
            scale?: 2 | 4;
            raw?: boolean;
        };
    }): CancelablePromise<SuccessResponse>;
    static wallpaper(): CancelablePromise<SuccessResponse>;
    static wasted({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postWasted({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class DeveloperService {
    static apisguruMetrics(): CancelablePromise<SuccessResponse>;
    static apkBuilder({ action, url, name, packageName, versionName, versionCode, iconUrl, projectId, }: {
        action?: 'build' | 'queue' | 'status';
        url?: string;
        name?: string;
        packageName?: string;
        versionName?: string;
        versionCode?: number;
        iconUrl?: string;
        projectId?: string;
    }): CancelablePromise<SuccessResponse>;
    static postApkBuilder({ action, url, name, packageName, versionName, versionCode, iconUrl, projectId, }: {
        action?: 'build' | 'queue' | 'status';
        url?: string;
        name?: string;
        packageName?: string;
        versionName?: string;
        versionCode?: number;
        iconUrl?: string;
        projectId?: string;
    }): CancelablePromise<SuccessResponse>;
    static baconipsum({ paragraphs, }: {
        paragraphs?: number;
    }): CancelablePromise<SuccessResponse>;
    static barcodeLookup({ barcode, }: {
        barcode: string;
    }): CancelablePromise<SuccessResponse>;
    static brewStalk({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateCidrLocal({ cidr, }: {
        cidr: string;
    }): CancelablePromise<SuccessResponse>;
    static caniuse({ feature, }: {
        feature: string;
    }): CancelablePromise<SuccessResponse>;
    static cdnjsLibrary({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static cdnjsSearch({ query, limit, }: {
        query: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static censusPopulation(): CancelablePromise<SuccessResponse>;
    static cities({ country, }: {
        country: string;
    }): CancelablePromise<SuccessResponse>;
    static codeforcesProblems(): CancelablePromise<SuccessResponse>;
    static company({ company, domain, employees, }: {
        company: string;
        domain?: string;
        employees?: string;
    }): CancelablePromise<SuccessResponse>;
    static postCompany({ company, domain, employees, }: {
        company: string;
        domain?: string;
        employees?: string;
    }): CancelablePromise<SuccessResponse>;
    static convertColorCode({ color, }: {
        color: string;
    }): CancelablePromise<SuccessResponse>;
    static cratesStalk({ crate, }: {
        crate: string;
    }): CancelablePromise<SuccessResponse>;
    static postCratesStalk({ crate, }: {
        crate: string;
    }): CancelablePromise<SuccessResponse>;
    static devPackagist({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static devPlatziProducts({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static devPypi({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static devRubygems({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static developmentGithubMeta(): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoBranches(): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoCommits(): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoContributors(): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoForks(): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoIssues(): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoLanguages({ owner, repo, }: {
        owner?: string;
        repo?: string;
    }): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoPulls(): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoReleases(): CancelablePromise<SuccessResponse>;
    static developmentGithubRepoTags(): CancelablePromise<SuccessResponse>;
    static developmentGithubUserFollowers(): CancelablePromise<SuccessResponse>;
    static developmentGithubUserFollowing(): CancelablePromise<SuccessResponse>;
    static developmentGithubUserGists(): CancelablePromise<SuccessResponse>;
    static developmentGithubUserRepos(): CancelablePromise<SuccessResponse>;
    static developmentGithubUserStarred(): CancelablePromise<SuccessResponse>;
    static digitaloceanStatus(): CancelablePromise<SuccessResponse>;
    static dockerStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postDockerStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static echo({ message, }: {
        message?: string;
    }): CancelablePromise<SuccessResponse>;
    static email({ email, checkSocials, checkBreaches, }: {
        email: string;
        checkSocials?: boolean;
        checkBreaches?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postEmail({ email, checkSocials, checkBreaches, }: {
        email: string;
        checkSocials?: boolean;
        checkBreaches?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static generateCreditCard({ network, }: {
        network?: 'visa' | 'mastercard' | 'amex';
    }): CancelablePromise<SuccessResponse>;
    static generateLoremIpsumLocal({ paragraphs, }: {
        paragraphs?: number;
    }): CancelablePromise<SuccessResponse>;
    static generateMockUsers({ count, }: {
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static githubGists(): CancelablePromise<SuccessResponse>;
    static githubGitignore({ name, }: {
        name?: string;
    }): CancelablePromise<SuccessResponse>;
    static githubLicenses(): CancelablePromise<SuccessResponse>;
    static githubSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static githubSearchUsers({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static githubUser({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static gitlabStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postGitlabStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static golangStalk({ module, }: {
        module: string;
    }): CancelablePromise<SuccessResponse>;
    static gravatarStalk({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static postGravatarStalk({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static holidays({ year, countryCode, }: {
        year: number;
        countryCode: string;
    }): CancelablePromise<SuccessResponse>;
    static issNow(): CancelablePromise<SuccessResponse>;
    static jsonplaceholderPosts({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static jsrStalk({ scope, name, pkg, }: {
        scope?: string;
        name?: string;
        pkg?: string;
    }): CancelablePromise<SuccessResponse>;
    static loremIpsum({ paragraphs, length, }: {
        paragraphs?: number;
        length?: string;
    }): CancelablePromise<SuccessResponse>;
    static loremSentences({ n, }: {
        n?: number;
    }): CancelablePromise<SuccessResponse>;
    static npmStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postNpmStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static npmDownloads({ _package, }: {
        _package: string;
    }): CancelablePromise<SuccessResponse>;
    static npmPackage({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static npmSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static person({ name, exact, }: {
        name: string;
        exact?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postPerson({ name, exact, }: {
        name: string;
        exact?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static phone({ phone, checkSocials, }: {
        phone: string;
        checkSocials?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postPhone({ phone, checkSocials, }: {
        phone: string;
        checkSocials?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static population({ country, }: {
        country?: string;
    }): CancelablePromise<SuccessResponse>;
    static randomuser({ count, gender, nat, seed, }: {
        count?: number;
        gender?: 'male' | 'female';
        nat?: string;
        seed?: string;
    }): CancelablePromise<SuccessResponse>;
    static recon({ target, }: {
        target: string;
    }): CancelablePromise<SuccessResponse>;
    static postRecon({ target, }: {
        target: string;
    }): CancelablePromise<SuccessResponse>;
    static reqresUsers({ page, }: {
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static stackoverflowQuestions({ tag, limit, }: {
        tag?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonAuthUsers(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonCarts(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonCartsUser(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonComments(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonCommentsPost(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonHttp200(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonPosts(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonPostsSearch(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonProductCategories(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonProductsSearch(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonProductsSelect(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonQuotes(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonRecipes(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonRecipesSearch(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonRecipesTag(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonRecipesTags(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonTodos(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonTodosRandom(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonTodosUser(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonUsers(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonUsersFilter(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonUsersSearch(): CancelablePromise<SuccessResponse>;
    static testDataDummyjsonUsersSelect(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderAlbumPhotos(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderAlbums(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderPhotos(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderPostComments(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderTodos(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderUserAlbums(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderUserPosts(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderUserTodos(): CancelablePromise<SuccessResponse>;
    static testDataJsonplaceholderUsers(): CancelablePromise<SuccessResponse>;
    static testDummyjsonProducts({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static textCasing({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static textHtmlEntities({ text, action, }: {
        text: string;
        action?: 'encode' | 'decode';
    }): CancelablePromise<SuccessResponse>;
    static textSlug({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static trendingGithub({ language, limit, }: {
        language?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static universitiesSearch({ country, name, }: {
        country?: string;
        name?: string;
    }): CancelablePromise<SuccessResponse>;
    static username({ username, cat, foundOnly, }: {
        username: string;
        cat?: string;
        foundOnly?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postUsername({ username, cat, foundOnly, }: {
        username: string;
        cat?: string;
        foundOnly?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesAspectRatio({ width, height, }: {
        width: number;
        height: number;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesCssMinify({ css, }: {
        css: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesCurlParser({ curl, }: {
        curl: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesDataUri({ base64, mime, }: {
        base64: string;
        mime?: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesFormatJson({ json, minify, }: {
        json: string;
        minify?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesJwtDecode({ token, }: {
        token: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesPagination({ totalItems, page, perPage, }: {
        totalItems: number;
        page?: number;
        perPage?: number;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesParseUrl({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesRegexTest({ pattern, text, flags, }: {
        pattern: string;
        text: string;
        flags?: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesSemverCompare({ v1, v2, }: {
        v1: string;
        v2: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesSqlFormat({ sql, }: {
        sql: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesUserAgent({ ua, }: {
        ua?: string;
    }): CancelablePromise<SuccessResponse>;
    static uuid({ count, }: {
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static wayback({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static webappCreator({ action, url, name, packageName, versionName, versionCode, iconUrl, projectId, wait, }: {
        action?: string;
        url?: string;
        name?: string;
        packageName?: string;
        versionName?: string;
        versionCode?: number;
        iconUrl?: string;
        projectId?: string;
        wait?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postWebappCreator({ action, url, name, packageName, versionName, versionCode, iconUrl, projectId, wait, }: {
        action?: string;
        url?: string;
        name?: string;
        packageName?: string;
        versionName?: string;
        versionCode?: number;
        iconUrl?: string;
        projectId?: string;
        wait?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static wikipedia({ title, lang, }: {
        title: string;
        lang?: string;
    }): CancelablePromise<SuccessResponse>;
    static wikipediaSearch({ q, lang, limit, }: {
        q: string;
        lang?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static worldbankGdp({ country, }: {
        country?: string;
    }): CancelablePromise<SuccessResponse>;
    static worldstats({ country, }: {
        country: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class DownloadService {
    static xbuddy({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static post9Xbuddy({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static aio({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static aioDownloader({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static aio2({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static bilibili({ url, quality, }: {
        url: string;
        quality?: string;
    }): CancelablePromise<SuccessResponse>;
    static capcutDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postCapcutDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static douyin({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static douyinDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postDouyinDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static douyinStream({ token, }: {
        token: string;
    }): CancelablePromise<SuccessResponse>;
    static downvideo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static facebook({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static gdrive({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static gdriveDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postGdriveDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static github({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postGithub({ requestBody, }: {
        requestBody: {
            url: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static githubDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static instagram({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static instagram2({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static instagram3({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static instaloadr({ url, mediaType, }: {
        url: string;
        mediaType?: string;
    }): CancelablePromise<SuccessResponse>;
    static postInstaloadr({ url, mediaType, }: {
        url: string;
        mediaType?: string;
    }): CancelablePromise<SuccessResponse>;
    static mediafire({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static mediafireDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static meganz({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static nekopoi({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static nekopoiDownload({ action, query, url, page, }: {
        action?: 'home' | 'search' | 'detail';
        query?: string;
        url?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static postNekopoiDownload({ action, query, url, page, }: {
        action?: 'home' | 'search' | 'detail';
        query?: string;
        url?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static nekopoiSeries({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static nhentai({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static notube({ url, format, }: {
        url: string;
        format?: 'mp4' | 'mp3' | 'm4a';
    }): CancelablePromise<SuccessResponse>;
    static pinterest({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static pinterest2({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static rule34Video({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static savefrom({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static savefromDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postSavefromDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static savefromins({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static savetube({ url, format, }: {
        url: string;
        format?: string;
    }): CancelablePromise<SuccessResponse>;
    static seegore({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static snackvideo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postSnackvideo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static snaptik({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postSnaptik({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static snapyt({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postSnapyt({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static soundcloud({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static spotidown({ query, download, }: {
        query: string;
        download?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postSpotidown({ query, download, }: {
        query: string;
        download?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static spotify({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static spotifyDownload({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static spotifyUniversal({ url, download, track, }: {
        url: string;
        download?: boolean;
        track?: number;
    }): CancelablePromise<SuccessResponse>;
    static postSpotifyUniversal({ url, download, track, }: {
        url: string;
        download?: boolean;
        track?: number;
    }): CancelablePromise<SuccessResponse>;
    static spotify2({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postSpotify2({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static ssspin({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postSsspin({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static sstik({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postSstik({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static terabox({ url, ndus, }: {
        url: string;
        ndus?: string;
    }): CancelablePromise<SuccessResponse>;
    static postTerabox({ url, ndus, }: {
        url: string;
        ndus?: string;
    }): CancelablePromise<SuccessResponse>;
    static teraboxDownload({ action, url, ndus, dir, page, }: {
        action?: 'resolve' | 'config' | 'check';
        url?: string;
        ndus?: string;
        dir?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static tiktok({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static tiktokStickers({ url, pages, }: {
        url: string;
        pages?: number;
    }): CancelablePromise<SuccessResponse>;
    static tiktok2({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static tiktok3({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static ttdl({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static twitterDownloader({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postTwitterDownloader({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static videodropper({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postVideodropper({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static x({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static xDownloader({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postXDownloader({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static y2MetaInfo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postY2MetaInfo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static y2MetaMp3({ url, quality, }: {
        url: string;
        quality?: string;
    }): CancelablePromise<SuccessResponse>;
    static postY2MetaMp3({ url, quality, }: {
        url: string;
        quality?: string;
    }): CancelablePromise<SuccessResponse>;
    static y2MetaMp4({ url, quality, }: {
        url: string;
        quality?: string;
    }): CancelablePromise<SuccessResponse>;
    static postY2MetaMp4({ url, quality, }: {
        url: string;
        quality?: string;
    }): CancelablePromise<SuccessResponse>;
    static youtube({ url, quality, format, delivery, faststart, download, }: {
        url: string;
        quality?: '144' | '240' | '360' | '480' | '720' | '1080' | '1440' | '2160' | 'audio';
        format?: 'mp4' | 'webm' | 'm4a' | 'opus' | 'mp3';
        delivery?: 'auto' | 'url' | 'stream';
        faststart?: '0' | '1';
        download?: '0' | '1';
    }): CancelablePromise<SuccessResponse>;
    static postYoutube({ url, quality, format, delivery, faststart, download, }: {
        url: string;
        quality?: '144' | '240' | '360' | '480' | '720' | '1080' | '1440' | '2160' | 'audio';
        format?: 'mp4' | 'webm' | 'm4a' | 'opus' | 'mp3';
        delivery?: 'auto' | 'url' | 'stream';
        faststart?: '0' | '1';
        download?: '0' | '1';
    }): CancelablePromise<SuccessResponse>;
    static youtubeInfo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postYoutubeInfo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static youtubePlaylist({ list, }: {
        list: string;
    }): CancelablePromise<SuccessResponse>;
    static postYoutubePlaylist({ list, }: {
        list: string;
    }): CancelablePromise<SuccessResponse>;
    static youtubeStream({ token, url, quality, format, faststart, download, }: {
        token?: string;
        url?: string;
        quality?: '144' | '240' | '360' | '480' | '720' | '1080' | '1440' | '2160' | 'audio';
        format?: 'mp4' | 'webm' | 'm4a' | 'opus' | 'mp3';
        faststart?: '0' | '1';
        download?: '0' | '1';
    }): CancelablePromise<any>;
    static ytmp3Flvto({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postYtmp3Flvto({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static ytmp4({ url, quality, }: {
        url: string;
        quality?: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class EducationService {
    static astronautsCurrent(): CancelablePromise<SuccessResponse>;
    static brainly({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateGpa({ grades, credits, }: {
        grades: string;
        credits: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateStatistics({ numbers, }: {
        numbers: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateWeatherIndex({ tempC, humidity, windKph, }: {
        tempC: number;
        humidity?: number;
        windKph?: number;
    }): CancelablePromise<SuccessResponse>;
    static convertCoordinates({ lat, lon, }: {
        lat: number;
        lon: number;
    }): CancelablePromise<SuccessResponse>;
    static convertTemperature({ value, unit, }: {
        value: number;
        unit: 'C' | 'F' | 'K' | 'R';
    }): CancelablePromise<SuccessResponse>;
    static dictionary({ word, }: {
        word: string;
    }): CancelablePromise<SuccessResponse>;
    static earthquakesSignificant({ period, }: {
        period?: string;
    }): CancelablePromise<SuccessResponse>;
    static exoplanets({ earthLike, limit, }: {
        earthLike?: boolean;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static postExoplanets({ earthLike, limit, }: {
        earthLike?: boolean;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static galaxies(): CancelablePromise<SuccessResponse>;
    static postGalaxies(): CancelablePromise<SuccessResponse>;
    static geekTrivia({ limit, category, }: {
        limit?: number;
        category?: string;
    }): CancelablePromise<SuccessResponse>;
    static historyBirths(): CancelablePromise<SuccessResponse>;
    static historyDeaths(): CancelablePromise<SuccessResponse>;
    static historyEvents(): CancelablePromise<SuccessResponse>;
    static historyToday({ month, day, }: {
        month?: number;
        day?: number;
    }): CancelablePromise<SuccessResponse>;
    static iseven({ number, }: {
        number: number;
    }): CancelablePromise<SuccessResponse>;
    static issPass({ lat, lon, }: {
        lat: number;
        lon: number;
    }): CancelablePromise<SuccessResponse>;
    static issPosition(): CancelablePromise<SuccessResponse>;
    static math({ expr, }: {
        expr: string;
    }): CancelablePromise<SuccessResponse>;
    static mathMatrix({ matrix, }: {
        matrix: string;
    }): CancelablePromise<SuccessResponse>;
    static postMathMatrix({ matrix, }: {
        matrix: string;
    }): CancelablePromise<SuccessResponse>;
    static math2Img({ latex, format, dpi, redirect, }: {
        latex: string;
        format?: 'png' | 'svg' | 'gif';
        dpi?: number;
        redirect?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static nasaApodDate({ date, }: {
        date: string;
    }): CancelablePromise<SuccessResponse>;
    static nasaAsteroid({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static nasaEpic(): CancelablePromise<SuccessResponse>;
    static nasaMarsWeather(): CancelablePromise<SuccessResponse>;
    static nasaMeteors(): CancelablePromise<SuccessResponse>;
    static nasaNeo(): CancelablePromise<SuccessResponse>;
    static newton({ operation, expression, }: {
        operation: string;
        expression: string;
    }): CancelablePromise<SuccessResponse>;
    static nobelLaureates({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static scienceAstronomyDrake({ rStar, fp, ne, fl, fi, fc, l, }: {
        rStar?: number;
        fp?: number;
        ne?: number;
        fl?: number;
        fi?: number;
        fc?: number;
        l?: number;
    }): CancelablePromise<SuccessResponse>;
    static scienceBiologyBloodtype({ fatherType, fatherRh, motherType, motherRh, }: {
        fatherType: string;
        fatherRh: string;
        motherType: string;
        motherRh: string;
    }): CancelablePromise<SuccessResponse>;
    static scienceChemistryMolar({ formula, }: {
        formula: string;
    }): CancelablePromise<SuccessResponse>;
    static scienceCrossref({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static scienceEarthquakes({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static scienceElectronicsResistor({ band1, band2, band3, band4, }: {
        band1: string;
        band2: string;
        band3: string;
        band4?: string;
    }): CancelablePromise<SuccessResponse>;
    static scienceItis({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static scienceMathCrossrefFunders(): CancelablePromise<SuccessResponse>;
    static scienceMathCrossrefJournals(): CancelablePromise<SuccessResponse>;
    static scienceMathCrossrefMembers(): CancelablePromise<SuccessResponse>;
    static scienceMathIsroCenters(): CancelablePromise<SuccessResponse>;
    static scienceMathIsroCustomerSatellites(): CancelablePromise<SuccessResponse>;
    static scienceMathNewtonArea(): CancelablePromise<SuccessResponse>;
    static scienceMathNewtonCos(): CancelablePromise<SuccessResponse>;
    static scienceMathNewtonDerive(): CancelablePromise<SuccessResponse>;
    static scienceMathNewtonFactor(): CancelablePromise<SuccessResponse>;
    static scienceMathNewtonIntegrate(): CancelablePromise<SuccessResponse>;
    static scienceMathNewtonTangent(): CancelablePromise<SuccessResponse>;
    static scienceMathNewtonZeroes(): CancelablePromise<SuccessResponse>;
    static scienceNasaApod(): CancelablePromise<SuccessResponse>;
    static sciencePhysicsProjectile({ velocity, angle, }: {
        velocity: number;
        angle: number;
    }): CancelablePromise<SuccessResponse>;
    static sciencePhysicsRelativity({ velocity, time, }: {
        velocity: number;
        time: number;
    }): CancelablePromise<SuccessResponse>;
    static solarSystem({ body, }: {
        body: string;
    }): CancelablePromise<SuccessResponse>;
    static postSolarSystem({ body, }: {
        body: string;
    }): CancelablePromise<SuccessResponse>;
    static spacePlanet({ name, }: {
        name?: string;
    }): CancelablePromise<SuccessResponse>;
    static spacexCrew(): CancelablePromise<SuccessResponse>;
    static spacexLaunchLatest(): CancelablePromise<SuccessResponse>;
    static spacexRockets(): CancelablePromise<SuccessResponse>;
    static speciesSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static streetMap({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static weatherCurrent({ lat, lng, }: {
        lat: number;
        lng: number;
    }): CancelablePromise<SuccessResponse>;
    static wikipedia({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static wordRandomDefinition(): CancelablePromise<SuccessResponse>;
    static worldbankCountry({ country, }: {
        country: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class EntertainmentService {
    static advice(): CancelablePromise<SuccessResponse>;
    static adviceSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static anagram({ word, }: {
        word: string;
    }): CancelablePromise<SuccessResponse>;
    static bored({ type, participants, }: {
        type?: 'education' | 'recreational' | 'social' | 'diy' | 'charity' | 'cooking' | 'relaxation' | 'music' | 'busywork';
        participants?: number;
    }): CancelablePromise<SuccessResponse>;
    static boredSuggestion(): CancelablePromise<SuccessResponse>;
    static calculateZodiac({ date, }: {
        date: string;
    }): CancelablePromise<SuccessResponse>;
    static cardsDraw({ count, }: {
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static chucknorris({ category, }: {
        category?: string;
    }): CancelablePromise<SuccessResponse>;
    static chucknorrisCategories(): CancelablePromise<SuccessResponse>;
    static chucknorrisSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static compliment(): CancelablePromise<SuccessResponse>;
    static corporatebs(): CancelablePromise<SuccessResponse>;
    static dadjokes(): CancelablePromise<SuccessResponse>;
    static dadjokesSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static emojiAll(): CancelablePromise<SuccessResponse>;
    static emojiList(): CancelablePromise<SuccessResponse>;
    static emojiRandom(): CancelablePromise<SuccessResponse>;
    static emojiRandomSingle(): CancelablePromise<SuccessResponse>;
    static excuse(): CancelablePromise<SuccessResponse>;
    static factsUseless(): CancelablePromise<SuccessResponse>;
    static funCoinFlip({ count, }: {
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static funDeathPredictor({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static funFortuneCookie(): CancelablePromise<SuccessResponse>;
    static funGachaPull({ pulls, }: {
        pulls?: number;
    }): CancelablePromise<SuccessResponse>;
    static funLoveCalculator({ name1, name2, }: {
        name1: string;
        name2: string;
    }): CancelablePromise<SuccessResponse>;
    static funMagic8Ball({ question, }: {
        question?: string;
    }): CancelablePromise<SuccessResponse>;
    static funPastLife({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static funRandomNumber({ min, max, }: {
        min?: number;
        max?: number;
    }): CancelablePromise<SuccessResponse>;
    static funRps({ move, }: {
        move: 'rock' | 'paper' | 'scissors';
    }): CancelablePromise<SuccessResponse>;
    static funSpinner({ options, }: {
        options: string;
    }): CancelablePromise<SuccessResponse>;
    static funSpiritAnimal({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static funTarot({ spread, }: {
        spread?: 'single' | 'past_present_future';
    }): CancelablePromise<SuccessResponse>;
    static funTruthOrDare({ type, }: {
        type?: 'truth' | 'dare' | 'random';
    }): CancelablePromise<SuccessResponse>;
    static funUselessFact(): CancelablePromise<SuccessResponse>;
    static funUselessSuperpower({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static funWordScramble({ word, }: {
        word: string;
    }): CancelablePromise<SuccessResponse>;
    static funZodiacMatch({ sign1, sign2, }: {
        sign1: string;
        sign2: string;
    }): CancelablePromise<SuccessResponse>;
    static generateBandName(): CancelablePromise<SuccessResponse>;
    static generateRandomPicker({ options, count, }: {
        options: string;
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static generateRollDice({ notation, }: {
        notation: string;
    }): CancelablePromise<SuccessResponse>;
    static generateSuperhero(): CancelablePromise<SuccessResponse>;
    static genflixLive({ locale, }: {
        locale?: 'en' | 'id';
    }): CancelablePromise<SuccessResponse>;
    static genflixPages({ locale, slug, }: {
        locale?: 'en' | 'id';
        slug?: string;
    }): CancelablePromise<SuccessResponse>;
    static genflixSearch({ q, type, page, perPage, locale, }: {
        q: string;
        type?: 'movie' | 'series';
        page?: number;
        perPage?: number;
        locale?: 'en' | 'id';
    }): CancelablePromise<SuccessResponse>;
    static ghibliFilm({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static ghibliFilms(): CancelablePromise<SuccessResponse>;
    static ghibliPeople(): CancelablePromise<SuccessResponse>;
    static httpcat({ code, redirect, }: {
        code: number;
        redirect?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static httpcatCodes(): CancelablePromise<SuccessResponse>;
    static iceandfireCharacter({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static imgflipMemes(): CancelablePromise<SuccessResponse>;
    static insult(): CancelablePromise<SuccessResponse>;
    static jokeapi({ category, }: {
        category?: string;
    }): CancelablePromise<SuccessResponse>;
    static jokeapiAny(): CancelablePromise<SuccessResponse>;
    static jokesChristmas(): CancelablePromise<SuccessResponse>;
    static jokesDark(): CancelablePromise<SuccessResponse>;
    static jokesGeek(): CancelablePromise<SuccessResponse>;
    static jokesProgramming(): CancelablePromise<SuccessResponse>;
    static jokesPun(): CancelablePromise<SuccessResponse>;
    static jokesSpooky(): CancelablePromise<SuccessResponse>;
    static kanye(): CancelablePromise<SuccessResponse>;
    static magic8Ball({ question, }: {
        question?: string;
    }): CancelablePromise<SuccessResponse>;
    static memegenRecent(): CancelablePromise<SuccessResponse>;
    static morse({ text, action, }: {
        text: string;
        action?: string;
    }): CancelablePromise<SuccessResponse>;
    static musicTheory({ root, type, category, }: {
        root: string;
        type: string;
        category?: 'chords' | 'scales';
    }): CancelablePromise<SuccessResponse>;
    static numbersFact({ number, type, }: {
        number?: number;
        type?: string;
    }): CancelablePromise<SuccessResponse>;
    static pigLatin({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static podcastsSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static potterdbCharacters({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static quoteRandom(): CancelablePromise<SuccessResponse>;
    static quotesBreakingbad(): CancelablePromise<SuccessResponse>;
    static quotesOffice(): CancelablePromise<SuccessResponse>;
    static quotesRonswanson(): CancelablePromise<SuccessResponse>;
    static quotesSimpsons(): CancelablePromise<SuccessResponse>;
    static quotesTrump(): CancelablePromise<SuccessResponse>;
    static rhymes({ word, }: {
        word: string;
    }): CancelablePromise<SuccessResponse>;
    static rickAndMortyEpisode(): CancelablePromise<SuccessResponse>;
    static rickAndMortyLocation(): CancelablePromise<SuccessResponse>;
    static rickandmortyCharacter({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static swapiFilms(): CancelablePromise<SuccessResponse>;
    static swapiFilmsAll(): CancelablePromise<SuccessResponse>;
    static swapiPerson({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static swapiPlanet({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static swapiPlanets(): CancelablePromise<SuccessResponse>;
    static swapiSpecies(): CancelablePromise<SuccessResponse>;
    static swapiSpeciesAll(): CancelablePromise<SuccessResponse>;
    static swapiStarships(): CancelablePromise<SuccessResponse>;
    static swapiVehicles(): CancelablePromise<SuccessResponse>;
    static textAlay({ text, mode, }: {
        text: string;
        mode?: 'leetspeak' | 'spongebob';
    }): CancelablePromise<SuccessResponse>;
    static postTextAlay({ text, mode, }: {
        text: string;
        mode?: 'leetspeak' | 'spongebob';
    }): CancelablePromise<SuccessResponse>;
    static textTongkrongan({ text, tipe, }: {
        text: string;
        tipe?: 'bahasag' | 'walikan';
    }): CancelablePromise<SuccessResponse>;
    static postTextTongkrongan({ text, tipe, }: {
        text: string;
        tipe?: 'bahasag' | 'walikan';
    }): CancelablePromise<SuccessResponse>;
    static textUpsidedown({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postTextUpsidedown({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static trivia({ amount, category, difficulty, type, }: {
        amount?: number;
        category?: number;
        difficulty?: 'easy' | 'medium' | 'hard';
        type?: 'multiple' | 'boolean';
    }): CancelablePromise<SuccessResponse>;
    static triviaCategories(): CancelablePromise<SuccessResponse>;
    static tvmazePeopleSearch(): CancelablePromise<SuccessResponse>;
    static tvmazeSchedule(): CancelablePromise<SuccessResponse>;
    static tvmazeSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static tvmazeShowCast(): CancelablePromise<SuccessResponse>;
    static tvmazeShowEpisodes(): CancelablePromise<SuccessResponse>;
    static yesno(): CancelablePromise<SuccessResponse>;
}

declare class Ephoto360Service {
    static({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static anonymousNeon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static avengers({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static ballon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static blackAndWhite({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static blackpink({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static blackpinkLogo({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static blackpink2({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static bokehStyle({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static captainAmerica({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static chrome({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static cloud({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static clouds({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static color({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static colorfull({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static colorfullGlowing({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static colorfullNeon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static colours({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static deadpool({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static flares({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static futuristic({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static galaxy({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static galaxy2({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glass({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glass2({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glitter({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static glossySilver({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glowEffect({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glowingText({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static graffiti({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static letters({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static lightEffect({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static lightNeon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static logo({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static logoCompany({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static logoCompany2({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static luxury({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static marvel({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static matrix({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static metal({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static multicolor({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static naruto({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonGalayx({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonGlitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static nigeria({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static night({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static pixelGlitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static plasma({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static pornhub({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static purple({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static space({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static sunset({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static thor({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static thunder({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static tiktok({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static typography({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static typographyArt({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static vintage({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class FinanceService {
    static bankCodes({ query, }: {
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static postBankCodes({ query, }: {
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static binlist({ bin, }: {
        bin: string;
    }): CancelablePromise<SuccessResponse>;
    static postBinlist({ bin, }: {
        bin: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateCompoundInterest({ principal, rate, years, monthlyContribution, }: {
        principal: number;
        rate: number;
        years: number;
        monthlyContribution?: number;
    }): CancelablePromise<SuccessResponse>;
    static calculateElectricityCost({ wattage, hoursPerDay, pricePerKwh, }: {
        wattage: number;
        hoursPerDay: number;
        pricePerKwh: number;
    }): CancelablePromise<SuccessResponse>;
    static calculateFuelCost({ distanceKm, efficiencyKmpl, pricePerLiter, }: {
        distanceKm: number;
        efficiencyKmpl: number;
        pricePerLiter: number;
    }): CancelablePromise<SuccessResponse>;
    static calculateLoan({ principal, rate, months, }: {
        principal: number;
        rate: number;
        months: number;
    }): CancelablePromise<SuccessResponse>;
    static calculateMultiDiscount({ price, discounts, }: {
        price: number;
        discounts: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateProfitMargin({ cost, revenue, }: {
        cost: number;
        revenue: number;
    }): CancelablePromise<SuccessResponse>;
    static calculateSplitBill({ bill, people, tipPct, }: {
        bill: number;
        people: number;
        tipPct?: number;
    }): CancelablePromise<SuccessResponse>;
    static calculateTaxDiscount({ price, discountPct, taxPct, }: {
        price: number;
        discountPct?: number;
        taxPct?: number;
    }): CancelablePromise<SuccessResponse>;
    static calculateZakatMaal({ goldPricePerGram, savings, debts, }: {
        goldPricePerGram: number;
        savings: number;
        debts?: number;
    }): CancelablePromise<SuccessResponse>;
    static countryCurrency({ currency, }: {
        currency: string;
    }): CancelablePromise<SuccessResponse>;
    static currency({ from, to, }: {
        from?: string;
        to?: string;
    }): CancelablePromise<SuccessResponse>;
    static currencyCodes(): CancelablePromise<SuccessResponse>;
    static currencyConvert({ amount, from, to, }: {
        amount: number;
        from: string;
        to: string;
    }): CancelablePromise<SuccessResponse>;
    static currencyCurrencies(): CancelablePromise<SuccessResponse>;
    static currencyHistorical({ date, from, }: {
        date: string;
        from?: string;
    }): CancelablePromise<SuccessResponse>;
    static currencyRates({ base, }: {
        base?: string;
    }): CancelablePromise<SuccessResponse>;
    static frankfurterCurrencies(): CancelablePromise<SuccessResponse>;
    static frankfurterHistorical(): CancelablePromise<SuccessResponse>;
    static frankfurterTimeseries(): CancelablePromise<SuccessResponse>;
    static kprCompare({ principal, rate, tenor, }: {
        principal: number;
        rate: number;
        tenor: number;
    }): CancelablePromise<SuccessResponse>;
    static loanSchedule({ principal, ratePercent, months, }: {
        principal: number;
        ratePercent: number;
        months: number;
    }): CancelablePromise<SuccessResponse>;
    static qrisDecode({ qris, }: {
        qris: string;
    }): CancelablePromise<SuccessResponse>;
    static qrisDynamic({ qris, amount, }: {
        qris: string;
        amount: number;
    }): CancelablePromise<SuccessResponse>;
    static qrisImage({ qris, size, }: {
        qris: string;
        size?: number;
    }): CancelablePromise<SuccessResponse>;
    static qrisStatic({ qris, }: {
        qris: string;
    }): CancelablePromise<SuccessResponse>;
    static qrisTip({ qris, type, value, }: {
        qris: string;
        type: 'prompt' | 'fixed' | 'percentage';
        value?: number;
    }): CancelablePromise<SuccessResponse>;
    static qrisValidate({ qris, }: {
        qris: string;
    }): CancelablePromise<SuccessResponse>;
    static wallstreetbets(): CancelablePromise<SuccessResponse>;
}

declare class GamesService {
    static akinator({ action, gameId, answer, theme, childMode, }: {
        action?: 'start' | 'answer' | 'back' | 'reject';
        gameId?: string;
        answer?: string;
        theme?: string;
        childMode?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postAkinator({ action, gameId, answer, theme, childMode, }: {
        action?: 'start' | 'answer' | 'back' | 'reject';
        gameId?: string;
        answer?: string;
        theme?: string;
        childMode?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static aovStalk({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static postAovStalk({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static caklontong(): CancelablePromise<SuccessResponse>;
    static cardsDraw({ deckId, count, }: {
        deckId: string;
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static cardsNew({ count, }: {
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static cheapsharkDeals({ title, }: {
        title: string;
    }): CancelablePromise<SuccessResponse>;
    static cheapsharkGames({ title, }: {
        title: string;
    }): CancelablePromise<SuccessResponse>;
    static checkMl({ id, server, }: {
        id: string;
        server: string;
    }): CancelablePromise<SuccessResponse>;
    static chessStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postChessStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static codmStalk({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static postCodmStalk({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static crafatarAvatar({ uuid, size, redirect, }: {
        uuid: string;
        size?: number;
        redirect?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static crafatarBody({ uuid, size, redirect, }: {
        uuid: string;
        size?: number;
        redirect?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static dotaHeroes(): CancelablePromise<SuccessResponse>;
    static family100(): CancelablePromise<SuccessResponse>;
    static freeGames({ category, platform, }: {
        category?: string;
        platform?: string;
    }): CancelablePromise<SuccessResponse>;
    static freefireStalk({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static postFreefireStalk({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static genshinStalk({ uid, }: {
        uid: string;
    }): CancelablePromise<SuccessResponse>;
    static postGenshinStalk({ uid, }: {
        uid: string;
    }): CancelablePromise<SuccessResponse>;
    static harrypotterHouses({ house, }: {
        house?: string;
    }): CancelablePromise<SuccessResponse>;
    static harrypotterSpells(): CancelablePromise<SuccessResponse>;
    static hsrStalk({ uid, }: {
        uid: string;
    }): CancelablePromise<SuccessResponse>;
    static postHsrStalk({ uid, }: {
        uid: string;
    }): CancelablePromise<SuccessResponse>;
    static lichessStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postLichessStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static marvelCharacters(): CancelablePromise<SuccessResponse>;
    static minecraftStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postMinecraftStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static minecraftBiomes(): CancelablePromise<SuccessResponse>;
    static minecraftMobs(): CancelablePromise<SuccessResponse>;
    static minecraftServerStatus({ host, }: {
        host: string;
    }): CancelablePromise<SuccessResponse>;
    static mlbbStalk({ id, zoneId, }: {
        id: string;
        zoneId?: string;
    }): CancelablePromise<SuccessResponse>;
    static postMlbbStalk({ id, zoneId, }: {
        id: string;
        zoneId?: string;
    }): CancelablePromise<SuccessResponse>;
    static opendotaMatches(): CancelablePromise<SuccessResponse>;
    static opendotaProplayers(): CancelablePromise<SuccessResponse>;
    static opendotaTeams(): CancelablePromise<SuccessResponse>;
    static pokeapiBerry(): CancelablePromise<SuccessResponse>;
    static pokeapiContest(): CancelablePromise<SuccessResponse>;
    static pokeapiEncounter(): CancelablePromise<SuccessResponse>;
    static pokeapiEvolution(): CancelablePromise<SuccessResponse>;
    static pokeapiGeneration(): CancelablePromise<SuccessResponse>;
    static pokeapiItem(): CancelablePromise<SuccessResponse>;
    static pokeapiLocation(): CancelablePromise<SuccessResponse>;
    static pokeapiMachine(): CancelablePromise<SuccessResponse>;
    static pokeapiMove(): CancelablePromise<SuccessResponse>;
    static pokeapiNature(): CancelablePromise<SuccessResponse>;
    static pokeapiPokedex(): CancelablePromise<SuccessResponse>;
    static pokeapiRegion(): CancelablePromise<SuccessResponse>;
    static pokeapiStat(): CancelablePromise<SuccessResponse>;
    static pokeapiType(): CancelablePromise<SuccessResponse>;
    static pokemon({ name, id, }: {
        name?: string;
        id?: number;
    }): CancelablePromise<SuccessResponse>;
    static pokemonAbility({ ability, }: {
        ability: string;
    }): CancelablePromise<SuccessResponse>;
    static pokemonList({ limit, offset, }: {
        limit?: number;
        offset?: number;
    }): CancelablePromise<SuccessResponse>;
    static pokemonMove({ move, }: {
        move: string;
    }): CancelablePromise<SuccessResponse>;
    static pokemonType({ type, }: {
        type: string;
    }): CancelablePromise<SuccessResponse>;
    static robloxGroup({ groupId, }: {
        groupId: string;
    }): CancelablePromise<SuccessResponse>;
    static postRobloxGroup({ groupId, }: {
        groupId: string;
    }): CancelablePromise<SuccessResponse>;
    static robloxStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postRobloxStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static siapakahaku(): CancelablePromise<SuccessResponse>;
    static steamReviews({ appId, }: {
        appId: string;
    }): CancelablePromise<SuccessResponse>;
    static steamStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postSteamStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static steamApp({ appid, }: {
        appid: number;
    }): CancelablePromise<SuccessResponse>;
    static susunkata(): CancelablePromise<SuccessResponse>;
    static tebakbendera(): CancelablePromise<SuccessResponse>;
    static tebakbendera2(): CancelablePromise<SuccessResponse>;
    static tebakgambar(): CancelablePromise<SuccessResponse>;
    static tebakkalimat(): CancelablePromise<SuccessResponse>;
    static tebakkata(): CancelablePromise<SuccessResponse>;
    static tebakkimia(): CancelablePromise<SuccessResponse>;
    static tebaklirik(): CancelablePromise<SuccessResponse>;
    static tebaknegara(): CancelablePromise<SuccessResponse>;
    static tekateki(): CancelablePromise<SuccessResponse>;
    static twitchStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postTwitchStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static zzzStalk({ uid, }: {
        uid: string;
    }): CancelablePromise<SuccessResponse>;
    static postZzzStalk({ uid, }: {
        uid: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class GeographyService {
    static bpomCheck({ nomor, query, }: {
        nomor?: string;
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static bpomCode({ code, }: {
        code?: string;
    }): CancelablePromise<SuccessResponse>;
    static congressBills({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static fbiWanted({ page, }: {
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static fecCandidates({ year, office, }: {
        year?: number;
        office?: string;
    }): CancelablePromise<SuccessResponse>;
    static federalRegister({ perPage, }: {
        perPage?: number;
    }): CancelablePromise<SuccessResponse>;
    static geocodingOpenmeteoElevation(): CancelablePromise<SuccessResponse>;
    static geocodingOpenmeteoGeocoding(): CancelablePromise<SuccessResponse>;
    static geocodingOpenmeteoMarine(): CancelablePromise<SuccessResponse>;
    static geocodingPostcodesIoLookup(): CancelablePromise<SuccessResponse>;
    static geocodingPostcodesIoNearest(): CancelablePromise<SuccessResponse>;
    static geocodingPostcodesIoOutcodes(): CancelablePromise<SuccessResponse>;
    static geolocateIp({ ip, }: {
        ip: string;
    }): CancelablePromise<SuccessResponse>;
    static hargaPangan({ search, }: {
        search?: string;
    }): CancelablePromise<SuccessResponse>;
    static networkLocation({ bssid, }: {
        bssid: string;
    }): CancelablePromise<SuccessResponse>;
    static npwpParser({ npwp, }: {
        npwp: string;
    }): CancelablePromise<SuccessResponse>;
    static osmSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static patentsSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static postcodesLookup({ postcode, }: {
        postcode: string;
    }): CancelablePromise<SuccessResponse>;
    static postcodesRandom(): CancelablePromise<SuccessResponse>;
    static sunTimes({ lat, lng, }: {
        lat: number;
        lng: number;
    }): CancelablePromise<SuccessResponse>;
    static zippopotamus({ country, zip, }: {
        country: string;
        zip: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class HealthService {
    static anatomySystems({ system, }: {
        system?: string;
    }): CancelablePromise<SuccessResponse>;
    static bmi({ weight, height, }: {
        weight: number;
        height: number;
    }): CancelablePromise<SuccessResponse>;
    static bmr({ weight, height, age, gender, }: {
        weight: number;
        height: number;
        age: number;
        gender: string;
    }): CancelablePromise<SuccessResponse>;
    static breweries({ city, }: {
        city: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateRecipeScale({ originalServings, desiredServings, amounts, }: {
        originalServings: number;
        desiredServings: number;
        amounts: string;
    }): CancelablePromise<SuccessResponse>;
    static clinicalTrials({ query, limit, }: {
        query: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static cocktailIngredient({ ingredient, }: {
        ingredient: string;
    }): CancelablePromise<SuccessResponse>;
    static cocktailSearch({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static coffee(): CancelablePromise<SuccessResponse>;
    static covid(): CancelablePromise<SuccessResponse>;
    static covidAll(): CancelablePromise<SuccessResponse>;
    static covidCountry({ country, }: {
        country: string;
    }): CancelablePromise<SuccessResponse>;
    static drugLabel({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static food({ barcode, }: {
        barcode: string;
    }): CancelablePromise<SuccessResponse>;
    static foodCocktailRandom(): CancelablePromise<SuccessResponse>;
    static foodDrinkOpenbrewerydbRandom(): CancelablePromise<SuccessResponse>;
    static foodDrinkOpenbrewerydbSearch(): CancelablePromise<SuccessResponse>;
    static foodMealRandom(): CancelablePromise<SuccessResponse>;
    static foodNutrition({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static foodSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static foodVegan(): CancelablePromise<SuccessResponse>;
    static fruit({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static fruits(): CancelablePromise<SuccessResponse>;
    static hydration({ weightKg, activityLevel, }: {
        weightKg: number;
        activityLevel?: 'low' | 'medium' | 'high';
    }): CancelablePromise<SuccessResponse>;
    static idealWeight({ height, age, }: {
        height: number;
        age: number;
    }): CancelablePromise<SuccessResponse>;
    static mealAreas({ area, }: {
        area: string;
    }): CancelablePromise<SuccessResponse>;
    static mealCategories(): CancelablePromise<SuccessResponse>;
    static mealCategory({ category, }: {
        category: string;
    }): CancelablePromise<SuccessResponse>;
    static mealLookup({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static openfdaDeviceEvents(): CancelablePromise<SuccessResponse>;
    static openfdaDrugEvents(): CancelablePromise<SuccessResponse>;
    static openfdaDrugLabels(): CancelablePromise<SuccessResponse>;
    static openfdaDrugNdc(): CancelablePromise<SuccessResponse>;
    static openfdaFoodEnforcement(): CancelablePromise<SuccessResponse>;
    static ovulation({ hpht, cycle, }: {
        hpht: string;
        cycle?: number;
    }): CancelablePromise<SuccessResponse>;
    static ponderalIndex({ weight, height, }: {
        weight: number;
        height: number;
    }): CancelablePromise<SuccessResponse>;
    static sleepCycle({ wakeUpTime, }: {
        wakeUpTime: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class MediaService {
    static bible({ ref, translation, }: {
        ref: string;
        translation?: 'kjv' | 'web' | 'clementine' | 'almeida' | 'rccv';
    }): CancelablePromise<SuccessResponse>;
    static bibleTranslations(): CancelablePromise<SuccessResponse>;
    static booksSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static gutenbergSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static openlibraryBook({ key, }: {
        key: string;
    }): CancelablePromise<SuccessResponse>;
    static openlibrarySearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static openlibrarySubjects({ subject, }: {
        subject: string;
    }): CancelablePromise<SuccessResponse>;
    static poetryAuthors(): CancelablePromise<SuccessResponse>;
    static poetryRandom(): CancelablePromise<SuccessResponse>;
    static poetrySearch({ author, title, }: {
        author?: string;
        title?: string;
    }): CancelablePromise<SuccessResponse>;
    static quranAyah({ ref, edition, }: {
        ref: string;
        edition?: string;
    }): CancelablePromise<SuccessResponse>;
    static quranSurah({ number, edition, }: {
        number: number;
        edition?: string;
    }): CancelablePromise<SuccessResponse>;
    static quranSurahs(): CancelablePromise<SuccessResponse>;
}

declare class MusicService {
    static genre(): CancelablePromise<SuccessResponse>;
    static itunesLookup({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static itunesSearch({ term, entity, limit, }: {
        term: string;
        entity?: 'song' | 'podcast' | 'movie' | 'audiobook' | 'software';
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static lyrics({ artist, title, }: {
        artist: string;
        title: string;
    }): CancelablePromise<SuccessResponse>;
    static musicbrainzArea({ query, }: {
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static musicbrainzArtist({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static musicbrainzLabel({ query, }: {
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static musicbrainzRecording({ query, }: {
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static musicbrainzRelease({ query, }: {
        query?: string;
    }): CancelablePromise<SuccessResponse>;
    static radioSearch({ name, limit, }: {
        name: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static rannd({ action, query, videoId, artist, }: {
        action?: 'search' | 'stream' | 'lyrics';
        query?: string;
        videoId?: string;
        artist?: string;
    }): CancelablePromise<SuccessResponse>;
    static postRannd({ action, query, videoId, artist, }: {
        action?: 'search' | 'stream' | 'lyrics';
        query?: string;
        videoId?: string;
        artist?: string;
    }): CancelablePromise<SuccessResponse>;
    static soundcloudStream({ query, limit, }: {
        query: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static postSoundcloudStream({ query, limit, }: {
        query: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static spotifyPartner({ action, query, url, id, limit, }: {
        action?: 'search' | 'track' | 'album' | 'playlist' | 'download';
        query?: string;
        url?: string;
        id?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static postSpotifyPartner({ action, query, url, id, limit, }: {
        action?: 'search' | 'track' | 'album' | 'playlist' | 'download';
        query?: string;
        url?: string;
        id?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static spotifyInfo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postSpotifyInfo({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static ytmusic({ query, filter, hl, gl, }: {
        query: string;
        filter?: 'all' | 'songs' | 'videos' | 'albums' | 'artists' | 'playlists';
        hl?: string;
        gl?: string;
    }): CancelablePromise<SuccessResponse>;
    static postYtmusic({ query, filter, hl, gl, }: {
        query: string;
        filter?: 'all' | 'songs' | 'videos' | 'albums' | 'artists' | 'playlists';
        hl?: string;
        gl?: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class NewsService {
    static cnnNews({ action, category, url, }: {
        action?: 'home' | 'category' | 'detail';
        category?: string;
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static detikNews(): CancelablePromise<SuccessResponse>;
    static gempa(): CancelablePromise<SuccessResponse>;
    static hackernews({ type, limit, }: {
        type?: 'top' | 'new' | 'ask' | 'show' | 'job';
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static hackernewsItem({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static hackernewsUser({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static international({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static kompasDetail({ guid, }: {
        guid: string;
    }): CancelablePromise<SuccessResponse>;
    static kompasLatest({ page, limit, }: {
        page?: number;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static kompasRelated({ url, limit, }: {
        url: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static magma({ action, code, page, }: {
        action?: 'latest' | 'status' | 'catalog';
        code?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static postMagma({ action, code, page, }: {
        action?: 'latest' | 'status' | 'catalog';
        code?: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static prakiraanCuaca({ city, }: {
        city: string;
    }): CancelablePromise<SuccessResponse>;
    static search({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static spaceflightNews({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
}

declare class OtherService {
    static arxivSearch({ query, limit, }: {
        query: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static bcvc({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static citybikes(): CancelablePromise<SuccessResponse>;
    static cleanurl({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static cryptoBinancePrice({ symbol, }: {
        symbol?: string;
    }): CancelablePromise<SuccessResponse>;
    static cryptoCoinlore({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static cryptoGeminiPrice({ symbol, }: {
        symbol?: string;
    }): CancelablePromise<SuccessResponse>;
    static fearGreed({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static postFearGreed({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static huggingfaceStalk({ model, }: {
        model: string;
    }): CancelablePromise<SuccessResponse>;
    static postHuggingfaceStalk({ model, }: {
        model: string;
    }): CancelablePromise<SuccessResponse>;
    static kodepos({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static postKodepos({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static nhtsaModels({ make, }: {
        make: string;
    }): CancelablePromise<SuccessResponse>;
    static remoteok(): CancelablePromise<SuccessResponse>;
    static synonyms({ word, }: {
        word: string;
    }): CancelablePromise<SuccessResponse>;
    static tinyurl({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static vgd({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static wiktionaryDefine({ word, }: {
        word: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class PhotofuniaService {
    static airline({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static postAirline({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static arrowsigns({ text1, text2, }: {
        text1: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postArrowsigns({ text1, text2, }: {
        text1: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static balloon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBalloon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static beachsign({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBeachsign({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static bloodwriting({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBloodwriting({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static bracelet({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBracelet({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static christmastlist({ lst, text, text2, text3, text4, }: {
        lst: string;
        text: string;
        text2: string;
        text3: string;
        text4: string;
    }): CancelablePromise<SuccessResponse>;
    static postChristmastlist({ lst, text, text2, text3, text4, }: {
        lst: string;
        text: string;
        text2: string;
        text3: string;
        text4: string;
    }): CancelablePromise<SuccessResponse>;
    static christmastwriting({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postChristmastwriting({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static cinematicket({ text1, text2, }: {
        text1: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postCinematicket({ text1, text2, }: {
        text1: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static einstein({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postEinstein({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static emdroidery({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postEmdroidery({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static foggywindow({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postFoggywindow({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static footballplayer({ text, number, }: {
        text: string;
        number: string;
    }): CancelablePromise<SuccessResponse>;
    static postFootballplayer({ text, number, }: {
        text: string;
        number: string;
    }): CancelablePromise<SuccessResponse>;
    static fortunecookie({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postFortunecookie({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static gates({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGates({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static ledroadlight({ text, sign, }: {
        text: string;
        sign: string;
    }): CancelablePromise<SuccessResponse>;
    static postLedroadlight({ text, sign, }: {
        text: string;
        sign: string;
    }): CancelablePromise<SuccessResponse>;
    static lifebuoy({ text1, text2, }: {
        text1: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postLifebuoy({ text1, text2, }: {
        text1: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static lightgraffiti({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postLightgraffiti({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonsign({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeonsign({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonwriting({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeonwriting({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static nightmare({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNightmare({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static sandwriting({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSandwriting({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static snowsign({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSnowsign({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static soupletters({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSoupletters({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static streetsign({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postStreetsign({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static surfingboard({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postSurfingboard({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static typewrite({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postTypewrite({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static watercolour({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postWatercolour({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static waterwriting({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postWaterwriting({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static yacht({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postYacht({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class PrimbonService {
    static apakah({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static arahRejeki({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static artiMimpi({ mimpi, }: {
        mimpi: string;
    }): CancelablePromise<SuccessResponse>;
    static artiNama({ nama, }: {
        nama: string;
    }): CancelablePromise<SuccessResponse>;
    static artinama({ nama, }: {
        nama: string;
    }): CancelablePromise<SuccessResponse>;
    static postArtinama({ nama, }: {
        nama: string;
    }): CancelablePromise<SuccessResponse>;
    static bisakah({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static cekgender({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static cekkhodam(): CancelablePromise<SuccessResponse>;
    static cekmati({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static ceknegara({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static ceksifat({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static hariBaik({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static hariNaga({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static hariSangar({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static hariSial({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static kapankah({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static kerangajaib({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static nasib({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static nomerHoki({ nomer, }: {
        nomer: string;
    }): CancelablePromise<SuccessResponse>;
    static pekerjaan({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static penyakit({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static pernikahan({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static ramalanCinta({ nama, tanggal, bulan, tahun, nama2, tanggal2, bulan2, tahun2, }: {
        nama: string;
        tanggal: string;
        bulan: string;
        tahun: string;
        nama2: string;
        tanggal2: string;
        bulan2: string;
        tahun2: string;
    }): CancelablePromise<SuccessResponse>;
    static ramalanJodoh({ nama, tanggal, bulan, tahun, nama2, tanggal2, bulan2, tahun2, }: {
        nama: string;
        tanggal: string;
        bulan: string;
        tahun: string;
        nama2: string;
        tanggal2: string;
        bulan2: string;
        tahun2: string;
    }): CancelablePromise<SuccessResponse>;
    static ramalanJodohBali({ nama, tanggal, bulan, tahun, nama2, tanggal2, bulan2, tahun2, }: {
        nama: string;
        tanggal: string;
        bulan: string;
        tahun: string;
        nama2: string;
        tanggal2: string;
        bulan2: string;
        tahun2: string;
    }): CancelablePromise<SuccessResponse>;
    static rejeki({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static shio({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static sifatUsaha({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static suamiIstri({ nama, tanggal, bulan, tahun, nama2, tanggal2, bulan2, tahun2, }: {
        nama: string;
        tanggal: string;
        bulan: string;
        tahun: string;
        nama2: string;
        tanggal2: string;
        bulan2: string;
        tahun2: string;
    }): CancelablePromise<SuccessResponse>;
    static tafsirmimpi({ mimpi, }: {
        mimpi: string;
    }): CancelablePromise<SuccessResponse>;
    static postTafsirmimpi({ mimpi, }: {
        mimpi: string;
    }): CancelablePromise<SuccessResponse>;
    static tarot({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
    static weton({ tanggal, bulan, tahun, }: {
        tanggal: string;
        bulan: string;
        tahun: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class RandomService {
    static alpaca(): CancelablePromise<SuccessResponse>;
    static ass(): CancelablePromise<SuccessResponse>;
    static bijak(): CancelablePromise<SuccessResponse>;
    static bird(): CancelablePromise<SuccessResponse>;
    static bucin(): CancelablePromise<SuccessResponse>;
    static cat(): CancelablePromise<SuccessResponse>;
    static cat2(): CancelablePromise<SuccessResponse>;
    static color(): CancelablePromise<SuccessResponse>;
    static colorBlind(): CancelablePromise<SuccessResponse>;
    static coupel(): CancelablePromise<SuccessResponse>;
    static dare(): CancelablePromise<SuccessResponse>;
    static dog(): CancelablePromise<SuccessResponse>;
    static ecchi(): CancelablePromise<SuccessResponse>;
    static ero(): CancelablePromise<SuccessResponse>;
    static fish(): CancelablePromise<SuccessResponse>;
    static fox(): CancelablePromise<SuccessResponse>;
    static hentai(): CancelablePromise<SuccessResponse>;
    static loli(): CancelablePromise<SuccessResponse>;
    static maid({ type, }: {
        type?: 'sfw' | 'nsfw';
    }): CancelablePromise<SuccessResponse>;
    static milf(): CancelablePromise<SuccessResponse>;
    static motivasi(): CancelablePromise<SuccessResponse>;
    static neko({ type, }: {
        type?: 'sfw' | 'nsfw';
    }): CancelablePromise<SuccessResponse>;
    static oral(): CancelablePromise<SuccessResponse>;
    static paizuri(): CancelablePromise<SuccessResponse>;
    static quotes(): CancelablePromise<SuccessResponse>;
    static renungan(): CancelablePromise<SuccessResponse>;
    static truth(): CancelablePromise<SuccessResponse>;
    static waifu({ type, }: {
        type?: 'sfw' | 'nsfw';
    }): CancelablePromise<SuccessResponse>;
    static words({ count, }: {
        count?: number;
    }): CancelablePromise<SuccessResponse>;
}

declare class ReligionService {
    static asmaulHusna(): CancelablePromise<SuccessResponse>;
    static bibleBooks(): CancelablePromise<SuccessResponse>;
    static bibleVerse({ reference, }: {
        reference: string;
    }): CancelablePromise<SuccessResponse>;
    static calendarHijri(): CancelablePromise<SuccessResponse>;
    static doaHarian(): CancelablePromise<SuccessResponse>;
    static hadithRandom(): CancelablePromise<SuccessResponse>;
    static haditsBykitab({ kitab, number, }: {
        kitab: 'bukhari' | 'muslim' | 'nasai' | 'abu_dawud' | 'tirmidzi' | 'ibnu_majah' | 'malik' | 'ahmad' | 'darimi';
        number?: number;
    }): CancelablePromise<SuccessResponse>;
    static jadwalSholat({ city, }: {
        city: string;
    }): CancelablePromise<SuccessResponse>;
    static jadwalShalat({ kota, latitude, longitude, }: {
        kota?: string;
        latitude?: number;
        longitude?: number;
    }): CancelablePromise<SuccessResponse>;
    static kisahNabi(): CancelablePromise<SuccessResponse>;
    static prayerTimes({ city, country, }: {
        city: string;
        country: string;
    }): CancelablePromise<SuccessResponse>;
    static quran({ number, }: {
        number: number;
    }): CancelablePromise<SuccessResponse>;
    static quranAudio({ surah, ayah, }: {
        surah: number;
        ayah: number;
    }): CancelablePromise<SuccessResponse>;
    static quranMp3({ number, }: {
        number: number;
    }): CancelablePromise<SuccessResponse>;
    static quranSearch({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static scriptureRandom(): CancelablePromise<SuccessResponse>;
    static tahlil(): CancelablePromise<SuccessResponse>;
}

declare class SearchService {
    static an1Apk({ query, url, }: {
        query?: string;
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static postAn1Apk({ query, url, }: {
        query?: string;
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static anime({ query, url, }: {
        query?: string;
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static animeCharacter({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static anime2({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static anime3({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static appleMusic({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static aptoid({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static bilibili({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static bing({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static bingImage({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static bingVideo({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static capcut({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static dafont({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static dafontDetail({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static danbooru({ tags, }: {
        tags: string;
    }): CancelablePromise<SuccessResponse>;
    static douyin({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static dramaboxSearch({ q, lang, }: {
        q: string;
        lang?: string;
    }): CancelablePromise<SuccessResponse>;
    static postDramaboxSearch({ q, lang, }: {
        q: string;
        lang?: string;
    }): CancelablePromise<SuccessResponse>;
    static dramawave({ action, query, id, epsid, }: {
        action: 'homepage' | 'search' | 'detail' | 'stream';
        query?: string;
        id?: string;
        epsid?: string;
    }): CancelablePromise<SuccessResponse>;
    static postDramawave({ action, query, id, epsid, }: {
        action: 'homepage' | 'search' | 'detail' | 'stream';
        query?: string;
        id?: string;
        epsid?: string;
    }): CancelablePromise<SuccessResponse>;
    static duckduckgo({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static geniusMusic({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static giphyChannels({ q, limit, offset, }: {
        q: string;
        limit?: number;
        offset?: number;
    }): CancelablePromise<SuccessResponse>;
    static giphyDetail({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static giphyStickers({ q, limit, offset, rating, }: {
        q: string;
        limit?: number;
        offset?: number;
        rating?: 'g' | 'pg' | 'pg-13' | 'r';
    }): CancelablePromise<SuccessResponse>;
    static giphyStickersTrending({ limit, offset, rating, }: {
        limit?: number;
        offset?: number;
        rating?: 'g' | 'pg' | 'pg-13' | 'r';
    }): CancelablePromise<SuccessResponse>;
    static giphyTrendingSearches(): CancelablePromise<SuccessResponse>;
    static github({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static githubCode({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static githubRepo({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static google({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static googleCse({ query, engine, num, start, }: {
        query: string;
        engine?: string;
        num?: number;
        start?: number;
    }): CancelablePromise<SuccessResponse>;
    static postGoogleCse({ query, engine, num, start, }: {
        query: string;
        engine?: string;
        num?: number;
        start?: number;
    }): CancelablePromise<SuccessResponse>;
    static googleScholar({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static gsi({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static kemono({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static lahelu({ query, page, }: {
        query: string;
        page?: string;
    }): CancelablePromise<SuccessResponse>;
    static laheluDownloader({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postLaheluDownloader({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static laheluSearch({ query, page, }: {
        query: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static postLaheluSearch({ query, page, }: {
        query: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static mahasiswa({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static mcpedl({ action, slug, size, from, }: {
        action?: 'latest' | 'detail';
        slug?: string;
        size?: number;
        from?: number;
    }): CancelablePromise<SuccessResponse>;
    static postMcpedl({ action, slug, size, from, }: {
        action?: 'latest' | 'detail';
        slug?: string;
        size?: number;
        from?: number;
    }): CancelablePromise<SuccessResponse>;
    static meloboom({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static nekopoi({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static nekopoiGenre({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static nekopoiLatest(): CancelablePromise<SuccessResponse>;
    static nekopoiType({ type, letter, page, }: {
        type: string;
        letter: string;
        page?: string;
    }): CancelablePromise<SuccessResponse>;
    static nhentai({ query, popular, }: {
        query?: string;
        popular?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static nhentai2({ query, popular, }: {
        query?: string;
        popular?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static nontondrama({ action, query, slug, }: {
        action?: 'home' | 'latest' | 'ongoing' | 'popular' | 'search' | 'detail';
        query?: string;
        slug?: string;
    }): CancelablePromise<SuccessResponse>;
    static npm({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static picsurf({ action, url, }: {
        action?: 'shorten' | 'resolve' | 'upload';
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static postPicsurf({ action, url, }: {
        action?: 'shorten' | 'resolve' | 'upload';
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static pinterest({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static pinterestLens({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postPinterestLens({ requestBody, }: {
        requestBody: {
            url: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static pinterestSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static pixabay({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static pixiv({ query, page, }: {
        query: string;
        page?: string;
    }): CancelablePromise<SuccessResponse>;
    static pixivTag({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static playstore({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static reddit({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static resepkoki({ query, url, }: {
        query?: string;
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static postResepkoki({ query, url, }: {
        query?: string;
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static rule34Video({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static rule34VideoDl({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static seegore({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static sendthesong({ name, page, }: {
        name: string;
        page?: number;
    }): CancelablePromise<SuccessResponse>;
    static sfile({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static soundcloud({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static soundcloud2({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static spotify({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static spotifyAlbum({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static spotifySearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static spotify2({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static postSpotify2({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static sticker({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static tenor({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static tiktok({ query, type, }: {
        query: string;
        type?: string;
    }): CancelablePromise<SuccessResponse>;
    static tineye({ url, page, sort, order, }: {
        url: string;
        page?: number;
        sort?: string;
        order?: string;
    }): CancelablePromise<SuccessResponse>;
    static postTineye({ url, page, sort, order, }: {
        url: string;
        page?: number;
        sort?: string;
        order?: string;
    }): CancelablePromise<SuccessResponse>;
    static unfilm({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static unfilmDetail({ type, id, season, episode, }: {
        type: string;
        id: string;
        season?: number;
        episode?: number;
    }): CancelablePromise<SuccessResponse>;
    static unfilmTrending(): CancelablePromise<SuccessResponse>;
    static vidbox({ query, limit, season, episode, }: {
        query: string;
        limit?: number;
        season?: number;
        episode?: number;
    }): CancelablePromise<SuccessResponse>;
    static postVidbox({ query, limit, season, episode, }: {
        query: string;
        limit?: number;
        season?: number;
        episode?: number;
    }): CancelablePromise<SuccessResponse>;
    static viu({ action, query, id, epsid, quality, }: {
        action: 'homepage' | 'search' | 'detail' | 'stream';
        query?: string;
        id?: string;
        epsid?: string;
        quality?: string;
    }): CancelablePromise<SuccessResponse>;
    static postViu({ action, query, id, epsid, quality, }: {
        action: 'homepage' | 'search' | 'detail' | 'stream';
        query?: string;
        id?: string;
        epsid?: string;
        quality?: string;
    }): CancelablePromise<SuccessResponse>;
    static wallpaper({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static wikipedia({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static yahooImage({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static youtube({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static youtubeSuggestion({ query, }: {
        query: string;
    }): CancelablePromise<SuccessResponse>;
    static ytmusicSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class SocialService {
    static affirmation(): CancelablePromise<SuccessResponse>;
    static architectureInfo({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static blueskyStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postBlueskyStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateWeton({ date, }: {
        date: string;
    }): CancelablePromise<SuccessResponse>;
    static postCalculateWeton({ date, }: {
        date: string;
    }): CancelablePromise<SuccessResponse>;
    static countriesAll(): CancelablePromise<SuccessResponse>;
    static countriesRegion({ region, }: {
        region: string;
    }): CancelablePromise<SuccessResponse>;
    static countryCapital({ capital, }: {
        capital: string;
    }): CancelablePromise<SuccessResponse>;
    static countryFlag({ code, }: {
        code: string;
    }): CancelablePromise<SuccessResponse>;
    static countryInfo({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static countryLanguage({ language, }: {
        language: string;
    }): CancelablePromise<SuccessResponse>;
    static facebookStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postFacebookStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static horoscope({ sign, day, }: {
        sign: string;
        day?: string;
    }): CancelablePromise<SuccessResponse>;
    static instagramStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postInstagramStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static lotrBooks(): CancelablePromise<SuccessResponse>;
    static motivationalQuotes(): CancelablePromise<SuccessResponse>;
    static museumOpenAccess({ id, }: {
        id: number;
    }): CancelablePromise<SuccessResponse>;
    static museumSearch({ q, limit, }: {
        q: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static opencollective({ slug, }: {
        slug: string;
    }): CancelablePromise<SuccessResponse>;
    static pinterestStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postPinterestStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static quoteToday(): CancelablePromise<SuccessResponse>;
    static redditStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postRedditStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static tarotRandom({ n, }: {
        n?: number;
    }): CancelablePromise<SuccessResponse>;
    static telegramStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postTelegramStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static threadsStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postThreadsStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static tiktokStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postTiktokStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static twitterStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postTwitterStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static unescoHeritage(): CancelablePromise<SuccessResponse>;
    static xStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postXStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static youtubeStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postYoutubeStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class SportsService {
    static eventsNext({ leagueId, }: {
        leagueId?: number;
    }): CancelablePromise<SuccessResponse>;
    static f1Drivers(): CancelablePromise<SuccessResponse>;
    static f1ResultsLast(): CancelablePromise<SuccessResponse>;
    static f1Standings(): CancelablePromise<SuccessResponse>;
    static footballLeagues(): CancelablePromise<SuccessResponse>;
    static team({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class TextService {
    static analysisDatamuseAdjectives(): CancelablePromise<SuccessResponse>;
    static analysisDatamuseAntonyms(): CancelablePromise<SuccessResponse>;
    static analysisDatamuseSoundsLike(): CancelablePromise<SuccessResponse>;
    static analysisDatamuseSynonyms(): CancelablePromise<SuccessResponse>;
    static datamuse({ ml, sl, relRhy, }: {
        ml?: string;
        sl?: string;
        relRhy?: string;
    }): CancelablePromise<SuccessResponse>;
    static distance({ str1, str2, }: {
        str1: string;
        str2: string;
    }): CancelablePromise<SuccessResponse>;
    static jaccardSimilarity({ text1, text2, }: {
        text1: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static languageDetect({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static languagesCodes(): CancelablePromise<SuccessResponse>;
    static languagesWorld(): CancelablePromise<SuccessResponse>;
    static sandiPramuka({ text, sandi, }: {
        text: string;
        sandi: 'an' | 'az' | 'angka';
    }): CancelablePromise<SuccessResponse>;
    static postSandiPramuka({ text, sandi, }: {
        text: string;
        sandi: 'an' | 'az' | 'angka';
    }): CancelablePromise<SuccessResponse>;
    static translate({ text, from, to, }: {
        text: string;
        from: string;
        to: string;
    }): CancelablePromise<SuccessResponse>;
    static zalgo({ text, intensity, trend, }: {
        text: string;
        intensity?: number;
        trend?: 'uniform' | 'worsen' | 'recover';
    }): CancelablePromise<SuccessResponse>;
    static postZalgo({ text, intensity, trend, }: {
        text: string;
        intensity?: number;
        trend?: 'uniform' | 'worsen' | 'recover';
    }): CancelablePromise<SuccessResponse>;
}

declare class TextproService {
    static({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static post1917({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static dGlowingBlue({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static post3DGlowingBlue({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static dNeonBlue({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static post3DNeonBlue({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static dchristmas({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static post3Dchristmas({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static dglowingneo({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static post3Dglowingneo({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static dneonlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static post3Dneonlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static dstone({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static post3Dstone({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static advanceGlow({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postAdvanceGlow({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static ancient({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postAncient({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static arcane({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postArcane({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static avengers({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postAvengers({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static berry({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBerry({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static bigSale({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postBigSale({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static biscuit({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBiscuit({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static blackpink({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBlackpink({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static blackpinkAlbum({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postBlackpinkAlbum({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static blackpinkneon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBlackpinkneon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static blood({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBlood({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static bloodglas({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBloodglas({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static bokeh({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBokeh({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static brokenglass({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postBrokenglass({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static candy({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postCandy({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static captainAmerica({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postCaptainAmerica({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static chocolate({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postChocolate({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static christmas({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postChristmas({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static chromeLuxury({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postChromeLuxury({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static cinematicHorror({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postCinematicHorror({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static circuit({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postCircuit({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static cloud({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postCloud({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static darkgold({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postDarkgold({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static deadpool({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeadpool({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static deepsea({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postDeepsea({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static demon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postDemon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static discovery({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postDiscovery({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static dropwater({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postDropwater({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static fiction({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postFiction({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static firework({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postFirework({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static fruitjuice({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postFruitjuice({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGlitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glitch2({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postGlitch2({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static glowingneonlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGlowingneonlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static glue({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGlue({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static goldGlitter({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGoldGlitter({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static goldRose({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGoldRose({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static golden({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGolden({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static gradienneon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGradienneon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static graffitibike({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGraffitibike({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static greenNeon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postGreenNeon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static hallowen({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postHallowen({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static harrypotter({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postHarrypotter({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static hellfire({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postHellfire({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static honey({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postHoney({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static ice({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postIce({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static impressiveglitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postImpressiveglitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static joker({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postJoker({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static lava({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postLava({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static leaves({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postLeaves({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static magma({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMagma({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static marvel({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postMarvel({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static marverMetal({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postMarverMetal({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static matrix({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMatrix({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static metalGalaxy({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalGalaxy({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static metalGold({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalGold({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static metalOnline({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalOnline({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static metalRose({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalRose({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static metalRusted({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalRusted({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static metalSilver({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalSilver({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static metalic({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalic({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static metalicCold({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalicCold({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static metalicGlossy({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalicGlossy({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static metalicGrunge({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalicGrunge({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static metalicLuxury({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalicLuxury({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static metalicShiny({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetalicShiny({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static multicolor({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postMulticolor({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonBlackpink({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeonBlackpink({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonReflected({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeonReflected({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonbrickwall({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeonbrickwall({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neondefil({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeondefil({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neondevil({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeondevil({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonfuturistic({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeonfuturistic({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neongalaxy({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeongalaxy({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonglitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeonglitch({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static neonlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postNeonlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static papercut({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postPapercut({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static pencil({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postPencil({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static pornhub({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postPornhub({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static rainbow({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postRainbow({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static realburning({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postRealburning({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static retro({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postRetro({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static rock({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postRock({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static sand({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSand({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static scaryHalloween({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postScaryHalloween({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static scifi({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postScifi({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static skeleton({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSkeleton({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static slicedlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSlicedlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static snow({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSnow({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static space({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postSpace({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static sparklechristmas({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSparklechristmas({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static spooky({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSpooky({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static strawberry({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postStrawberry({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static summerneon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSummerneon({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static sunsetlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postSunsetlight({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static thor({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postThor({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static thunder({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postThunder({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static tiktok({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postTiktok({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static toxic({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postToxic({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static transformer({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postTransformer({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static underwater({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postUnderwater({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static vintageLight({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static postVintageLight({ text, text2, }: {
        text: string;
        text2: string;
    }): CancelablePromise<SuccessResponse>;
    static watercolor({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postWatercolor({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static waterpipe({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postWaterpipe({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static whiteGold({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postWhiteGold({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static wicker({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postWicker({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static wood({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postWood({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class ToolsService {
    static fa({ secret, }: {
        secret: string;
    }): CancelablePromise<SuccessResponse>;
    static post2Fa({ secret, }: {
        secret: string;
    }): CancelablePromise<SuccessResponse>;
    static faGenerate({ account, issuer, }: {
        account?: string;
        issuer?: string;
    }): CancelablePromise<SuccessResponse>;
    static post2FaGenerate({ account, issuer, }: {
        account?: string;
        issuer?: string;
    }): CancelablePromise<SuccessResponse>;
    static aiInspect({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static barcode({ data, type, }: {
        data: string;
        type?: string;
    }): CancelablePromise<SuccessResponse>;
    static base64({ text, action, }: {
        text: string;
        action?: string;
    }): CancelablePromise<SuccessResponse>;
    static postBase64({ text, action, }: {
        text: string;
        action?: string;
    }): CancelablePromise<SuccessResponse>;
    static binary2Text({ biner, }: {
        biner: string;
    }): CancelablePromise<SuccessResponse>;
    static blur({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postBlur({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static breachesList({ domain, }: {
        domain?: string;
    }): CancelablePromise<SuccessResponse>;
    static buffer2Text({ buffer, }: {
        buffer: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateAge({ birthdate, }: {
        birthdate: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateBusinessDays({ start, end, }: {
        start: string;
        end: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateCountdown({ date, }: {
        date: string;
    }): CancelablePromise<SuccessResponse>;
    static calculateDistance({ lat1, lon1, lat2, lon2, }: {
        lat1: number;
        lon1: number;
        lat2: number;
        lon2: number;
    }): CancelablePromise<SuccessResponse>;
    static calculateWpm({ characters, seconds, }: {
        characters: number;
        seconds: number;
    }): CancelablePromise<SuccessResponse>;
    static chatgptDetector({ text, language, }: {
        text: string;
        language?: string;
    }): CancelablePromise<SuccessResponse>;
    static convertBase({ value, from, to, }: {
        value: string;
        from: number;
        to: number;
    }): CancelablePromise<SuccessResponse>;
    static convertBinary({ value, from, to, }: {
        value: string;
        from: string;
        to: string;
    }): CancelablePromise<SuccessResponse>;
    static convertBraille({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static convertCsvToJson({ csv, }: {
        csv: string;
    }): CancelablePromise<SuccessResponse>;
    static convertMorseCode({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static convertNatoAlphabet({ word, }: {
        word: string;
    }): CancelablePromise<SuccessResponse>;
    static convertRoman({ value, }: {
        value: string;
    }): CancelablePromise<SuccessResponse>;
    static convertShoeSize({ size, system, }: {
        size: number;
        system: 'US' | 'UK' | 'EU' | 'JP';
    }): CancelablePromise<SuccessResponse>;
    static convertTextHex({ data, action, }: {
        data: string;
        action?: 'encode' | 'decode';
    }): CancelablePromise<SuccessResponse>;
    static convertUnit({ value, from, to, }: {
        value: number;
        from: string;
        to: string;
    }): CancelablePromise<SuccessResponse>;
    static cryptoVigenere({ text, key, decrypt, }: {
        text: string;
        key: string;
        decrypt?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postCryptoVigenere({ text, key, decrypt, }: {
        text: string;
        key: string;
        decrypt?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static cuaca({ city, }: {
        city: string;
    }): CancelablePromise<SuccessResponse>;
    static customQr({ data, logo, }: {
        data: string;
        logo: string;
    }): CancelablePromise<SuccessResponse>;
    static postCustomQr({ data, logo, }: {
        data: string;
        logo: string;
    }): CancelablePromise<SuccessResponse>;
    static cveLatest({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static decryptText({ text, key, }: {
        text: string;
        key: string;
    }): CancelablePromise<SuccessResponse>;
    static disposableEmail({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static postDisposableEmail({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static dnsLookup({ domain, type, }: {
        domain: string;
        type?: string;
    }): CancelablePromise<SuccessResponse>;
    static postDnsLookup({ domain, type, }: {
        domain: string;
        type?: string;
    }): CancelablePromise<SuccessResponse>;
    static domaininfo({ domain, }: {
        domain: string;
    }): CancelablePromise<SuccessResponse>;
    static postDomaininfo({ domain, }: {
        domain: string;
    }): CancelablePromise<SuccessResponse>;
    static emailValidate({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static emojimix({ emoji1, emoji2, }: {
        emoji1: string;
        emoji2?: string;
    }): CancelablePromise<SuccessResponse>;
    static postEmojimix({ emoji1, emoji2, }: {
        emoji1: string;
        emoji2?: string;
    }): CancelablePromise<SuccessResponse>;
    static encodeJsfuck({ code, requestBody, }: {
        code?: string;
        requestBody?: {
            code: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static encryptText({ text, key, }: {
        text: string;
        key: string;
    }): CancelablePromise<SuccessResponse>;
    static externalContent({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static externalContent2({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static externalContent3({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static facedetector({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static generateMathCaptcha({ difficulty, }: {
        difficulty?: string;
    }): CancelablePromise<SuccessResponse>;
    static generatorEmail({ action, email, id, }: {
        action?: 'new' | 'inbox' | 'read';
        email?: string;
        id?: string;
    }): CancelablePromise<SuccessResponse>;
    static postGeneratorEmail({ action, email, id, }: {
        action?: 'new' | 'inbox' | 'read';
        email?: string;
        id?: string;
    }): CancelablePromise<SuccessResponse>;
    static geoip({ ip, }: {
        ip?: string;
    }): CancelablePromise<SuccessResponse>;
    static getHeaders({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static githubStalkWeb({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static hashGenerator({ text, algorithm, }: {
        text: string;
        algorithm?: string;
    }): CancelablePromise<SuccessResponse>;
    static postHashGenerator({ text, algorithm, }: {
        text: string;
        algorithm?: string;
    }): CancelablePromise<SuccessResponse>;
    static hd({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postHd({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static identityDecode({ number, }: {
        number: string;
    }): CancelablePromise<SuccessResponse>;
    static postIdentityDecode({ number, }: {
        number: string;
    }): CancelablePromise<SuccessResponse>;
    static identityIndonesia({ gender, }: {
        gender?: 'male' | 'female' | 'random';
    }): CancelablePromise<SuccessResponse>;
    static image2Ansi({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static imeiInfo({ imei, }: {
        imei: string;
    }): CancelablePromise<SuccessResponse>;
    static ipUrl({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static ipScanner({ ip, }: {
        ip: string;
    }): CancelablePromise<SuccessResponse>;
    static postIpScanner({ ip, }: {
        ip: string;
    }): CancelablePromise<SuccessResponse>;
    static ipTrack({ target, }: {
        target: string;
    }): CancelablePromise<SuccessResponse>;
    static postIpTrack({ target, }: {
        target: string;
    }): CancelablePromise<SuccessResponse>;
    static ipinfo(): CancelablePromise<SuccessResponse>;
    static ipinfoMyip(): CancelablePromise<SuccessResponse>;
    static jultempmail({ action, token, }: {
        action?: string;
        token?: string;
    }): CancelablePromise<SuccessResponse>;
    static kodepos({ form, }: {
        form: string;
    }): CancelablePromise<SuccessResponse>;
    static kualat({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postKualat({ url, requestBody, }: {
        url: string;
        requestBody?: {
            url?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static luhnValidator({ cc, }: {
        cc: string;
    }): CancelablePromise<SuccessResponse>;
    static postLuhnValidator({ cc, }: {
        cc: string;
    }): CancelablePromise<SuccessResponse>;
    static macLookup({ mac, }: {
        mac: string;
    }): CancelablePromise<SuccessResponse>;
    static postMacLookup({ mac, }: {
        mac: string;
    }): CancelablePromise<SuccessResponse>;
    static mailDelete({ messageId, }: {
        messageId: string;
    }): CancelablePromise<SuccessResponse>;
    static postMailDelete({ messageId, }: {
        messageId: string;
    }): CancelablePromise<SuccessResponse>;
    static mailExtend({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static postMailExtend({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static mailGenerate({ types, count, }: {
        types?: string;
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static postMailGenerate({ types, count, }: {
        types?: string;
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static mailList({ email, limit, }: {
        email: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static postMailList({ email, limit, }: {
        email: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static mailRead({ messageId, }: {
        messageId: string;
    }): CancelablePromise<SuccessResponse>;
    static postMailRead({ messageId, }: {
        messageId: string;
    }): CancelablePromise<SuccessResponse>;
    static mailWait({ email, maxWait, filter, }: {
        email: string;
        maxWait?: number;
        filter?: string;
    }): CancelablePromise<SuccessResponse>;
    static postMailWait({ email, maxWait, filter, }: {
        email: string;
        maxWait?: number;
        filter?: string;
    }): CancelablePromise<SuccessResponse>;
    static mailtmCreate(): CancelablePromise<SuccessResponse>;
    static mailtmInbox({ token, }: {
        token: string;
    }): CancelablePromise<SuccessResponse>;
    static mathRandom({ min, max, count, }: {
        min?: number;
        max?: number;
        count?: number;
    }): CancelablePromise<SuccessResponse>;
    static mediaSniffer({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postMediaSniffer({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static metube({ url, language, }: {
        url: string;
        language?: string;
    }): CancelablePromise<SuccessResponse>;
    static postMetube({ requestBody, }: {
        requestBody: {
            url?: string;
            language?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static microlink({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static mirror({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postMirror({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static myip(): CancelablePromise<SuccessResponse>;
    static nameguess({ name, type, }: {
        name: string;
        type?: 'all' | 'age' | 'gender' | 'nationality';
    }): CancelablePromise<SuccessResponse>;
    static networkIpRange({ cidr, }: {
        cidr: string;
    }): CancelablePromise<SuccessResponse>;
    static networkMacvendor({ mac, }: {
        mac: string;
    }): CancelablePromise<SuccessResponse>;
    static networkSubnet({ ip, mask, }: {
        ip: string;
        mask: string;
    }): CancelablePromise<SuccessResponse>;
    static ngl({ link, text, }: {
        link: string;
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static nikChecker({ nik, }: {
        nik: string;
    }): CancelablePromise<SuccessResponse>;
    static npm({ _package, }: {
        _package: string;
    }): CancelablePromise<SuccessResponse>;
    static nudity({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static obfuscator({ code, requestBody, }: {
        code?: string;
        requestBody?: {
            code: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static ocr({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static onesearch({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static postOnesearch({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static packerBase64({ code, requestBody, }: {
        code?: string;
        requestBody?: {
            code: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static passwordGenerator({ length, symbols, }: {
        length?: number;
        symbols?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postPasswordGenerator({ length, symbols, }: {
        length?: number;
        symbols?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static passwordStrength({ password, }: {
        password: string;
    }): CancelablePromise<SuccessResponse>;
    static postPasswordStrength({ password, }: {
        password: string;
    }): CancelablePromise<SuccessResponse>;
    static pdf({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static persamaanKata({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static pixel({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postPixel({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static predictAge({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static predictGender({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static predictNationality({ name, }: {
        name: string;
    }): CancelablePromise<SuccessResponse>;
    static proxy({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static proxy2({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static proxy3({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static proxy4({ url, get, }: {
        url: string;
        get: string;
    }): CancelablePromise<SuccessResponse>;
    static proxy5({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static publicApi({ auth, https, cors, category, }: {
        auth?: 'No' | 'apiKey' | 'OAuth' | 'X-Mashape-Key';
        https?: 'Yes' | 'No';
        cors?: 'Yes' | 'No' | 'Unknown';
        category?: string;
    }): CancelablePromise<SuccessResponse>;
    static publicApiCategories(): CancelablePromise<SuccessResponse>;
    static purgomalum({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static qr2Text({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postQr2Text({ requestBody, }: {
        requestBody: {
            url: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static qrcode({ data, size, format, color, bgcolor, redirect, }: {
        data: string;
        size?: string;
        format?: 'png' | 'svg' | 'eps' | 'gif';
        color?: string;
        bgcolor?: string;
        redirect?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static qrcodeAdvanced({ data, size, bgcolor, color, }: {
        data: string;
        size?: number;
        bgcolor?: string;
        color?: string;
    }): CancelablePromise<SuccessResponse>;
    static rainbowText({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static recolor({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postRecolor({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static remini({ url, }: {
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static postRemini({ url, }: {
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static removeWm({ url, }: {
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static postRemoveWm({ url, }: {
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static rotate({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postRotate({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static safeBrowser({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static screenshot({ url, preset, fullpage, size, width, height, }: {
        url: string;
        preset?: string;
        fullpage?: string;
        size?: string;
        width?: string;
        height?: string;
    }): CancelablePromise<SuccessResponse>;
    static screenshotUrl({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static secretScanner({ url, }: {
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static postSecretScanner({ url, }: {
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static securityHeaders({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static securityHash({ text, algo, }: {
        text: string;
        algo?: string;
    }): CancelablePromise<SuccessResponse>;
    static securityIpBlacklist({ ip, }: {
        ip: string;
    }): CancelablePromise<SuccessResponse>;
    static securityPasswordCheck({ password, }: {
        password: string;
    }): CancelablePromise<SuccessResponse>;
    static securityPasswordEntropy({ password, }: {
        password: string;
    }): CancelablePromise<SuccessResponse>;
    static securityPasswordPolicy({ password, }: {
        password: string;
    }): CancelablePromise<SuccessResponse>;
    static securityUkPoliceCategories(): CancelablePromise<SuccessResponse>;
    static securityUkPoliceNeighbourhoods(): CancelablePromise<SuccessResponse>;
    static securityUkPoliceStopAndSearch(): CancelablePromise<SuccessResponse>;
    static securityUkPoliceStreetCrimes(): CancelablePromise<SuccessResponse>;
    static shorturl({ url, requestBody, }: {
        url: string;
        requestBody?: {
            url?: string;
        };
    }): CancelablePromise<SuccessResponse>;
    static singkatanKata({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static ss({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static sslChecker({ domain, }: {
        domain: string;
    }): CancelablePromise<SuccessResponse>;
    static postSslChecker({ domain, }: {
        domain: string;
    }): CancelablePromise<SuccessResponse>;
    static stego({ text, image, output, }: {
        text: string;
        image: string;
        output: string;
    }): CancelablePromise<SuccessResponse>;
    static styletext({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static subDomain({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static subFinder({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static subdomain({ domain, }: {
        domain: string;
    }): CancelablePromise<SuccessResponse>;
    static subdomains({ domain, }: {
        domain: string;
    }): CancelablePromise<SuccessResponse>;
    static postSubdomains({ domain, }: {
        domain: string;
    }): CancelablePromise<SuccessResponse>;
    static summarizerKata({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static tagihanPln({ nopel, }: {
        nopel: string;
    }): CancelablePromise<SuccessResponse>;
    static tempmailIngCreate({ duration, }: {
        duration?: 5 | 10 | 15 | 20 | 30 | 60;
    }): CancelablePromise<SuccessResponse>;
    static postTempmailIngCreate({ duration, }: {
        duration?: 5 | 10 | 15 | 20 | 30 | 60;
    }): CancelablePromise<SuccessResponse>;
    static tempmailIngInbox({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static tempmailIngMessage({ email, id, }: {
        email: string;
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static tempmailIoCreate({ minLength, maxLength, }: {
        minLength?: number;
        maxLength?: number;
    }): CancelablePromise<SuccessResponse>;
    static postTempmailIoCreate({ minLength, maxLength, }: {
        minLength?: number;
        maxLength?: number;
    }): CancelablePromise<SuccessResponse>;
    static tempmailIoInbox({ email, }: {
        email: string;
    }): CancelablePromise<SuccessResponse>;
    static tempmailDomains(): CancelablePromise<SuccessResponse>;
    static textCase({ text, _case, }: {
        text: string;
        _case: string;
    }): CancelablePromise<SuccessResponse>;
    static textNaiveSummary({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static textReadingTime({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static textStats({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static textSteganoDecode({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static postTextSteganoDecode({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static textSteganoEncode({ cover, secret, }: {
        cover: string;
        secret: string;
    }): CancelablePromise<SuccessResponse>;
    static postTextSteganoEncode({ cover, secret, }: {
        cover: string;
        secret: string;
    }): CancelablePromise<SuccessResponse>;
    static textWatermarkRemove({ text, humanize, }: {
        text: string;
        humanize?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postTextWatermarkRemove({ text, humanize, }: {
        text: string;
        humanize?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static textWordcount({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static text2Biner({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static text2Buffer({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static tikipStalk({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static tiktokFinder({ user, }: {
        user: string;
    }): CancelablePromise<SuccessResponse>;
    static postTiktokFinder({ user, }: {
        user: string;
    }): CancelablePromise<SuccessResponse>;
    static timeCurrent(): CancelablePromise<SuccessResponse>;
    static timeDateDiffDetail({ start, end, }: {
        start: string;
        end?: string;
    }): CancelablePromise<SuccessResponse>;
    static timeDayOfWeek({ date, }: {
        date: string;
    }): CancelablePromise<SuccessResponse>;
    static timeFormat({ seconds, }: {
        seconds: number;
    }): CancelablePromise<SuccessResponse>;
    static timeLeapYear({ year, }: {
        year: number;
    }): CancelablePromise<SuccessResponse>;
    static timeRelative({ date, }: {
        date: string;
    }): CancelablePromise<SuccessResponse>;
    static timeTimezoneDiff({ utc1, utc2, }: {
        utc1: string;
        utc2: string;
    }): CancelablePromise<SuccessResponse>;
    static timeTimezones(): CancelablePromise<SuccessResponse>;
    static timeWorld({ timezone, }: {
        timezone?: string;
    }): CancelablePromise<SuccessResponse>;
    static toPdf({ name, url, }: {
        name: string;
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static postToPdf({ name, url, }: {
        name: string;
        url?: string;
    }): CancelablePromise<SuccessResponse>;
    static toQr({ data, }: {
        data: string;
    }): CancelablePromise<SuccessResponse>;
    static postToQr({ data, }: {
        data: string;
    }): CancelablePromise<SuccessResponse>;
    static translate({ text, lang, }: {
        text: string;
        lang: string;
    }): CancelablePromise<SuccessResponse>;
    static tts({ text, }: {
        text?: string;
    }): CancelablePromise<SuccessResponse>;
    static postTts({ text, }: {
        text?: string;
    }): CancelablePromise<SuccessResponse>;
    static ttsGoogle({ text, }: {
        text: string;
    }): CancelablePromise<SuccessResponse>;
    static ukholidays(): CancelablePromise<SuccessResponse>;
    static ukpoliceForces(): CancelablePromise<SuccessResponse>;
    static unshorten({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postUnshorten({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static usernameChecker({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static postUsernameChecker({ username, }: {
        username: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesColorAnalyzer({ hex, }: {
        hex: string;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesTerbilang({ angka, rupiah, }: {
        angka: number;
        rupiah?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static postUtilitiesTerbilang({ angka, rupiah, }: {
        angka: number;
        rupiah?: boolean;
    }): CancelablePromise<SuccessResponse>;
    static utilitiesVehiclePlate({ plate, }: {
        plate: string;
    }): CancelablePromise<SuccessResponse>;
    static postUtilitiesVehiclePlate({ plate, }: {
        plate: string;
    }): CancelablePromise<SuccessResponse>;
    static vccGenerator({ type, count, }: {
        type: string;
        count: number;
    }): CancelablePromise<SuccessResponse>;
    static virusscan({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static postVirusscan({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static weather({ latitude, longitude, forecastDays, timezone, }: {
        latitude: number;
        longitude: number;
        forecastDays?: number;
        timezone?: string;
    }): CancelablePromise<SuccessResponse>;
    static websiteStatus({ url, }: {
        url: string;
    }): CancelablePromise<SuccessResponse>;
    static whois({ domain, }: {
        domain: string;
    }): CancelablePromise<SuccessResponse>;
}

declare class UploadService {
    static tmpfile({ url, content, filename, }: {
        url?: string;
        content?: string;
        filename?: string;
    }): CancelablePromise<SuccessResponse>;
    static postTmpfile({ url, content, filename, }: {
        url?: string;
        content?: string;
        filename?: string;
    }): CancelablePromise<SuccessResponse>;
    static videy({ formData, }: {
        formData: {
            file?: NazeMediaInput;
        };
    }): CancelablePromise<SuccessResponse>;
    static byservice({ service, formData, }: {
        service: 'uguuse' | 'quax' | 'tmpfiles' | 'imgbb' | 'github' | 'aceimg' | 'shz' | 'kappa' | 'pone' | 'leopard' | 'uploadee' | 'top4top';
        formData: {
            file?: NazeMediaInput;
        };
    }): CancelablePromise<SuccessResponse>;
}

declare class WeatherService {
    static airQuality({ lat, lon, }: {
        lat: number;
        lon: number;
    }): CancelablePromise<SuccessResponse>;
    static alerts({ area, }: {
        area: string;
    }): CancelablePromise<SuccessResponse>;
    static bmkgEarthquakeLatest(): CancelablePromise<SuccessResponse>;
    static bmkgEarthquakeRecent(): CancelablePromise<SuccessResponse>;
    static bmkgWeatherAreas(): CancelablePromise<SuccessResponse>;
    static bmkgWeatherForecast({ id, }: {
        id: string;
    }): CancelablePromise<SuccessResponse>;
    static bmkgWeatherSearch({ q, }: {
        q: string;
    }): CancelablePromise<SuccessResponse>;
    static carbonintensity(): CancelablePromise<SuccessResponse>;
    static historical({ lat, lon, start, end, }: {
        lat: number;
        lon: number;
        start: string;
        end: string;
    }): CancelablePromise<SuccessResponse>;
    static nasaEarthEvents({ category, limit, }: {
        category?: string;
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static nasaWildfires({ limit, }: {
        limit?: number;
    }): CancelablePromise<SuccessResponse>;
    static oceanTides({ station, }: {
        station?: string;
    }): CancelablePromise<SuccessResponse>;
    static wttr({ location, }: {
        location: string;
    }): CancelablePromise<SuccessResponse>;
}

interface NazeConfig {
    apiKey?: string;
    baseUrl?: string;
    fallbackBaseUrl?: string | null;
    fallbackCooldownMs?: number;
    timeout?: number;
    headers?: Record<string, string>;
}
type UploadServiceName = 'uguuse' | 'quax' | 'tmpfiles' | 'imgbb' | 'github' | 'aceimg' | 'shz' | 'kappa' | 'pone' | 'leopard' | 'uploadee' | 'top4top';
declare class Naze {
    readonly apiKey?: string;
    readonly baseUrl: string;
    readonly fallbackBaseUrl?: string;
    readonly fallbackCooldownMs: number;
    readonly timeout: number;
    private readonly _config;
    readonly auth: typeof AuthenticationService;
    readonly authentication: typeof AuthenticationService;
    readonly ai: typeof AiService;
    readonly animals: typeof AnimalsService;
    readonly anime: typeof AnimeService;
    readonly bypass: typeof BypassService;
    readonly create: typeof CreateService;
    readonly developer: typeof DeveloperService;
    readonly download: typeof DownloadService;
    readonly downloader: typeof DownloadService;
    readonly education: typeof EducationService;
    readonly entertainment: typeof EntertainmentService;
    readonly ephoto360: typeof Ephoto360Service;
    readonly finance: typeof FinanceService;
    readonly games: typeof GamesService;
    readonly geography: typeof GeographyService;
    readonly health: typeof HealthService;
    readonly media: typeof MediaService;
    readonly music: typeof MusicService;
    readonly news: typeof NewsService;
    readonly other: typeof OtherService;
    readonly photofunia: typeof PhotofuniaService;
    readonly primbon: typeof PrimbonService;
    readonly random: typeof RandomService;
    readonly religion: typeof ReligionService;
    readonly search: typeof SearchService;
    readonly social: typeof SocialService;
    readonly sports: typeof SportsService;
    readonly text: typeof TextService;
    readonly textpro: typeof TextproService;
    readonly tools: typeof ToolsService;
    readonly upload: typeof UploadService;
    readonly uploader: typeof UploadService;
    readonly weather: typeof WeatherService;
    static file(input: NazeMediaInput, filename?: string, contentType?: string): NazeMediaFile;
    static fromFile(filePath: string, filename?: string, contentType?: string): Promise<NazeMediaFile>;
    constructor(config?: NazeConfig);
    request<T = any>(options: ApiRequestOptions): CancelablePromise<T>;
    get<T = any>(path: string, query?: Record<string, any>, headers?: Record<string, string>): CancelablePromise<T>;
    post<T = any>(path: string, options?: {
        body?: any;
        formData?: Record<string, any>;
        query?: Record<string, any>;
        headers?: Record<string, string>;
        mediaType?: string;
    }): CancelablePromise<T>;
    uploadMedia<T = any>(service: UploadServiceName | (string & {}), input: NazeMediaInput, options?: {
        filename?: string;
        contentType?: string;
    }): CancelablePromise<T>;
    getConfig(): OpenAPIConfig;
}

declare const DEFAULT_BASE_URL = "https://naze.dev/api/v1";
declare const DEFAULT_FALLBACK_BASE_URL = "https://nazedev-api.hf.space";
declare const DEFAULT_FALLBACK_COOLDOWN_MS = 60000;
declare const DEFAULT_TIMEOUT_MS = 60000;
declare function resetFailoverState(): void;

export { AiService, AnimalsService, AnimeService, ApiError, type ApiRequestOptions, type ApiResult, AuthenticationService, BypassService, CancelError, CancelablePromise, CreateService, DEFAULT_BASE_URL, DEFAULT_FALLBACK_BASE_URL, DEFAULT_FALLBACK_COOLDOWN_MS, DEFAULT_TIMEOUT_MS, type DetectedMediaType, DeveloperService, DownloadService, EducationService, EntertainmentService, Ephoto360Service, type ErrorResponse, type FeatureUnavailableResponse, FinanceService, GamesService, GeographyService, HealthService, MediaService, MusicService, Naze, ApiError as NazeApiError, type NazeConfig, NazeConnectionError, NazeError, type NazeErrorDetail, type NazeMedia, type NazeMediaFile, type NazeMediaInput, type NazeMediaMetadata, NazeTimeoutError, NewsService, OpenAPI, type OpenAPIConfig, OtherService, PhotofuniaService, PrimbonService, RandomService, ReligionService, SearchService, SocialService, SportsService, type SuccessResponse, TextService, TextproService, ToolsService, UploadService, type UploadServiceName, WeatherService, base64ToBytes, bytesToBase64, createMediaFile, Naze as default, detectMediaType, fromFile, isBinaryInput, isNazeMedia, isNazeMediaFile, resetFailoverState };
