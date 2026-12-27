/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
import type { NazeMediaInput } from '../core/media';

export class AiService {

    /**
     * AI Art Generator - Image
     * Generate images using various models (Flux, Anime, Realistic).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aiartImage({
prompt,
modelId,
ratio,
}: {
prompt: string,
modelId?: string,
ratio?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aiart/image',
            query: {
                'prompt': prompt,
                'modelId': modelId,
                'ratio': ratio,
            },
        });
    }

    /**
     * AI Art Generator - Image
     * Generate images using various models (Flux, Anime, Realistic).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAiartImage({
prompt,
modelId,
ratio,
requestBody,
}: {
prompt: string,
modelId?: string,
ratio?: string,
requestBody?: {
prompt?: string;
modelId?: 'dream_shape_lighting' | 'juggernaut_lighting' | 'redcraft_illustrious' | 'ilustreal_illustrious' | 'babes_illustrious' | 'raemu_lighting' | 'wai_Illustrious' | 'illustrij_Illustrious' | 'prefect_illustrious' | 'goddess_illustrious' | 'perfectdeliberate_illustrious' | 'guofeng_sdxl' | 'disney_cartoon_sdxl' | 'samaritan_sdxl' | 'prefectious_illustrious' | 'realvis_lighting' | 'flux2_klein_fast' | 'flux2_klein' | 'redzimage_zimg';
ratio?: '1:1' | '9:16' | '16:9' | '3:4' | '4:3' | '2:3' | '3:2';
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aiart/image',
            query: {
                'prompt': prompt,
                'modelId': modelId,
                'ratio': ratio,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * AI Art Generator - Video
     * Generate video (Wan 2.2, Hunyuan 1.5, LTX).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aiartVideo({
prompt,
workType,
videoDuration,
}: {
prompt: string,
workType?: 'text2video_wan' | 'image2video_wan' | 'text2video_hunyuan' | 'image2video_hunyuan' | 'text2video_ltx2' | 'image2video_ltx2',
videoDuration?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aiart/video',
            query: {
                'prompt': prompt,
                'workType': workType,
                'videoDuration': videoDuration,
            },
        });
    }

    /**
     * AI Art Generator - Video
     * Generate video (Wan 2.2, Hunyuan 1.5, LTX).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAiartVideo({
prompt,
workType,
videoDuration,
requestBody,
}: {
prompt: string,
workType?: 'text2video_wan' | 'image2video_wan' | 'text2video_hunyuan' | 'image2video_hunyuan' | 'text2video_ltx2' | 'image2video_ltx2',
videoDuration?: number,
requestBody?: {
prompt?: string;
workType?: 'text2video_wan' | 'image2video_wan' | 'text2video_hunyuan' | 'image2video_hunyuan' | 'text2video_ltx2' | 'image2video_ltx2';
videoDuration?: 5 | 10 | 20;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aiart/video',
            query: {
                'prompt': prompt,
                'workType': workType,
                'videoDuration': videoDuration,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * AIGacor AI Suite & Utilities
     * Multi-purpose AI generation suite: text-to-image (Pollinations), background removal (Bria RMBG), image editing (Instruct-Pix2Pix), image-to-video (Wan2.1), and temporary disposable email generator/inbox.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aigacor({
action,
prompt,
image,
style,
email,
width,
height,
seed,
}: {
action?: string,
prompt?: string,
image?: string,
style?: string,
email?: string,
width?: number,
height?: number,
seed?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aigacor',
            query: {
                'action': action,
                'prompt': prompt,
                'image': image,
                'style': style,
                'email': email,
                'width': width,
                'height': height,
                'seed': seed,
            },
        });
    }

    /**
     * AIGacor AI Suite & Utilities
     * Multi-purpose AI generation suite: text-to-image (Pollinations), background removal (Bria RMBG), image editing (Instruct-Pix2Pix), image-to-video (Wan2.1), and temporary disposable email generator/inbox.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAigacor({
action,
prompt,
image,
style,
email,
width,
height,
seed,
}: {
action?: string,
prompt?: string,
image?: string,
style?: string,
email?: string,
width?: number,
height?: number,
seed?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aigacor',
            query: {
                'action': action,
                'prompt': prompt,
                'image': image,
                'style': style,
                'email': email,
                'width': width,
                'height': height,
                'seed': seed,
            },
        });
    }

    /**
     * AI Lyrics Generator
     * Generate lirik lagu secara otomatis menggunakan ai-song.ai dengan fallback AI
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ailyrics({
prompt,
}: {
prompt: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/ailyrics',
            query: {
                'prompt': prompt,
            },
        });
    }

    /**
     * AI Lyrics Generator
     * Generate lirik lagu secara otomatis menggunakan ai-song.ai dengan fallback AI
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAilyrics({
prompt,
}: {
prompt: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/ailyrics',
            query: {
                'prompt': prompt,
            },
        });
    }

    /**
     * AI Morph - Photo to Anime & AI Art Style (648+ Styles)
     * Transform a photo into stylized anime, 3D, Miyazaki, watercolor, comic, chibi, clay, and 648+ other AI art styles (see /ai/aimorph/styles). Returns 4 variations in JSON or the primary image binary when raw=true.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorph({
image,
style = '3d',
strength = 50,
gender = 'female',
ratio = '99',
raw = false,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Style ID from /ai/aimorph/styles (default: '3d', e.g. '3d', 'Miyazaki', 'chibi', 'Ghiblipro', 'cyberpunk') **/
style?: string,
/** Transformation strength from 0 to 100 (default: 50) **/
strength?: number,
/** Subject gender hint: female or male (default: female) **/
gender?: 'female' | 'male',
/** Output aspect ratio preset (default: 99 = auto/original) **/
ratio?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph',
            query: {
                'image': image,
                'style': style,
                'strength': strength,
                'gender': gender,
                'ratio': ratio,
                'raw': raw,
            },
        });
    }

    /**
     * AI Morph - Photo to Anime & AI Art Style (648+ Styles)
     * Transform a photo into stylized anime, 3D, Miyazaki, watercolor, comic, chibi, clay, and 648+ other AI art styles (see /ai/aimorph/styles). Returns 4 variations in JSON or the primary image binary when raw=true.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorph({
image,
style = '3d',
strength = 50,
gender = 'female',
ratio = '99',
raw = false,
formData,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Style ID from /ai/aimorph/styles (default: '3d', e.g. '3d', 'Miyazaki', 'chibi', 'Ghiblipro', 'cyberpunk') **/
style?: string,
/** Transformation strength from 0 to 100 (default: 50) **/
strength?: number,
/** Subject gender hint: female or male (default: female) **/
gender?: 'female' | 'male',
/** Output aspect ratio preset (default: 99 = auto/original) **/
ratio?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
formData?: {
/**
 * Photo file to process
 */
image?: NazeMediaInput;
style?: string;
strength?: number;
gender?: 'female' | 'male';
ratio?: string;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph',
            query: {
                'image': image,
                'style': style,
                'strength': strength,
                'gender': gender,
                'ratio': ratio,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Morph - Prompt-Based Photo Editor (Chat Edit)
     * Edit an image using natural language instructions (e.g. 'add sunglasses', 'change background to cyberpunk city').
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphChatEdit({
prompt,
image,
styleName,
model = '2',
raw = false,
}: {
/** Editing instruction prompt **/
prompt: string,
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Optional preset style_name from /ai/aimorph/chat-presets **/
styleName?: string,
/** Upstream chat edit model ID (default: '2') **/
model?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/chat-edit',
            query: {
                'image': image,
                'prompt': prompt,
                'style_name': styleName,
                'model': model,
                'raw': raw,
            },
        });
    }

    /**
     * AI Morph - Prompt-Based Photo Editor (Chat Edit)
     * Edit an image using natural language instructions (e.g. 'add sunglasses', 'change background to cyberpunk city').
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorphChatEdit({
prompt,
image,
styleName,
model = '2',
raw = false,
formData,
}: {
/** Editing instruction prompt **/
prompt: string,
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Optional preset style_name from /ai/aimorph/chat-presets **/
styleName?: string,
/** Upstream chat edit model ID (default: '2') **/
model?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
formData?: {
/**
 * Photo file to process
 */
image?: NazeMediaInput;
prompt?: string;
style_name?: string;
model?: string;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph/chat-edit',
            query: {
                'image': image,
                'prompt': prompt,
                'style_name': styleName,
                'model': model,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Morph - List Chat Edit Presets
     * Fetch preset prompts and style names supported by /ai/aimorph/chat-edit.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphChatPresets(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/chat-presets',
        });
    }

    /**
     * AI Morph - AI Photo Enhancer HD
     * Enhance and upscale photo clarity/details using AI Morph HD Enhancer.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphEnhance({
image,
raw = false,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/enhance',
            query: {
                'image': image,
                'raw': raw,
            },
        });
    }

    /**
     * AI Morph - AI Photo Enhancer HD
     * Enhance and upscale photo clarity/details using AI Morph HD Enhancer.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorphEnhance({
image,
raw = false,
formData,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
formData?: {
/**
 * Photo file to process
 */
image?: NazeMediaInput;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph/enhance',
            query: {
                'image': image,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Morph - AI Mask Inpainting
     * Fill/restore masked areas of an image. Requires both 'image' and 'mask' (white region = area to inpaint), accepted via URLs, base64 data URIs, or multipart/form-data file uploads.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphInpaint({
image,
mask,
raw = false,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Mask image URL or base64 data URI (white area = region to fill). Can also be uploaded as 'mask' in multipart/form-data or JSON base64. **/
mask?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/inpaint',
            query: {
                'image': image,
                'mask': mask,
                'raw': raw,
            },
        });
    }

    /**
     * AI Morph - AI Mask Inpainting
     * Fill/restore masked areas of an image. Requires both 'image' and 'mask' (white region = area to inpaint), accepted via URLs, base64 data URIs, or multipart/form-data file uploads.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorphInpaint({
image,
mask,
raw = false,
formData,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Mask image URL or base64 data URI (white area = region to fill). Can also be uploaded as 'mask' in multipart/form-data or JSON base64. **/
mask?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
formData?: {
image?: NazeMediaInput;
mask?: NazeMediaInput;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph/inpaint',
            query: {
                'image': image,
                'mask': mask,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Morph - AI Object Removal / Eraser
     * Automatically detect and erase unwanted objects/background elements from an image.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphRemove({
image,
raw = false,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/remove',
            query: {
                'image': image,
                'raw': raw,
            },
        });
    }

    /**
     * AI Morph - AI Object Removal / Eraser
     * Automatically detect and erase unwanted objects/background elements from an image.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorphRemove({
image,
raw = false,
formData,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
formData?: {
/**
 * Photo file to process
 */
image?: NazeMediaInput;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph/remove',
            query: {
                'image': image,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Morph - Facial Expression Retake
     * Modify the facial expression in a portrait photo (Calm, Smile, Surprise, Sad, Funny).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphRetake({
image,
expression = 'Calm',
count = 1,
raw = false,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Target facial expression: Calm, Smile, Surprise, Sad, or Funny (default: Calm) **/
expression?: 'Calm' | 'Smile' | 'Surprise' | 'Sad' | 'Funny',
/** Number of output variations (1-4, default: 1) **/
count?: number,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/retake',
            query: {
                'image': image,
                'expression': expression,
                'count': count,
                'raw': raw,
            },
        });
    }

    /**
     * AI Morph - Facial Expression Retake
     * Modify the facial expression in a portrait photo (Calm, Smile, Surprise, Sad, Funny).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorphRetake({
image,
expression = 'Calm',
count = 1,
raw = false,
formData,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Target facial expression: Calm, Smile, Surprise, Sad, or Funny (default: Calm) **/
expression?: 'Calm' | 'Smile' | 'Surprise' | 'Sad' | 'Funny',
/** Number of output variations (1-4, default: 1) **/
count?: number,
/** If true, returns the generated image directly as binary bytes instead of JSON. **/
raw?: boolean,
formData?: {
/**
 * Photo file to process
 */
image?: NazeMediaInput;
expression?: 'Calm' | 'Smile' | 'Surprise' | 'Sad' | 'Funny';
count?: number;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph/retake',
            query: {
                'image': image,
                'expression': expression,
                'count': count,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Morph - List Photo Art Styles (648+ Styles)
     * Fetch the complete live catalog of AI Morph photo-to-anime and AI art style IDs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphStyles(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/styles',
        });
    }

    /**
     * AI Morph - Stylized Photo to Video (178+ Styles)
     * Submit a photo with a preset video style (see /ai/aimorph/video-styles). Returns task_id immediately by default (use /ai/aimorph/video/status to poll), or set wait=true to poll until ready.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphVideo({
image,
style = 'With Snowman',
gender = 'female',
wait = false,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Video style name from /ai/aimorph/video-styles (default: 'With Snowman') **/
style?: string,
/** Subject gender hint: female or male (default: female) **/
gender?: 'female' | 'male',
/** If true, waits and polls upstream until video finishes. Default false returns task_id immediately. **/
wait?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/video',
            query: {
                'image': image,
                'style': style,
                'gender': gender,
                'wait': wait,
            },
        });
    }

    /**
     * AI Morph - Stylized Photo to Video (178+ Styles)
     * Submit a photo with a preset video style (see /ai/aimorph/video-styles). Returns task_id immediately by default (use /ai/aimorph/video/status to poll), or set wait=true to poll until ready.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorphVideo({
image,
style = 'With Snowman',
gender = 'female',
wait = false,
formData,
}: {
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Video style name from /ai/aimorph/video-styles (default: 'With Snowman') **/
style?: string,
/** Subject gender hint: female or male (default: female) **/
gender?: 'female' | 'male',
/** If true, waits and polls upstream until video finishes. Default false returns task_id immediately. **/
wait?: boolean,
formData?: {
image?: NazeMediaInput;
style?: string;
gender?: 'female' | 'male';
wait?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph/video',
            query: {
                'image': image,
                'style': style,
                'gender': gender,
                'wait': wait,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Morph - Custom Prompt Photo to Video
     * Submit a photo and custom text prompt to generate an AI animated video. Returns task_id immediately by default (use /ai/aimorph/video/status to poll), or set wait=true to poll until ready.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphVideoCustom({
prompt,
image,
wait = false,
}: {
/** Motion/animation prompt describing the desired video **/
prompt: string,
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** If true, waits and polls upstream until video finishes (may take 1-3 minutes). Default false returns task_id immediately. **/
wait?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/video-custom',
            query: {
                'image': image,
                'prompt': prompt,
                'wait': wait,
            },
        });
    }

    /**
     * AI Morph - Custom Prompt Photo to Video
     * Submit a photo and custom text prompt to generate an AI animated video. Returns task_id immediately by default (use /ai/aimorph/video/status to poll), or set wait=true to poll until ready.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorphVideoCustom({
prompt,
image,
wait = false,
formData,
}: {
/** Motion/animation prompt describing the desired video **/
prompt: string,
/** Image URL (or alias 'url'). Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** If true, waits and polls upstream until video finishes (may take 1-3 minutes). Default false returns task_id immediately. **/
wait?: boolean,
formData?: {
image?: NazeMediaInput;
prompt?: string;
wait?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph/video-custom',
            query: {
                'image': image,
                'prompt': prompt,
                'wait': wait,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Morph - List Video Styles (178+ Styles)
     * Fetch the complete live catalog of AI Morph photo-to-video style names.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphVideoStyles(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/video-styles',
        });
    }

    /**
     * AI Morph - Query Video Generation Status
     * Check the processing status and retrieve the final video output for a task_id returned by /ai/aimorph/video or /ai/aimorph/video-custom.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aimorphVideoStatus({
taskId,
}: {
/** Video generation task ID **/
taskId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aimorph/video/status',
            query: {
                'task_id': taskId,
            },
        });
    }

    /**
     * AI Morph - Query Video Generation Status
     * Check the processing status and retrieve the final video output for a task_id returned by /ai/aimorph/video or /ai/aimorph/video-custom.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAimorphVideoStatus({
taskId,
}: {
/** Video generation task ID **/
taskId: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aimorph/video/status',
            query: {
                'task_id': taskId,
            },
        });
    }

    /**
     * AISeek Chat
     * Endpoint to chat using AISeek (DeepSeek, Gemini, Qwen).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aiseekChat({
prompt,
model,
}: {
prompt: string,
model?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aiseek/chat',
            query: {
                'prompt': prompt,
                'model': model,
            },
        });
    }

    /**
     * AISeek Chat
     * Endpoint to chat using AISeek (DeepSeek, Gemini, Qwen).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAiseekChat({
prompt,
model,
}: {
prompt: string,
model?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aiseek/chat',
            query: {
                'prompt': prompt,
                'model': model,
            },
        });
    }

    /**
     * AISeek Image Generation
     * Generate images using AISeek.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static aiseekImage({
prompt,
}: {
prompt: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/aiseek/image',
            query: {
                'prompt': prompt,
            },
        });
    }

    /**
     * AISeek Image Generation
     * Generate images using AISeek.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAiseekImage({
prompt,
}: {
prompt: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/aiseek/image',
            query: {
                'prompt': prompt,
            },
        });
    }

    /**
     * Ai art-gen
     * This endpoint interfaces with the Yimeta Art service to synthesize highly detailed artistic imagery. By accepting a main text query and an optional negative prompt (defaulting to 'Low quality'), it allows users to deeply customize the generation parameters. Instead of returning a JSON link, this endpoint fetches the resulting image and streams the binary JPEG data directly back to the client with appropriate caching headers. This is ideal for applications requiring immediate, inline display of generated artwork without intermediate client-side fetching.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artGen({
query,
negPrompt,
}: {
query: string,
negPrompt?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/art-gen',
            query: {
                'query': query,
                'neg_prompt': negPrompt,
            },
        });
    }

    /**
     * Ai chat
     * This endpoint provides access to the ChatPlus AI service for dynamic text generation. It accepts a user query via GET parameter or a structured array of messages via POST request. Utilizing an underlying 'gpt-4o-mini' model, it handles natural language interactions effectively, returning instant AI-generated responses. This flexible API is perfect for integrating seamless conversational elements into web applications or custom chatbots, ensuring reliable message normalization and processing while offering an intuitive way to manage basic interactive prompts and longer conversational history.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chat({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chat',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chat
     * This endpoint provides access to the ChatPlus AI service for dynamic text generation. It accepts a user query via GET parameter or a structured array of messages via POST request. Utilizing an underlying 'gpt-4o-mini' model, it handles natural language interactions effectively, returning instant AI-generated responses. This flexible API is perfect for integrating seamless conversational elements into web applications or custom chatbots, ensuring reliable message normalization and processing while offering an intuitive way to manage basic interactive prompts and longer conversational history.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChat({
requestBody,
}: {
requestBody: {
messages: Array<{
role: string;
content: string;
}>;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chat',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai chat2
     * This endpoint connects with the Overchat AI system, which leverages the powerful 'gpt-4o' model for sophisticated text completions and contextual conversations. Accessible via GET with a simple query or via POST using a standardized message array, it seamlessly manages deep conversational logic. The internal mechanism processes server-sent events to construct highly accurate, natural language responses. It is highly recommended for developers seeking advanced conversational capabilities, robust natural language understanding, and complex reasoning in their applications, guaranteeing a high-quality chatbot integration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chat2({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chat2',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chat2
     * This endpoint connects with the Overchat AI system, which leverages the powerful 'gpt-4o' model for sophisticated text completions and contextual conversations. Accessible via GET with a simple query or via POST using a standardized message array, it seamlessly manages deep conversational logic. The internal mechanism processes server-sent events to construct highly accurate, natural language responses. It is highly recommended for developers seeking advanced conversational capabilities, robust natural language understanding, and complex reasoning in their applications, guaranteeing a high-quality chatbot integration.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChat2({
requestBody,
}: {
requestBody: {
messages: Array<{
role: string;
content: string;
}>;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chat2',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai chat3
     * This endpoint leverages the Minimal Chatbot API, offering a streamlined and lightweight approach to generating AI responses using the 'gpt-4o-mini' model. It supports both simple GET queries and structured POST payloads, making it highly versatile. By utilizing efficient streaming parsing, the internal logic correctly reconstructs AI responses with minimal latency. It is an excellent choice for applications requiring fast, straightforward, and efficient conversational features, providing reliable natural language text generation without the overhead of more complex conversational processing systems.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chat3({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chat3',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chat3
     * This endpoint leverages the Minimal Chatbot API, offering a streamlined and lightweight approach to generating AI responses using the 'gpt-4o-mini' model. It supports both simple GET queries and structured POST payloads, making it highly versatile. By utilizing efficient streaming parsing, the internal logic correctly reconstructs AI responses with minimal latency. It is an excellent choice for applications requiring fast, straightforward, and efficient conversational features, providing reliable natural language text generation without the overhead of more complex conversational processing systems.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChat3({
requestBody,
}: {
requestBody: {
messages: Array<{
role: string;
content: string;
}>;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chat3',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai chat4
     * This endpoint interfaces with the ChatEverywhere API, providing robust AI conversational capabilities powered by the 'gpt-3.5-turbo' model. It allows users to initiate chats via a simple GET query or provide complex conversation structures and custom prompts through POST requests. Known for its strong general-purpose reasoning and comprehensive language understanding, this integration is well-suited for a variety of tasks, ranging from answering questions to assisting with creative writing. The backend logic reliably authenticates and processes interactions, ensuring consistent and high-quality responses.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chat4({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chat4',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chat4
     * This endpoint interfaces with the ChatEverywhere API, providing robust AI conversational capabilities powered by the 'gpt-3.5-turbo' model. It allows users to initiate chats via a simple GET query or provide complex conversation structures and custom prompts through POST requests. Known for its strong general-purpose reasoning and comprehensive language understanding, this integration is well-suited for a variety of tasks, ranging from answering questions to assisting with creative writing. The backend logic reliably authenticates and processes interactions, ensuring consistent and high-quality responses.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChat4({
requestBody,
}: {
requestBody: {
prompt?: string;
messages?: Array<{
role: string;
content: string;
}>;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chat4',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai chat5
     * This endpoint connects to the NoteGPT AI service, specifically utilizing an efficient 'gpt-4.1-mini' model to provide intelligent text generation. Whether receiving a single text query via GET or a message payload via POST, it consistently streams and pieces together coherent natural language responses. It is designed to handle queries intelligently with a balanced length and default tone, making it ideal for tasks that require concise, moderate-length answers. Developers can integrate this to offer rapid and highly adaptable conversational assistants in their projects.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chat5({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chat5',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chat5
     * This endpoint connects to the NoteGPT AI service, specifically utilizing an efficient 'gpt-4.1-mini' model to provide intelligent text generation. Whether receiving a single text query via GET or a message payload via POST, it consistently streams and pieces together coherent natural language responses. It is designed to handle queries intelligently with a balanced length and default tone, making it ideal for tasks that require concise, moderate-length answers. Developers can integrate this to offer rapid and highly adaptable conversational assistants in their projects.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChat5({
requestBody,
}: {
requestBody: {
message?: string;
chat?: string;
query?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chat5',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Informasi Chatbot AI
     * This endpoint provides essential diagnostic information regarding the ChatAI API service. Upon receiving a GET request, it returns a comprehensive overview of the available system features, including supported routes, a full list of accessible AI models (such as deepseek, gemini, and claude), the default model configuration, and current quota limitations. It serves as a vital tool for developers needing to dynamically query the server’s status and confirm the availability of specific conversational models before initiating heavier, stateful chat interactions within their applications.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatai(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatai',
        });
    }

    /**
     * Chatbot AI
     * This endpoint facilitates straightforward interactions with the ChatAI service using a simple GET request. It requires a text query and allows an optional model parameter to dictate which AI backend processes the prompt. Utilizing built-in retry mechanisms, robust session handling, and cookie-based authentication, it reliably fetches accurate, AI-generated text responses. Ideal for quick queries and single-turn conversations, it provides developers with an easily integratable solution for adding intelligent, real-time chatbot functionalities to applications without the need for complex message payloads or extensive setup.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chataiChat({
query,
model,
}: {
query: string,
model?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatai/chat',
            query: {
                'query': query,
                'model': model,
            },
        });
    }

    /**
     * Chatbot AI
     * This endpoint is designed for advanced, multi-turn conversational interactions via the ChatAI service. Accessible through a POST request, it accepts a rigorously structured array of message objects (roles and contents) along with an optional model specification. The robust internal validation ensures all input strictly follows the required format before processing. Leveraging persistent session management and automatic retries, this endpoint is perfectly suited for building sophisticated chatbots, virtual assistants, or context-aware digital companions that demand highly accurate, reliable, and continuous natural language processing.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChataiChat({
requestBody,
}: {
requestBody: {
messages: Array<{
role: string;
content: string;
}>;
model?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chatai/chat',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Chatbot AI
     * This endpoint handles the manual refreshing of the underlying session mechanisms for the ChatAI service. When invoked, it purposefully clears the current local caching and forcibly requests a new session complete with updated authentication cookies and CSRF tokens from the external provider. This ensures uninterrupted connectivity and mitigates issues related to expired credentials or exhausted quotas. It is highly recommended for developers maintaining long-running backend services who need a reliable method to reset connections and guarantee the stability of continuous conversational AI interactions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chataiRefresh(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatai/refresh',
        });
    }

    /**
     * ChatGPT Official App Scraper
     * Chat with OpenAI directly bypassing the frontend. Supports conversation history and web search capabilities.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt({
message,
}: {
message: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt',
            query: {
                'message': message,
            },
        });
    }

    /**
     * ChatGPT Official App Scraper
     * Chat with OpenAI directly bypassing the frontend. Supports conversation history and web search capabilities.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChatgpt({
message,
requestBody,
}: {
message: string,
requestBody?: {
message?: string;
/**
 * Authentication object returned from a previous response to continue a conversation
 */
auth?: any;
/**
 * Chat ID returned from a previous response to continue a conversation
 */
chatId?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chatgpt',
            query: {
                'message': message,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai chatgpt-3.5
     * This endpoint provides a stable, reliable connection to the legacy 'gpt-3.5' language model architecture. Through a standard GET request, users can pass a simple text query to receive quick, contextually relevant conversational responses. Known for its strong general-purpose utility and excellent speed, this integration is well-suited for general inquiries, basic creative writing, and standard natural language processing tasks. It guarantees efficient execution and straightforward integration for developers seeking a tried-and-true AI text generation solution.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt35({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt/3.5',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chatgpt-4.0-mini
     * This highly versatile endpoint accommodates both GET and POST methods, granting developers seamless access to the 'smith.chat' AI handling capabilities. Whether passing a direct query or an array of contextual messages, it intelligently processes the input to generate highly accurate conversational responses. Leveraging robust error handling and flexible input mapping, it is ideal for diverse integrations ranging from simple interactive prompts to comprehensive, multi-turn dialogue management, ensuring reliable performance across a broad array of applications.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt40Mini({
query,
messages,
}: {
query: string,
messages?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt/4.0/mini',
            query: {
                'query': query,
                'messages': messages,
            },
        });
    }

    /**
     * Ai chatgpt-4.0-mini
     * This highly versatile endpoint accommodates both GET and POST methods, granting developers seamless access to the 'smith.chat' AI handling capabilities. Whether passing a direct query or an array of contextual messages, it intelligently processes the input to generate highly accurate conversational responses. Leveraging robust error handling and flexible input mapping, it is ideal for diverse integrations ranging from simple interactive prompts to comprehensive, multi-turn dialogue management, ensuring reliable performance across a broad array of applications.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChatgpt40Mini({
query,
messages,
}: {
query: string,
messages?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chatgpt/4.0/mini',
            query: {
                'query': query,
                'messages': messages,
            },
        });
    }

    /**
     * Ai chatgpt-4.1
     * This endpoint provides access to the 'gpt-4.1' model using the specialized 'pollai' internal service. It requires a mandatory text query via a GET request to generate deep and coherent natural language responses. With robust capabilities in general reasoning and creative writing, this endpoint is highly suitable for demanding applications, comprehensive data analysis, and advanced problem-solving scenarios. Developers can seamlessly integrate this endpoint to ensure consistent, high-quality AI text generation tailored to complex user prompts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt41({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt/4.1',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chatgpt-4.1-mini
     * This endpoint taps into the streamlined 'gpt-4.1-mini' model, optimized for speed and efficiency via the 'pollai' service. By supplying a standard GET query parameter, developers can retrieve concise, highly accurate text generation almost instantaneously. It maintains a strong balance between computational speed and intelligent reasoning, making it the perfect backend choice for dynamic web platforms, responsive customer service bots, and real-time interactive tools requiring reliable artificial intelligence without extensive processing overhead.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt41Mini({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt/4.1/mini',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chatgpt-4.1-nano
     * This endpoint utilizes the ultra-lightweight 'gpt-4.1-nano' model, specifically designed for high-speed, low-latency text operations. Requiring a simple text query via GET, it returns rapid AI-generated responses with minimal computational footprint. It is incredibly useful for embedded systems, rapid-fire chatbot interactions, and lightweight scripting tasks where immediate feedback is paramount. Developers can rely on this API to provide basic reasoning, quick answers, and efficient text processing seamlessly within performance-sensitive environments.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt41Nano({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt/4.1/nano',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chatgpt-5
     * This endpoint connects users to the powerful 'gpt-5' model variant through the established chatgpt2022 integration. Requiring only a straightforward GET query, it rapidly processes complex text prompts to deliver highly sophisticated, state-of-the-art responses. It excels in tasks requiring deep reasoning, expansive knowledge retrieval, and nuanced language comprehension. Developers can effortlessly leverage this endpoint to provide cutting-edge artificial intelligence features, ensuring their applications benefit from exceptional reliability, high-quality text generation, and unparalleled conversational capabilities.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt5({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt/5',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai chatgpt-5-mini
     * This endpoint leverages the highly efficient 'gpt-5-mini' model for rapid and accurate text generation. Accessible via a standard GET request, it demands a query parameter to initiate processing. The underlying logic is optimized for fast execution, returning not only the intelligent response but also detailed metrics regarding the duration of the request. It is exceptionally well-suited for performance-critical applications that require quick answers, real-time text completion, or rapid conversational assistance without sacrificing output quality.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt5Mini({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt/5/mini',
            query: {
                'query': query,
            },
        });
    }

    /**
     * OpenAI ChatGPT Android AI Chat
     * Direct conversational interface to ChatGPT via official Android endpoint with multi-turn support and real-time response.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgptApp({
prompt,
chatId,
auth,
}: {
/** Input prompt message for ChatGPT **/
prompt: string,
/** Optional conversation ID to continue previous conversation **/
chatId?: string,
/** Optional auth session JSON string or object to maintain conversation state **/
auth?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt/app',
            query: {
                'prompt': prompt,
                'chatId': chatId,
                'auth': auth,
            },
        });
    }

    /**
     * OpenAI ChatGPT Android AI Chat
     * Direct conversational interface to ChatGPT via official Android endpoint with multi-turn support and real-time response.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChatgptApp({
prompt,
chatId,
auth,
}: {
/** Input prompt message for ChatGPT **/
prompt: string,
/** Optional conversation ID to continue previous conversation **/
chatId?: string,
/** Optional auth session JSON string or object to maintain conversation state **/
auth?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chatgpt/app',
            query: {
                'prompt': prompt,
                'chatId': chatId,
                'auth': auth,
            },
        });
    }

    /**
     * Ai chatgpt
     * This endpoint provides direct access to the standard ChatGPT service for natural language generation. Supporting GET requests, it seamlessly processes either a single text prompt or a stringified JSON array of message objects. The underlying client translates these inputs into sophisticated conversational responses using accurate time and location formatting. It is exceptionally useful for developers seeking to embed basic question-answering capabilities or quick, context-free AI generation into their applications with minimal overhead and reliable processing.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chatgpt2({
prompt,
messages,
}: {
prompt?: string,
messages?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/chatgpt2',
            query: {
                'prompt': prompt,
                'messages': messages,
            },
        });
    }

    /**
     * Ai chatgpt
     * This endpoint provides robust access to the standard ChatGPT service through POST requests. It is uniquely structured to handle both single textual prompts and complex arrays of conversational messages. By mapping inputs to internal user roles and generating precise identifiers, it ensures the reliable preservation of conversational context. This API is indispensable for developers building scalable, stateful chatbots or intricate virtual assistants that demand comprehensive, multi-turn natural language processing and highly intelligent, context-aware responses.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChatgpt2({
requestBody,
}: {
requestBody: {
prompt?: string;
messages?: Array<any>;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/chatgpt2',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai claude
     * This endpoint facilitates seamless access to the sophisticated Claude 3.7 AI model, renowned for its exceptional conversational intelligence, nuanced understanding, and safe response generation. By submitting a required text query, users can obtain detailed, articulate, and contextually rich answers. The integration is carefully designed to handle a wide range of tasks, including creative writing, complex analysis, and technical problem-solving. Utilizing a streamlined internal handler, this endpoint guarantees an efficient and highly reliable connection to the Claude model, empowering applications with top-tier artificial intelligence and advanced reasoning capabilities.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static claude({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/claude',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai cloudflare
     * This endpoint connects directly to Cloudflare's robust AI worker architecture, offering exceptionally fast and reliable natural language processing. Accessible via a GET request, it demands both a mandatory prompt and a system instruction to explicitly frame the AI's persona or operational boundaries. By default, it employs the 'llama-3.1-8b-instruct-fast' model, though developers can dynamically specify alternative models. This endpoint is highly recommended for building highly responsive, low-latency applications, edge-computing solutions, and precise conversational interfaces that require strict systemic instructions and rapid execution.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cloudflare({
system,
prompt,
model,
}: {
system: string,
prompt: string,
model?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/cloudflare',
            query: {
                'system': system,
                'prompt': prompt,
                'model': model,
            },
        });
    }

    /**
     * Ai copilot
     * This endpoint establishes a direct connection to the Microsoft Copilot conversational interface via WebSocket communication. By accepting a necessary text query and an optional session ID, it flawlessly handles real-time message streaming and session continuity. The underlying logic efficiently captures continuous text fragments, session updates, and suggested follow-ups before safely returning a finalized, comprehensive conversational response. Developers can integrate this API to quickly embed high-quality Microsoft Copilot AI capabilities, complete with real-time text completion and intelligent suggestion generation, into custom web or mobile platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static copilot({
query,
id,
}: {
query: string,
id?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/copilot',
            query: {
                'query': query,
                'id': id,
            },
        });
    }

    /**
     * Deep-Image AI Text-to-Image Generator
     * Generate high-resolution AI artwork and images from text prompts using Deep-Image AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepImage({
prompt,
width,
height,
}: {
prompt: string,
width?: number,
height?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deep/image',
            query: {
                'prompt': prompt,
                'width': width,
                'height': height,
            },
        });
    }

    /**
     * Deep-Image AI Text-to-Image Generator
     * Generate high-resolution AI artwork and images from text prompts using Deep-Image AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepImage({
prompt,
width,
height,
}: {
prompt: string,
width?: number,
height?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deep/image',
            query: {
                'prompt': prompt,
                'width': width,
                'height': height,
            },
        });
    }

    /**
     * DeepAI Multi-Tool & Chat
     * Universal DeepAI gateway supporting 11 free chat models (DeepSeek, Claude Haiku, Qwen, GLM, Llama) with vision and persona presets, or route to any sub-tool (text2img, img2img, rembg, upscale, colorize) via the type parameter.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepai({
prompt,
type,
model,
preset,
image,
style,
shape,
}: {
prompt?: string,
type?: string,
model?: string,
preset?: string,
image?: string,
style?: string,
shape?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepai',
            query: {
                'prompt': prompt,
                'type': type,
                'model': model,
                'preset': preset,
                'image': image,
                'style': style,
                'shape': shape,
            },
        });
    }

    /**
     * DeepAI Multi-Tool & Chat
     * Universal DeepAI gateway supporting 11 free chat models (DeepSeek, Claude Haiku, Qwen, GLM, Llama) with vision and persona presets, or route to any sub-tool (text2img, img2img, rembg, upscale, colorize) via the type parameter.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepai({
prompt,
type,
model,
preset,
image,
style,
shape,
}: {
prompt?: string,
type?: string,
model?: string,
preset?: string,
image?: string,
style?: string,
shape?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepai',
            query: {
                'prompt': prompt,
                'type': type,
                'model': model,
                'preset': preset,
                'image': image,
                'style': style,
                'shape': shape,
            },
        });
    }

    /**
     * DeepAI Chat
     * Chat with 11 free AI models including DeepSeek V4.1 Flash, Claude Haiku 5.5, Qwen 3.8 Flash, GLM 5.3 Flash, and Llama 3.3 70B with vision attachment analysis and 16 persona styles.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepaiChat({
prompt,
model,
preset,
image,
webAccess,
}: {
prompt: string,
model?: string,
preset?: string,
image?: string,
webAccess?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepai/chat',
            query: {
                'prompt': prompt,
                'model': model,
                'preset': preset,
                'image': image,
                'web_access': webAccess,
            },
        });
    }

    /**
     * DeepAI Chat
     * Chat with 11 free AI models including DeepSeek V4.1 Flash, Claude Haiku 5.5, Qwen 3.8 Flash, GLM 5.3 Flash, and Llama 3.3 70B with vision attachment analysis and 16 persona styles.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepaiChat({
prompt,
model,
preset,
image,
webAccess,
}: {
prompt: string,
model?: string,
preset?: string,
image?: string,
webAccess?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepai/chat',
            query: {
                'prompt': prompt,
                'model': model,
                'preset': preset,
                'image': image,
                'web_access': webAccess,
            },
        });
    }

    /**
     * DeepAI Photo Colorizer
     * Add realistic color to black and white or grayscale images using DeepAI colorization model.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepaiColorize({
image,
}: {
image: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepai/colorize',
            query: {
                'image': image,
            },
        });
    }

    /**
     * DeepAI Photo Colorizer
     * Add realistic color to black and white or grayscale images using DeepAI colorization model.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepaiColorize({
image,
}: {
image: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepai/colorize',
            query: {
                'image': image,
            },
        });
    }

    /**
     * DeepAI Image Editor
     * Edit and transform an existing image using natural language text prompts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepaiImg2Img({
image,
prompt,
version,
}: {
image: string,
prompt: string,
version?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepai/img2img',
            query: {
                'image': image,
                'prompt': prompt,
                'version': version,
            },
        });
    }

    /**
     * DeepAI Image Editor
     * Edit and transform an existing image using natural language text prompts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepaiImg2Img({
image,
prompt,
version,
}: {
image: string,
prompt: string,
version?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepai/img2img',
            query: {
                'image': image,
                'prompt': prompt,
                'version': version,
            },
        });
    }

    /**
     * DeepAI Background Remover
     * Automatically remove the background from an image and return a transparent PNG.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepaiRembg({
image,
}: {
image: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepai/rembg',
            query: {
                'image': image,
            },
        });
    }

    /**
     * DeepAI Background Remover
     * Automatically remove the background from an image and return a transparent PNG.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepaiRembg({
image,
}: {
image: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepai/rembg',
            query: {
                'image': image,
            },
        });
    }

    /**
     * DeepAI Text-to-Image Generator
     * Generate AI images from text descriptions with 124+ artistic styles and multiple aspect ratios (16:9, 4:3, 1:1, 3:4, 9:16).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepaiText2Img({
prompt,
style,
shape,
version,
}: {
prompt: string,
style?: string,
shape?: string,
version?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepai/text2img',
            query: {
                'prompt': prompt,
                'style': style,
                'shape': shape,
                'version': version,
            },
        });
    }

    /**
     * DeepAI Text-to-Image Generator
     * Generate AI images from text descriptions with 124+ artistic styles and multiple aspect ratios (16:9, 4:3, 1:1, 3:4, 9:16).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepaiText2Img({
prompt,
style,
shape,
version,
}: {
prompt: string,
style?: string,
shape?: string,
version?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepai/text2img',
            query: {
                'prompt': prompt,
                'style': style,
                'shape': shape,
                'version': version,
            },
        });
    }

    /**
     * DeepAI Image Upscaler
     * Upscale and enhance low-resolution images using Super-Resolution GAN (Torch SRGAN).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepaiUpscale({
image,
}: {
image: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepai/upscale',
            query: {
                'image': image,
            },
        });
    }

    /**
     * DeepAI Image Upscaler
     * Upscale and enhance low-resolution images using Super-Resolution GAN (Torch SRGAN).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepaiUpscale({
image,
}: {
image: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepai/upscale',
            query: {
                'image': image,
            },
        });
    }

    /**
     * DeepSeek AI Chat Assistant
     * Ask and chat with DeepSeek AI models including v3.2, r1 reasoning model, and chat3.1.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepseek({
prompt,
model,
system,
}: {
prompt: string,
model?: string,
system?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepseek',
            query: {
                'prompt': prompt,
                'model': model,
                'system': system,
            },
        });
    }

    /**
     * DeepSeek AI Chat Assistant
     * Ask and chat with DeepSeek AI models including v3.2, r1 reasoning model, and chat3.1.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepseek({
prompt,
model,
system,
}: {
prompt: string,
model?: string,
system?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepseek',
            query: {
                'prompt': prompt,
                'model': model,
                'system': system,
            },
        });
    }

    /**
     * DeepSeek Android API (Official Client)
     * Chat with the official DeepSeek Android API (chat.deepseek.com) using a Bearer token. Supports DeepSeek R1 thinking mode, web search, and file/image attachments. Requires a valid DEEPSEEK_TOKEN in the Authorization header or token query param.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepseekAndroid({
token,
prompt,
thinking,
search,
fileUrl,
sessionId,
parentMessageId,
}: {
token: string,
prompt: string,
thinking?: boolean,
search?: boolean,
fileUrl?: string,
sessionId?: string,
parentMessageId?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepseek/android',
            query: {
                'token': token,
                'prompt': prompt,
                'thinking': thinking,
                'search': search,
                'file_url': fileUrl,
                'session_id': sessionId,
                'parent_message_id': parentMessageId,
            },
        });
    }

    /**
     * DeepSeek Android API (Official Client)
     * Chat with the official DeepSeek Android API (chat.deepseek.com) using a Bearer token. Supports DeepSeek R1 thinking mode, web search, and file/image attachments. Requires a valid DEEPSEEK_TOKEN in the Authorization header or token query param.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepseekAndroid({
token,
prompt,
thinking,
search,
fileUrl,
sessionId,
parentMessageId,
}: {
token: string,
prompt: string,
thinking?: boolean,
search?: boolean,
fileUrl?: string,
sessionId?: string,
parentMessageId?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepseek/android',
            query: {
                'token': token,
                'prompt': prompt,
                'thinking': thinking,
                'search': search,
                'file_url': fileUrl,
                'session_id': sessionId,
                'parent_message_id': parentMessageId,
            },
        });
    }

    /**
     * DeepSeek AI Chat
     * Endpoint to chat using DeepSeek models (v4, r1, v3) without login.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepseekChat({
prompt,
model,
}: {
prompt: string,
model?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepseek/chat',
            query: {
                'prompt': prompt,
                'model': model,
            },
        });
    }

    /**
     * DeepSeek AI Chat
     * Endpoint to chat using DeepSeek models (v4, r1, v3) without login.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepseekChat({
prompt,
model,
}: {
prompt: string,
model?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/deepseek/chat',
            query: {
                'prompt': prompt,
                'model': model,
            },
        });
    }

    /**
     * Ai deepseek-r1
     * This endpoint integrates the highly efficient DeepSeek-R1 AI model to handle diverse conversational and analytical tasks. Users must supply a text query, which the system processes to return insightful, accurate, and context-aware responses. Known for its strong performance in reasoning and coding assistance, the DeepSeek-R1 model serves as an excellent backend for building intelligent chatbots or automated assistants. It provides seamless execution through the internal AI library, ensuring that users receive rapid and reliable text generation suitable for both straightforward answers and intricate problem-solving scenarios.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepseekR1({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepseek/r1',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai deepseek-v3
     * This endpoint connects users to the powerful DeepSeek-V3 artificial intelligence model, delivering state-of-the-art natural language processing capabilities. By simply passing a query parameter, the system generates comprehensive and highly accurate text responses. This model excels at processing nuanced prompts, providing detailed explanations, and assisting with advanced cognitive tasks. Leveraging an optimized internal AI handler, the endpoint ensures low latency and high reliability, making it an ideal choice for developers looking to integrate a versatile and cutting-edge conversational AI into their dynamic applications and digital services.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepseekV3({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/deepseek/v3',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Detect AI-generated image content and models
     * Analyzes an image URL to determine whether it is AI generated or human created using HiveDetect models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static detector({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/detector',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Detect AI-generated image content and models
     * Analyzes an image URL to determine whether it is AI generated or human created using HiveDetect models.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDetector({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/detector',
            query: {
                'url': url,
            },
        });
    }

    /**
     * DocsBot AI - Structured Answer Generator
     * Generate structured AI answers with configurable tone, answer length, and output format via DocsBot AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static docsbotText({
prompt,
context,
tone = 'Neutral Expert',
answerLength = 'Quick Snapshot',
formatPreference = 'Guided Paragraphs',
}: {
/** Question or prompt text **/
prompt: string,
/** Optional background context **/
context?: string,
tone?: 'Neutral Expert' | 'Academic Researcher' | 'Friendly Guide' | 'Persuasive Pitch' | 'Support Hero' | 'Technical Mentor',
answerLength?: 'Quick Snapshot' | 'Balanced Breakdown' | 'Deep Dive',
formatPreference?: 'Guided Paragraphs' | 'Bullet Answers' | 'Step-by-Step Playbook',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/docsbot/text',
            query: {
                'prompt': prompt,
                'context': context,
                'tone': tone,
                'answerLength': answerLength,
                'formatPreference': formatPreference,
            },
        });
    }

    /**
     * DocsBot AI - Structured Answer Generator
     * Generate structured AI answers with configurable tone, answer length, and output format via DocsBot AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDocsbotText({
prompt,
context,
tone = 'Neutral Expert',
answerLength = 'Quick Snapshot',
formatPreference = 'Guided Paragraphs',
requestBody,
}: {
/** Question or prompt text **/
prompt: string,
/** Optional background context **/
context?: string,
tone?: 'Neutral Expert' | 'Academic Researcher' | 'Friendly Guide' | 'Persuasive Pitch' | 'Support Hero' | 'Technical Mentor',
answerLength?: 'Quick Snapshot' | 'Balanced Breakdown' | 'Deep Dive',
formatPreference?: 'Guided Paragraphs' | 'Bullet Answers' | 'Step-by-Step Playbook',
requestBody?: {
prompt?: string;
context?: string;
tone?: 'Neutral Expert' | 'Academic Researcher' | 'Friendly Guide' | 'Persuasive Pitch' | 'Support Hero' | 'Technical Mentor';
answerLength?: 'Quick Snapshot' | 'Balanced Breakdown' | 'Deep Dive';
formatPreference?: 'Guided Paragraphs' | 'Bullet Answers' | 'Step-by-Step Playbook';
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/docsbot/text',
            query: {
                'prompt': prompt,
                'context': context,
                'tone': tone,
                'answerLength': answerLength,
                'formatPreference': formatPreference,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * DocsBot AI - YouTube Summarizer, Transcript & Chapters
     * Generate an AI summary, transcript, or chapter breakdown for any YouTube video URL via DocsBot AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static docsbotYoutube({
url,
type = 'summary',
}: {
/** YouTube video URL or 11-character video ID **/
url: string,
/** Output type: summary, transcript, or chapters **/
type?: 'summary' | 'transcript' | 'chapters',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/docsbot/youtube',
            query: {
                'url': url,
                'type': type,
            },
        });
    }

    /**
     * DocsBot AI - YouTube Summarizer, Transcript & Chapters
     * Generate an AI summary, transcript, or chapter breakdown for any YouTube video URL via DocsBot AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDocsbotYoutube({
url,
type = 'summary',
requestBody,
}: {
/** YouTube video URL or 11-character video ID **/
url: string,
/** Output type: summary, transcript, or chapters **/
type?: 'summary' | 'transcript' | 'chapters',
requestBody?: {
url?: string;
type?: 'summary' | 'transcript' | 'chapters';
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/docsbot/youtube',
            query: {
                'url': url,
                'type': type,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai flux-pro
     * This endpoint integrates with the Llama Flux Pro model to generate state-of-the-art images from textual descriptions. Requiring a query parameter via GET, it includes built-in middleware for premium rate limiting to manage high-tier resource consumption. It rapidly returns the hosted URL of the generated image along with detailed processing metrics such as execution duration. This API is perfect for premium-tier applications demanding high-fidelity, professional-grade image synthesis from natural language prompts.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fluxPro({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/flux/pro',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Flux AI Image Generator via Cloudflare
     * Generate high quality images quickly using Flux-1-Schnell model. Returns base64 image.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fluxschnell(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/fluxschnell',
        });
    }

    /**
     * Ai gemini
     * This endpoint provides direct integration with the Google Gemini AI model, supporting both standard text queries and multimodal inputs containing media files. Accessible via a standard GET request, it systematically rotates API keys to balance load and maintain high availability. When a media URL is provided, it intelligently fetches, buffers, and processes the file alongside the text prompt. This capability is exceptionally useful for developers seeking to build advanced applications capable of parsing and analyzing both complex natural language and multimedia content simultaneously.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gemini({
query,
prompt,
media,
}: {
query: string,
prompt?: string,
media?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/gemini',
            query: {
                'query': query,
                'prompt': prompt,
                'media': media,
            },
        });
    }

    /**
     * Ai gemini-flash
     * This endpoint leverages the advanced Gemini Flash AI model, known for its exceptional balance between processing speed and robust natural language comprehension. Utilizing an internal session management library, it accepts both a required text query and an optional session identifier via a GET request to maintain stateful conversations. The rigorous input validation guarantees secure and reliable interactions. Developers can utilize this endpoint to build sophisticated conversational systems that demand fast yet deeply contextual text generation across prolonged user sessions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geminiFlash({
query,
id,
}: {
query: string,
id?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/gemini/flash',
            query: {
                'query': query,
                'id': id,
            },
        });
    }

    /**
     * Ai gemini-flash-lite
     * This endpoint offers a streamlined connection to the Gemini Flash Lite model, prioritizing rapid response generation with minimal processing overhead. Requiring only a text query through a GET request, it operates as an extremely fast, lightweight conversational interface. It is highly suited for implementations that demand swift, real-time AI assistance, straightforward text completion, and minimal latency. Developers should integrate this API when high-speed text interaction is paramount, ensuring users receive immediate and accurate responses in performance-sensitive application environments.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geminiFlashLite({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/gemini/flash-lite',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai gemini-pro
     * This endpoint utilizes the highly capable Gemini Pro model, designed to handle complex reasoning, deep analysis, and intricate natural language generation. By accepting a mandatory GET query and an optional conversational ID, it seamlessly integrates with internal AI managers to deliver superior text outputs. The strict validation logic ensures secure session continuity. This API is indispensable for developers creating advanced analytical tools, comprehensive digital assistants, and applications requiring the highest level of artificial intelligence and contextual understanding.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geminiPro({
query,
id,
}: {
query: string,
id?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/gemini/pro',
            query: {
                'query': query,
                'id': id,
            },
        });
    }

    /**
     * Gemini Realtime Chat API
     * Interact with Google Gemini AI with session and custom prompt support
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static geminiRealtime({
text,
session,
prompt,
}: {
text: string,
session?: string,
prompt?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/gemini/realtime',
            query: {
                'text': text,
                'session': session,
                'prompt': prompt,
            },
        });
    }

    /**
     * Gemini Realtime Chat API
     * Interact with Google Gemini AI with session and custom prompt support
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGeminiRealtime({
text,
session,
prompt,
}: {
text: string,
session?: string,
prompt?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/gemini/realtime',
            query: {
                'text': text,
                'session': session,
                'prompt': prompt,
            },
        });
    }

    /**
     * Ai gemmy
     * This endpoint provides direct conversational access to the Gemini 1.5 Flash model through a specialized internal Firebase integration. Designed to handle multimodal inputs, it accepts a required text query and seamlessly processes both natural language and image data when provided. The robust error handling ensures reliable text generation. Developers can use this endpoint to add advanced chatbot capabilities, enabling their applications to understand user prompts deeply and deliver accurate, context-aware responses powered by Google's powerful conversational AI architecture.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gemmy({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/gemmy',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai gemmy2
     * This endpoint specializes in high-quality image generation utilizing Google's Imagen 3.0 model via a robust Firebase Vertex AI integration. By accepting a mandatory text prompt, it configures advanced generation parameters—such as aspect ratio and safety settings—to produce professional-grade imagery. Furthermore, it automatically uploads the generated images to an external storage service (Uguu), returning a list of accessible URLs. This API is indispensable for applications requiring reliable, automated text-to-image capabilities with integrated image hosting.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gemmy2({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/gemmy2',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai grok
     * This endpoint provides direct integration with the Grok-3-mini AI model, known for its rapid processing speed and unique conversational style. Users are required to submit a query string, which the endpoint evaluates to generate engaging, accurate, and context-specific text responses. The lightweight yet powerful nature of the Grok-3-mini model makes it highly suitable for real-time interactions, automated assistance, and dynamic content generation. By leveraging the internal AI handling mechanisms, this endpoint ensures that developers can easily incorporate responsive, cutting-edge artificial intelligence features into their diverse digital platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static grok({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/grok',
            query: {
                'query': query,
            },
        });
    }

    /**
     * NanoBanana Image Editor
     * Edit / Generate image modification using NanoBanana API (imgedit.ai)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static imgedit({
imageUrl,
prompt,
}: {
imageUrl: string,
prompt: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/imgedit',
            query: {
                'imageUrl': imageUrl,
                'prompt': prompt,
            },
        });
    }

    /**
     * NanoBanana Image Editor
     * Edit / Generate image modification using NanoBanana API (imgedit.ai)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postImgedit({
imageUrl,
prompt,
requestBody,
}: {
imageUrl: string,
prompt: string,
requestBody?: {
imageUrl?: string;
prompt?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/imgedit',
            query: {
                'imageUrl': imageUrl,
                'prompt': prompt,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai islamic
     * This specialized conversational endpoint is exclusively designed to answer questions related to Islamic teachings and principles. Accepting a standard text query via a GET request, it routes the prompt to a dedicated external service that contextualizes answers using precise Quranic references and explanations. The internal logic strictly formats the query to ensure responses remain contextually relevant to Islamic theology. Developers can confidently integrate this endpoint to provide users with accurate, respectful, and highly specialized religious guidance within their applications.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static islamic({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/islamic',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai llama
     * This endpoint provides access to the Llama AI model for generating intelligent responses based on user input. You can pass either a simple text query or an array of message objects for conversational context. It leverages a robust serverless architecture via AWS API Gateway to fetch high-quality natural language processing results. This integration is ideal for tasks requiring comprehensive text generation, answering questions, or engaging in multi-turn dialogues. By seamlessly connecting to the external LLM service, it ensures rapid and accurate content creation tailored to your specific queries or chat history.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static llama({
query,
messages,
}: {
query: string,
messages?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/llama',
            query: {
                'query': query,
                'messages': messages,
            },
        });
    }

    /**
     * Ai llama
     * This endpoint provides access to the Llama AI model for generating intelligent responses based on user input. You can pass either a simple text query or an array of message objects for conversational context. It leverages a robust serverless architecture via AWS API Gateway to fetch high-quality natural language processing results. This integration is ideal for tasks requiring comprehensive text generation, answering questions, or engaging in multi-turn dialogues. By seamlessly connecting to the external LLM service, it ensures rapid and accurate content creation tailored to your specific queries or chat history.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLlama({
query,
messages,
}: {
query: string,
messages?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/llama',
            query: {
                'query': query,
                'messages': messages,
            },
        });
    }

    /**
     * Ai llama-3.3
     * This endpoint enables interaction with the advanced Llama 3.3 model to deliver superior natural language understanding and generation capabilities. By providing a required text query, users can instantly receive highly coherent and contextually relevant responses. It utilizes the core AI handling library to process requests efficiently, making it perfectly suited for complex reasoning, creative writing, and detailed explanations. The integration ensures a smooth conversational experience while maintaining high performance, allowing developers to effortlessly incorporate cuttingedge artificial intelligence features into their applications and workflows.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static llama33({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/llama/3.3',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai message
     * This specialized endpoint leverages the internal UnlimitedAI library to process complex arrays of conversational messages. Designed exclusively for POST requests, it rigorously validates incoming payloads to ensure they conform strictly to expected conversational formats (e.g., proper roles and content strings). By strictly enforcing message structure, it guarantees optimal stability and reliable AI interactions. This endpoint is perfectly suited for developers building sophisticated, stateful conversational interfaces that require precise role management and high-quality natural language message processing across multiple dialogue turns.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static message({
requestBody,
}: {
requestBody: {
messages: Array<{
role: string;
content: string;
}>;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/message',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Ai meta-ai
     * This endpoint provides a robust, seamless connection to Meta AI, leveraging automated session and token management. Given a required text query, the internal system simulates a secure, authenticated web session—complete with cookie parsing and CSRF token extraction—to safely transmit the prompt. By utilizing custom WebSocket-like streams and intelligent payload construction, it continuously processes the streaming response until the entire natural language answer is formed. Developers can integrate this endpoint to embed deeply contextual and high-quality Meta AI capabilities directly into their production environments with reliable state management.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metaAi({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/meta/ai',
            query: {
                'query': query,
            },
        });
    }

    /**
     * MiMo AI Chat (DeepSeek, GPT, Gemini, etc.)
     * Endpoint to chat with various premium AI models via MiMo wrapper.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mimo({
prompt,
model,
}: {
prompt: string,
model?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/mimo',
            query: {
                'prompt': prompt,
                'model': model,
            },
        });
    }

    /**
     * MiMo AI Chat (DeepSeek, GPT, Gemini, etc.)
     * Endpoint to chat with various premium AI models via MiMo wrapper.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMimo({
prompt,
model,
}: {
prompt: string,
model?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/mimo',
            query: {
                'prompt': prompt,
                'model': model,
            },
        });
    }

    /**
     * MiMo Available Models
     * Get a list of all available AI models supported by MiMo endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mimoModels(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/mimo/models',
        });
    }

    /**
     * MiMo AI Ask
     * Chat with MiMo AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static mimo2({
query,
language = 'id',
system,
}: {
query: string,
language?: string,
system?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/mimo2',
            query: {
                'query': query,
                'language': language,
                'system': system,
            },
        });
    }

    /**
     * MiMo AI Ask
     * Chat with MiMo AI.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMimo2({
query,
language = 'id',
system,
}: {
query: string,
language?: string,
system?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/mimo2',
            query: {
                'query': query,
                'language': language,
                'system': system,
            },
        });
    }

    /**
     * MuslimAI Query
     * Ask a question and get answers from MuslimAI backed by Quranic passages
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static muslimai({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/muslimai',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Muslim AI Islamic & Quran Q&A Assistant
     * Ask questions about Islam, Quran, Hadith, and Islamic jurisprudence, answered with authentic scriptural references.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static muslimaiV2({
query,
lang,
}: {
/** Question or query about Islamic teachings or Quran **/
query: string,
/** Answer language (id or en, default: id) **/
lang?: 'id' | 'en',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/muslimai/v2',
            query: {
                'query': query,
                'lang': lang,
            },
        });
    }

    /**
     * Muslim AI Islamic & Quran Q&A Assistant
     * Ask questions about Islam, Quran, Hadith, and Islamic jurisprudence, answered with authentic scriptural references.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMuslimaiV2({
query,
lang,
}: {
/** Question or query about Islamic teachings or Quran **/
query: string,
/** Answer language (id or en, default: id) **/
lang?: 'id' | 'en',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/muslimai/v2',
            query: {
                'query': query,
                'lang': lang,
            },
        });
    }

    /**
     * NoteGPT AI Image and Tools Client
     * Check available models, query daily free quotas, inspect task status, and initialize image tasks on NoteGPT.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static notegpt({
action,
mode,
sessionId,
prompt,
image,
aspectRatio,
resolution,
cookie,
}: {
action?: string,
mode?: string,
sessionId?: string,
prompt?: string,
image?: string,
aspectRatio?: string,
resolution?: string,
cookie?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/notegpt',
            query: {
                'action': action,
                'mode': mode,
                'session_id': sessionId,
                'prompt': prompt,
                'image': image,
                'aspect_ratio': aspectRatio,
                'resolution': resolution,
                'cookie': cookie,
            },
        });
    }

    /**
     * NoteGPT AI Image and Tools Client
     * Check available models, query daily free quotas, inspect task status, and initialize image tasks on NoteGPT.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNotegpt({
action,
mode,
sessionId,
prompt,
image,
aspectRatio,
resolution,
cookie,
}: {
action?: string,
mode?: string,
sessionId?: string,
prompt?: string,
image?: string,
aspectRatio?: string,
resolution?: string,
cookie?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/notegpt',
            query: {
                'action': action,
                'mode': mode,
                'session_id': sessionId,
                'prompt': prompt,
                'image': image,
                'aspect_ratio': aspectRatio,
                'resolution': resolution,
                'cookie': cookie,
            },
        });
    }

    /**
     * Ai perplexity
     * This endpoint grants programmatic access to the Perplexity AI search engine via an advanced Server-Sent Events (SSE) integration. By supplying a standard text query, the system emulates a mobile client request, configuring specific parameters such as internet-enabled search and concise tone formatting. It actively streams and parses the incoming data, extracting the final textual answer alongside valuable metadata, related subqueries, and direct web source links. This API is highly recommended for developers needing an intelligent, search-backed conversational agent capable of real-time web querying and thorough citation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static perplexity({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/perplexity',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Get available Pollinations AI image generation models
     * Lists all available image generation models supported by Pollinations AI along with direct prompt generation URL templates.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pollinationsModels(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/pollinations/models',
        });
    }

    /**
     * Get available Pollinations AI image generation models
     * Lists all available image generation models supported by Pollinations AI along with direct prompt generation URL templates.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPollinationsModels(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/pollinations/models',
        });
    }

    /**
     * Generate Image from Text
     * Generates an image from a text prompt using Pollinations AI
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pollinationsText2Img({
prompt,
shape = 'square',
seed,
}: {
prompt: string,
shape?: 'square' | 'portrait' | 'landscape' | 'hd' | 'wide',
seed?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/pollinations/text2img',
            query: {
                'prompt': prompt,
                'shape': shape,
                'seed': seed,
            },
        });
    }

    /**
     * Ai pose-gen
     * This endpoint focuses on generating structured, pose-specific imagery using the Yimeta Pose model. It accepts a primary text prompt and an optional negative prompt to precisely guide the visual output.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static poseGen({
query,
negPrompt,
}: {
query: string,
negPrompt?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/pose-gen',
            query: {
                'query': query,
                'neg_prompt': negPrompt,
            },
        });
    }

    /**
     * Ai search-ai
     * This powerful endpoint utilizes WebSocket communication to interface with Searc.ai, generating comprehensive, web-sourced research reports from a single text query. Upon connection, it orchestrates complex AI agents to systematically scrape relevant websites, gather images, and compile detailed findings. It streams the progress—tracking associated costs, parsed pages, and discovered assets—before outputting a finalized textual report complete with source URLs and structured metadata. Developers should leverage this endpoint when building deep-research tools, analytical assistants, or automated data-gathering platforms that require extensive, multi-step web investigation.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static searchAi({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/search-ai',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Generate music using Sunora API
     * Generate AI music by providing title, prompt, and tags using Sunora API. May occasionally return 'Generation failed' if upstream credits are exhausted.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sunora(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/sunora',
        });
    }

    /**
     * Anime AI Art Generator (Photo to Anime)
     * Transform a photo (via URL, base64 data URI, or multipart/form-data file upload) into stylized anime artwork across 33 curated anime styles (Ghibli, Chibi, Manga, Cyberpunk, 90s Retro, Demon Blade, etc.). Returns JSON with generated image URLs or raw binary image when raw=true.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static toanime({
image,
style = 'anime',
lookId,
raw = false,
}: {
/** Image URL (or alias 'url') to transform into anime art. Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Target anime style ID (default: 'anime'). See /ai/toanime/styles for all 33 options. **/
style?: 'anime' | 'detective-adventure-days' | 'chibi' | 'ghibli' | 'urban-crime-legends' | 'anime-josei' | 'dreamy-candy-seduction-anime' | 'halloween-anime' | 'rose-garden' | 'manga' | 'school-life' | 'crayon-painting' | 'maid-coffee' | 'christmas-anime' | 'sweet-temptation' | 'seaside-summer-dreams' | 'anime-shounen' | 'eternal-spring' | 'angle-core' | 'ocean-sailor' | 'anime-magical-girl' | 'retro-90s' | 'anime-mermaid-romance' | 'cat-cosplay-anime' | 'cyberpunk' | 'idol' | 'kawaii' | 'epic-indian-fantasy' | 'character-sheet' | 'cursed-energy-chronicles' | 'easter-spring-anime' | 'demon-blade-legends' | 'thanksgiving-harvest-anime',
/** Optional upstream look preset identifier. **/
lookId?: string,
/** If true, downloads and returns the generated anime artwork directly as binary image bytes instead of JSON. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/toanime',
            query: {
                'image': image,
                'style': style,
                'lookId': lookId,
                'raw': raw,
            },
        });
    }

    /**
     * Anime AI Art Generator (Photo to Anime)
     * Transform a photo (via URL, base64 data URI, or multipart/form-data file upload) into stylized anime artwork across 33 curated anime styles (Ghibli, Chibi, Manga, Cyberpunk, 90s Retro, Demon Blade, etc.). Returns JSON with generated image URLs or raw binary image when raw=true.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postToanime({
image,
style = 'anime',
lookId,
raw = false,
formData,
}: {
/** Image URL (or alias 'url') to transform into anime art. Can also be uploaded as multipart/form-data file or JSON base64. **/
image?: string,
/** Target anime style ID (default: 'anime'). See /ai/toanime/styles for all 33 options. **/
style?: 'anime' | 'detective-adventure-days' | 'chibi' | 'ghibli' | 'urban-crime-legends' | 'anime-josei' | 'dreamy-candy-seduction-anime' | 'halloween-anime' | 'rose-garden' | 'manga' | 'school-life' | 'crayon-painting' | 'maid-coffee' | 'christmas-anime' | 'sweet-temptation' | 'seaside-summer-dreams' | 'anime-shounen' | 'eternal-spring' | 'angle-core' | 'ocean-sailor' | 'anime-magical-girl' | 'retro-90s' | 'anime-mermaid-romance' | 'cat-cosplay-anime' | 'cyberpunk' | 'idol' | 'kawaii' | 'epic-indian-fantasy' | 'character-sheet' | 'cursed-energy-chronicles' | 'easter-spring-anime' | 'demon-blade-legends' | 'thanksgiving-harvest-anime',
/** Optional upstream look preset identifier. **/
lookId?: string,
/** If true, downloads and returns the generated anime artwork directly as binary image bytes instead of JSON. **/
raw?: boolean,
formData?: {
/**
 * Photo file to transform into anime art
 */
image?: NazeMediaInput;
style?: 'anime' | 'detective-adventure-days' | 'chibi' | 'ghibli' | 'urban-crime-legends' | 'anime-josei' | 'dreamy-candy-seduction-anime' | 'halloween-anime' | 'rose-garden' | 'manga' | 'school-life' | 'crayon-painting' | 'maid-coffee' | 'christmas-anime' | 'sweet-temptation' | 'seaside-summer-dreams' | 'anime-shounen' | 'eternal-spring' | 'angle-core' | 'ocean-sailor' | 'anime-magical-girl' | 'retro-90s' | 'anime-mermaid-romance' | 'cat-cosplay-anime' | 'cyberpunk' | 'idol' | 'kawaii' | 'epic-indian-fantasy' | 'character-sheet' | 'cursed-energy-chronicles' | 'easter-spring-anime' | 'demon-blade-legends' | 'thanksgiving-harvest-anime';
lookId?: string;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/toanime',
            query: {
                'image': image,
                'style': style,
                'lookId': lookId,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * Anime AI Art Generator - List Styles
     * Returns the full list of supported styles for the /ai/toanime photo-to-anime transformation endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static toanimeStyles(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/toanime/styles',
        });
    }

    /**
     * Ai waifu-ilustration
     * This specialized endpoint utilizes the Waifu Illustrious model to generate anime-style or character-focused illustrations. It accepts a mandatory text query via GET and applies premium access controls to restrict usage. The system swiftly processes the prompt and returns a direct link to the resulting artwork along with precise performance metrics. Developers building anime-centric platforms, character design tools, or digital art communities will find this API exceptionally tailored to their highly stylized image generation needs.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static waifuIlustration({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/waifu-ilustration',
            query: {
                'query': query,
            },
        });
    }

    /**
     * Ai webpilot
     * This endpoint provides access to the WebPilot AI search integration, allowing applications to perform intelligent, real-time web exploration based on a simple text query. Utilizing a simulated API connection, it processes a Server-Sent Events (SSE) stream to extract comprehensive chat responses alongside the specific internet sources used to compile the answer. This is an excellent tool for developers looking to add grounded, citation-backed web search capabilities and informative conversational outputs directly into their digital platforms.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static webpilot({
query,
}: {
query: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/webpilot',
            query: {
                'query': query,
            },
        });
    }

    /**
     * WOMBO Dream - Text-to-Image AI Art Generator
     * Generate AI artwork from a text prompt across 90 free WOMBO Dream styles (e.g. 'Realistic v4', 'Golden Hour v4', 'Anime v3', '3D v4', 'Dreamland v3', or numeric style ID).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wombo({
prompt,
style = 'Realistic v4',
aspectRatio = 'ratio_1',
raw = false,
}: {
/** Text prompt describing the image to generate **/
prompt: string,
/** Free style name or numeric ID (see /ai/wombo/styles?free=true) **/
style?: string,
/** Aspect ratio preset (default: ratio_1; see /ai/wombo/aspect-ratios) **/
aspectRatio?: string,
/** If true, returns the generated image binary directly **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/wombo',
            query: {
                'prompt': prompt,
                'style': style,
                'aspect_ratio': aspectRatio,
                'raw': raw,
            },
        });
    }

    /**
     * WOMBO Dream - Text-to-Image AI Art Generator
     * Generate AI artwork from a text prompt across 90 free WOMBO Dream styles (e.g. 'Realistic v4', 'Golden Hour v4', 'Anime v3', '3D v4', 'Dreamland v3', or numeric style ID).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWombo({
prompt,
style = 'Realistic v4',
aspectRatio = 'ratio_1',
raw = false,
requestBody,
}: {
/** Text prompt describing the image to generate **/
prompt: string,
/** Free style name or numeric ID (see /ai/wombo/styles?free=true) **/
style?: string,
/** Aspect ratio preset (default: ratio_1; see /ai/wombo/aspect-ratios) **/
aspectRatio?: string,
/** If true, returns the generated image binary directly **/
raw?: boolean,
requestBody?: {
prompt?: string;
style?: string;
aspect_ratio?: string;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/wombo',
            query: {
                'prompt': prompt,
                'style': style,
                'aspect_ratio': aspectRatio,
                'raw': raw,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * WOMBO Dream - List Aspect Ratios
     * Fetch supported aspect ratio presets (e.g. ratio_1 for 1:1, ratio_9_16 for 9:16) from WOMBO Dream.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static womboAspectRatios(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/wombo/aspect-ratios',
        });
    }

    /**
     * WOMBO Dream - Image-to-Image AI Art Generator
     * Transform an input photo (via URL, base64, or multipart/form-data) guided by a text prompt and WOMBO Dream art style (e.g. 'Anime v3', 'Realistic v4', 'Clay v3', or numeric style ID).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static womboImg2Img({
prompt,
image,
style = 'Anime v3',
weight = 0.5,
aspectRatio = 'ratio_1',
raw = false,
}: {
/** Prompt guiding the transformation **/
prompt: string,
/** Input image URL (or upload via multipart/form-data / JSON base64) **/
image?: string,
/** Free style name or numeric ID (see /ai/wombo/styles?free=true) **/
style?: string,
/** Input image influence weight from 0.0 to 1.0 (default: 0.5) **/
weight?: number,
/** Aspect ratio preset (default: ratio_1) **/
aspectRatio?: string,
/** If true, returns the generated image binary directly **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/wombo/img2img',
            query: {
                'image': image,
                'prompt': prompt,
                'style': style,
                'weight': weight,
                'aspect_ratio': aspectRatio,
                'raw': raw,
            },
        });
    }

    /**
     * WOMBO Dream - Image-to-Image AI Art Generator
     * Transform an input photo (via URL, base64, or multipart/form-data) guided by a text prompt and WOMBO Dream art style (e.g. 'Anime v3', 'Realistic v4', 'Clay v3', or numeric style ID).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWomboImg2Img({
prompt,
image,
style = 'Anime v3',
weight = 0.5,
aspectRatio = 'ratio_1',
raw = false,
formData,
}: {
/** Prompt guiding the transformation **/
prompt: string,
/** Input image URL (or upload via multipart/form-data / JSON base64) **/
image?: string,
/** Free style name or numeric ID (see /ai/wombo/styles?free=true) **/
style?: string,
/** Input image influence weight from 0.0 to 1.0 (default: 0.5) **/
weight?: number,
/** Aspect ratio preset (default: ratio_1) **/
aspectRatio?: string,
/** If true, returns the generated image binary directly **/
raw?: boolean,
formData?: {
image?: NazeMediaInput;
prompt?: string;
style?: string;
weight?: number;
aspect_ratio?: string;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/wombo/img2img',
            query: {
                'image': image,
                'prompt': prompt,
                'style': style,
                'weight': weight,
                'aspect_ratio': aspectRatio,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * WOMBO Dream - Random Prompt Suggestion
     * Get a random creative AI art prompt suggestion from WOMBO Dream.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static womboPromptSuggestion(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/wombo/prompt-suggestion',
        });
    }

    /**
     * WOMBO Dream - List Art Styles
     * Fetch the live catalog of WOMBO Dream art styles (90 free styles / 145 total). Pass free=true to filter only free styles.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static womboStyles({
free = false,
}: {
/** If true, returns only free styles usable without premium **/
free?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/wombo/styles',
            query: {
                'free': free,
            },
        });
    }

    /**
     * Detect AI-Generated Text via ZeroGPT
     * Analyzes text using ZeroGPT AI detection algorithms, returning fake score percentage, human score, word counts, highlights, and feedback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static zerogpt({
text,
}: {
/** The text content to analyze for AI-generated text. **/
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ai/zerogpt',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Detect AI-Generated Text via ZeroGPT
     * Analyzes text using ZeroGPT AI detection algorithms, returning fake score percentage, human score, word counts, highlights, and feedback.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postZerogpt({
text,
}: {
/** The text content to analyze for AI-generated text. **/
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/zerogpt',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Text to Image via ZonerAI
     * Generate 3 images from text prompt using ZonerAI API
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static zoneraiTxt2Img(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/ai/zonerai/txt2img',
        });
    }

}