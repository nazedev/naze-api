/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
import type { NazeMediaInput } from '../core/media';

export class CreateService {

    /**
     * Create absolute-cinema
     * This endpoint adds the popular 'Absolute Cinema' stylistic overlay to user-provided images. Following rigorous format checks and necessary conversions, the uploaded image buffer is passed through a dedicated processing module that composites the cinematic meme elements. The resulting JPEG image is streamed directly back to the client. This API is highly valuable for developers looking to inject trending, meme-based visual reactions into their chat applications, social platforms, or community forums with high fidelity and zero local rendering overhead.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static absoluteCinema({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/absolute-cinema',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Create absolute-cinema
     * This endpoint adds the popular 'Absolute Cinema' stylistic overlay to user-provided images. Following rigorous format checks and necessary conversions, the uploaded image buffer is passed through a dedicated processing module that composites the cinematic meme elements. The resulting JPEG image is streamed directly back to the client. This API is highly valuable for developers looking to inject trending, meme-based visual reactions into their chat applications, social platforms, or community forums with high fidelity and zero local rendering overhead.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAbsoluteCinema({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/absolute-cinema',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Art Institute Agents
     * Art Institute Agents API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artDesignArtInstituteAgents(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/art/design/art/institute/agents',
        });
    }

    /**
     * Art Institute Galleries
     * Art Institute Galleries API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artDesignArtInstituteGalleries(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/art/design/art/institute/galleries',
        });
    }

    /**
     * Art Institute Places
     * Art Institute Places API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artDesignArtInstitutePlaces(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/art/design/art/institute/places',
        });
    }

    /**
     * Art Institute Search
     * Search artworks. If q is omitted the default query is cats.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artDesignArtInstituteSearch({
q,
limit,
}: {
q?: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/art/design/art/institute/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Met Museum Objects All
     * Met Museum Objects catalog endpoint (filterable by departmentIds and limit).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artDesignMetMuseumObjectsAll({
departmentIds,
limit = 100,
}: {
/** Optional department ID filter (default: 11 - European Paintings for fast response) **/
departmentIds?: string,
/** Maximum object IDs returned (1-1000, default: 100) **/
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/art/design/met/museum/objects/all',
            query: {
                'departmentIds': departmentIds,
                'limit': limit,
            },
        });
    }

    /**
     * Art Institute Artworks
     * Get a list of artworks from the Art Institute of Chicago.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artworks({
limit,
}: {
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/artworks',
            query: {
                'limit': limit,
            },
        });
    }

    /**
     * Search Artworks
     * Search for artworks in the Art Institute of Chicago.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static artworksSearch({
q,
limit,
}: {
q: string,
limit?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/artworks/search',
            query: {
                'q': q,
                'limit': limit,
            },
        });
    }

    /**
     * Create attp
     * Render animated text locally as a GIF.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static attp({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/attp',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create attp2
     * Render animated text locally as a GIF.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static attp2({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/attp2',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create attp3
     * Render animated text locally as a GIF.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static attp3({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/attp3',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create attp4
     * Render animated text locally as a GIF.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static attp4({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/attp4',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Blur Face
     * Blur faces in an image.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blurface({
image,
formData,
}: {
image?: string,
formData?: {
image?: NazeMediaInput;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/blurface',
            query: {
                'image': image,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * Create brat
     * Render text locally as a 512 x 512 PNG in Brat style.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static brat({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/brat',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create brat video
     * Generate animated brat video (streamed as GIF)
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bratVideo({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/brat-video',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create brat2
     * Render text as a 500 x 500 Brat PNG using the primary renderer with local backup.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static brat2({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/brat2',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create brat3
     * This endpoint renders text into the iconic, highly recognizable 'Brat' style image aesthetic. By securely proxying the raw text query to an external rendering service, it rapidly returns the generated graphic as a raw PNG buffer. The integrated caching mechanism (ETag) intelligently avoids regenerating identical requests, significantly improving response times and minimizing external API usage. Content creators and social media application developers will find this tool perfect for injecting trendy, meme-style text graphics directly into their platforms with zero rendering overhead.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static brat3({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/brat3',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create brat4
     * This endpoint renders text into the iconic, highly recognizable 'Brat' style image aesthetic. By securely proxying the raw text query to an external rendering service, it rapidly returns the generated graphic as a raw PNG buffer. The integrated caching mechanism (ETag) intelligently avoids regenerating identical requests, significantly improving response times and minimizing external API usage. Content creators and social media application developers will find this tool perfect for injecting trendy, meme-style text graphics directly into their platforms with zero rendering overhead.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static brat4({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/brat4',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Generate Carbon Image (GET)
     * Generate a beautiful image of your source code using Carbon.\n\n**⚠️ Catatan:** Input text field bawaan Swagger UI untuk method GET membuang karakter 'Enter' (*newline*). Jika ingin *paste* kode multi-baris melalui Swagger, **gunakan method POST di bawah**.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static carbon({
code,
theme,
language,
backgroundColor,
exportSize,
}: {
code: string,
theme?: string,
language?: string,
backgroundColor?: string,
/** Image resolution scale (1x, 2x, 3x, 4x, 5x) **/
exportSize?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/carbon',
            query: {
                'code': code,
                'theme': theme,
                'language': language,
                'backgroundColor': backgroundColor,
                'exportSize': exportSize,
            },
        });
    }

    /**
     * Generate Carbon Image (POST)
     * Kirim request menggunakan POST agar bisa leluasa melakukan Paste kode multi-baris pada textarea berukuran besar tanpa merusak *Enter* (*newlines*).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCarbon({
requestBody,
}: {
requestBody?: {
code: string;
theme?: string;
language?: string;
backgroundColor?: string;
exportSize?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/carbon',
            body: requestBody,
            mediaType: 'application/json',
        });
    }

    /**
     * Carbon Supported Options
     * Get all supported languages and themes for local carbon.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static carbonOptions(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/carbon/options',
        });
    }

    /**
     * Color Information
     * Get detailed information about a color (RGB, HSL, CMYK, name, etc) from a hex code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static color({
hex,
}: {
hex: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/color',
            query: {
                'hex': hex,
            },
        });
    }

    /**
     * Color Contrast Checker
     * Compare two RGB hex colors using relative luminance. Pass indicates a ratio of at least 4.5.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorContrast({
foreground,
background,
}: {
foreground?: string,
background?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/color/contrast',
            query: {
                'foreground': foreground,
                'background': background,
            },
        });
    }

    /**
     * CSS Gradient Generator
     * Generate CSS gradient string from colors.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorGradient({
colors,
direction,
}: {
colors: string,
direction?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/color/gradient',
            query: {
                'colors': colors,
                'direction': direction,
            },
        });
    }

    /**
     * Color Inverter & Complementary
     * Get the exact inverted (negative) and complementary HEX color of a given HEX code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorInvert({
hex,
}: {
hex: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/color/invert',
            query: {
                'hex': hex,
            },
        });
    }

    /**
     * Color Name from HEX
     * Get the name of a color from its hex code.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorName({
hex,
}: {
hex: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/color/name',
            query: {
                'hex': hex,
            },
        });
    }

    /**
     * Color Palette Generator
     * Generates a 6-color palette based on a hex color and color scheme mode.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorPalette({
hex,
mode,
}: {
hex?: string,
mode?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/color/palette',
            query: {
                'hex': hex,
                'mode': mode,
            },
        });
    }

    /**
     * AI Color Palette
     * Generate a 5-color palette using Colormind AI. Optionally provide starting RGB colors (e.g., [[255,0,0],"N","N","N","N"]).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colormind({
input,
}: {
input?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/colormind',
            query: {
                'input': input,
            },
        });
    }

    /**
     * Compress Image
     * Compress JPG, PNG, SVG or GIF with the best quality and compression.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static compress({
image,
formData,
}: {
image?: string,
formData?: {
image?: NazeMediaInput;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/compress',
            query: {
                'image': image,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * Convert Photo to Cartoon (ImgEdit)
     * The specific style.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static convphoto({
template,
style,
image,
}: {
template: 'sketch_v2' | 'anime',
style: string,
image?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/convphoto',
            query: {
                'image': image,
                'template': template,
                'style': style,
            },
        });
    }

    /**
     * Convert Photo to Cartoon (ImgEdit)
     * The specific style.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postConvphoto({
template,
style,
image,
formData,
}: {
template: 'sketch_v2' | 'anime',
style: string,
image?: string,
formData?: {
image?: NazeMediaInput;
template?: string;
style?: string;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/convphoto',
            query: {
                'image': image,
                'template': template,
                'style': style,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * DiceBear Avatar
     * Generate procedural avatars from a seed string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dicebear({
seed,
style,
}: {
seed: string,
style?: 'adventurer' | 'bottts' | 'pixel-art' | 'identicon' | 'fun-emoji',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/dicebear',
            query: {
                'seed': seed,
                'style': style,
            },
        });
    }

    /**
     * Placeholder Image Generator
     * Generate a placeholder image URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dummyimage({
width,
height,
bg,
fg,
text,
redirect,
}: {
width: number,
height: number,
bg?: string,
fg?: string,
text?: string,
redirect?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/dummyimage',
            query: {
                'width': width,
                'height': height,
                'bg': bg,
                'fg': fg,
                'text': text,
                'redirect': redirect,
            },
        });
    }

    /**
     * Google Emoji Kitchen Mixer
     * Combine two emojis into a fused sticker image using Google Emoji Kitchen.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static emojimixV2({
emoji1,
emoji2,
}: {
emoji1: string,
emoji2?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/emojimix/v2',
            query: {
                'emoji1': emoji1,
                'emoji2': emoji2,
            },
        });
    }

    /**
     * Google Emoji Kitchen Mixer
     * Combine two emojis into a fused sticker image using Google Emoji Kitchen.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postEmojimixV2({
emoji1,
emoji2,
}: {
emoji1: string,
emoji2?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/emojimix/v2',
            query: {
                'emoji1': emoji1,
                'emoji2': emoji2,
            },
        });
    }

    /**
     * Face Swap (ImgEdit)
     * The face image file.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static faceswap({
image1,
image2,
}: {
image1?: string,
image2?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/faceswap',
            query: {
                'image1': image1,
                'image2': image2,
            },
        });
    }

    /**
     * Face Swap (ImgEdit)
     * The face image file.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFaceswap({
image1,
image2,
formData,
}: {
image1?: string,
image2?: string,
formData?: {
image1?: NazeMediaInput;
image2?: NazeMediaInput;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/faceswap',
            query: {
                'image1': image1,
                'image2': image2,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * Create fake-story
     * This endpoint dynamically generates a customized image asset based on the provided input parameters. It securely proxies the generation request to a dedicated external service, efficiently handling the resulting binary data stream. Integrated ETag caching ensures optimal performance by bypassing redundant rendering for identical queries. Developers can seamlessly integrate this robust tool to enhance visual engagement and provide dynamic graphical content within their applications, all without the overhead of complex client-side image processing.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fakeStory({
username,
caption,
profile,
}: {
username: string,
caption: string,
profile: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/fake-story',
            query: {
                'username': username,
                'caption': caption,
                'profile': profile,
            },
        });
    }

    /**
     * Create fake-tweet
     * This endpoint dynamically generates a customized image asset based on the provided input parameters. It securely proxies the generation request to a dedicated external service, efficiently handling the resulting binary data stream. Integrated ETag caching ensures optimal performance by bypassing redundant rendering for identical queries. Developers can seamlessly integrate this robust tool to enhance visual engagement and provide dynamic graphical content within their applications, all without the overhead of complex client-side image processing.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fakeTweet({
username,
fullname,
profile,
comment,
}: {
username: string,
fullname: string,
profile: string,
comment: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/fake-tweet',
            query: {
                'username': username,
                'fullname': fullname,
                'profile': profile,
                'comment': comment,
            },
        });
    }

    /**
     * Fake GoPay Balance Screenshot Generator
     * Generate realistic custom GoPay wallet balance UI screenshot images with customizable balance, coins, expenses, and month label.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fakeGopay({
saldo,
koin,
terpakai,
bulan,
}: {
saldo?: string,
koin?: string,
terpakai?: string,
bulan?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/fake/gopay',
            query: {
                'saldo': saldo,
                'koin': koin,
                'terpakai': terpakai,
                'bulan': bulan,
            },
        });
    }

    /**
     * Fake GoPay Balance Screenshot Generator
     * Generate realistic custom GoPay wallet balance UI screenshot images with customizable balance, coins, expenses, and month label.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFakeGopay({
saldo,
koin,
terpakai,
bulan,
}: {
saldo?: string,
koin?: string,
terpakai?: string,
bulan?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/fake/gopay',
            query: {
                'saldo': saldo,
                'koin': koin,
                'terpakai': terpakai,
                'bulan': bulan,
            },
        });
    }

    /**
     * Fake Instagram Quick Chat (IGQC) Screenshot Generator
     * Generate authentic-looking Instagram Quick Chat (IGQC) direct message screenshot with custom text, optional image, and Apple emoji reactions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fakeIgqc({
txt,
imgUrl,
menuTimeStr,
}: {
/** Chat text message content with emoji support **/
txt: string,
/** Optional image attachment URL or base64 data URI **/
imgUrl?: string,
/** Timestamp label displayed at the bottom bar (default: SAB 15.28) **/
menuTimeStr?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/fake/igqc',
            query: {
                'txt': txt,
                'imgUrl': imgUrl,
                'menuTimeStr': menuTimeStr,
            },
        });
    }

    /**
     * Fake Instagram Quick Chat (IGQC) Screenshot Generator
     * Generate authentic-looking Instagram Quick Chat (IGQC) direct message screenshot with custom text, optional image, and Apple emoji reactions.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFakeIgqc({
txt,
imgUrl,
menuTimeStr,
}: {
/** Chat text message content with emoji support **/
txt: string,
/** Optional image attachment URL or base64 data URI **/
imgUrl?: string,
/** Timestamp label displayed at the bottom bar (default: SAB 15.28) **/
menuTimeStr?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/fake/igqc',
            query: {
                'txt': txt,
                'imgUrl': imgUrl,
                'menuTimeStr': menuTimeStr,
            },
        });
    }

    /**
     * Website Favicon
     * Get the highest resolution favicon for a domain name. Returns the image directly or as a URL.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static favicon({
domain,
redirect,
}: {
domain: string,
redirect?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/favicon',
            query: {
                'domain': domain,
                'redirect': redirect,
            },
        });
    }

    /**
     * Image EXIF and Metadata Extractor
     * Extract complete EXIF headers, camera specifications, capture settings, and GPS geolocation coordinates from an image URL or base64 string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static imageExif({
url,
image,
}: {
url?: string,
image?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/image-exif',
            query: {
                'url': url,
                'image': image,
            },
        });
    }

    /**
     * Image EXIF and Metadata Extractor
     * Extract complete EXIF headers, camera specifications, capture settings, and GPS geolocation coordinates from an image URL or base64 string.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postImageExif({
url,
image,
}: {
url?: string,
image?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/image-exif',
            query: {
                'url': url,
                'image': image,
            },
        });
    }

    /**
     * Convert Image to JPG
     * The image file to convert to JPG.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static image2Jpg({
image,
formData,
}: {
image?: string,
formData?: {
image?: NazeMediaInput;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/image2jpg',
            query: {
                'image': image,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * Convert Image to PNG
     * The image file to convert to PNG.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static image2Png({
image,
formData,
}: {
image?: string,
formData?: {
image?: NazeMediaInput;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/image2png',
            query: {
                'image': image,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * Create iqc
     * This endpoint generates specialized custom quotes specifically tailored for interactive or specific use cases based on a provided text query. It acts as a reliable proxy to an external generative service, efficiently streaming the resulting PNG buffer directly to the client. By utilizing ETag caching based on the input text, it ensures rapid delivery for repeated identical requests. This is particularly useful for bot developers seeking to integrate dynamic, visually appealing quote generation features without maintaining complex client-side rendering engines.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static iqc({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/iqc',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create meme
     * This endpoint enables the dynamic generation of classic top-and-bottom text memes. By supplying an image buffer alongside text parameters, the system processes the raw image, intelligently manages WebP conversion if necessary, and overlays the custom text utilizing predefined meme styling rules. The final composited meme is then returned directly as a JPEG binary stream. This functionality is ideal for applications seeking to integrate seamless, on-the-fly meme creation using user-uploaded or dynamically sourced images with minimal latency.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static meme({
url,
text,
text2,
}: {
url: string,
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/meme',
            query: {
                'url': url,
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Create meme
     * This endpoint enables the dynamic generation of classic top-and-bottom text memes. By supplying an image buffer alongside text parameters, the system processes the raw image, intelligently manages WebP conversion if necessary, and overlays the custom text utilizing predefined meme styling rules. The final composited meme is then returned directly as a JPEG binary stream. This functionality is ideal for applications seeking to integrate seamless, on-the-fly meme creation using user-uploaded or dynamically sourced images with minimal latency.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMeme({
url,
text,
text2,
}: {
url: string,
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/meme',
            query: {
                'url': url,
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Create meme2
     * This endpoint provides an alternative meme generation method utilizing the external memegen.link API. It requires an image URL and up to two text parameters to create a custom meme. By securely proxying the request to the external provider, it retrieves the generated graphic and directly streams the resulting JPEG buffer back to the user with appropriate caching headers. Developers can utilize this streamlined service for effortless, reliable meme creation without needing to manage heavy, complex client-side image processing or overlay logic.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static meme2({
url,
text,
text2,
}: {
url?: string,
text?: string,
text2?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/meme2',
            query: {
                'url': url,
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Create meme2
     * This endpoint provides an alternative meme generation method utilizing the external memegen.link API. It requires an image URL and up to two text parameters to create a custom meme. By securely proxying the request to the external provider, it retrieves the generated graphic and directly streams the resulting JPEG buffer back to the user with appropriate caching headers. Developers can utilize this streamlined service for effortless, reliable meme creation without needing to manage heavy, complex client-side image processing or overlay logic.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMeme2({
url,
text,
text2,
}: {
url?: string,
text?: string,
text2?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/meme2',
            query: {
                'url': url,
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Met Museum Departments
     * Get a list of all valid departments from the Metropolitan Museum of Art.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metmuseumDepartments(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/metmuseum/departments',
        });
    }

    /**
     * Met Museum Object
     * Get details of a specific art object by ID.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metmuseumObject({
id,
}: {
id: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/metmuseum/object',
            query: {
                'id': id,
            },
        });
    }

    /**
     * Noise Background Generator
     * Generate a noisy background image with a specific hex color.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static noise({
hex,
redirect,
}: {
hex?: string,
redirect?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/noise',
            query: {
                'hex': hex,
                'redirect': redirect,
            },
        });
    }

    /**
     * Generate Nulis Image
     * This endpoint dynamically generates realistic handwriting images on notebook or folio paper based on a provided text query. It validates the requested writing mode (such as 'nuliskiri' or 'foliokanan') and ensures the text does not exceed character limits before securely proxying the data to an external generation service. The resulting JPEG image, closely resembling actual handwritten notes, is returned inline with ETag caching. This feature is particularly useful for educational bots or novelty applications seeking to automate the creation of realistic handwritten assignments.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nulisBymode({
mode,
text,
}: {
mode: 'nuliskiri' | 'nuliskanan' | 'foliokiri' | 'foliokanan',
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/nulis/{mode}',
            path: {
                'mode': mode,
            },
            query: {
                'text': text,
            },
        });
    }

    /**
     * Generate Nulis Image
     * This endpoint dynamically generates realistic handwriting images on notebook or folio paper based on a provided text query. It validates the requested writing mode (such as 'nuliskiri' or 'foliokanan') and ensures the text does not exceed character limits before securely proxying the data to an external generation service. The resulting JPEG image, closely resembling actual handwritten notes, is returned inline with ETag caching. This feature is particularly useful for educational bots or novelty applications seeking to automate the creation of realistic handwritten assignments.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNulisBymode({
mode,
text,
}: {
mode: 'nuliskiri' | 'nuliskanan' | 'foliokiri' | 'foliokanan',
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/nulis/{mode}',
            path: {
                'mode': mode,
            },
            query: {
                'text': text,
            },
        });
    }

    /**
     * Generate Nulis Image (Fallback)
     * This robust fallback endpoint provides native, server-side handwriting generation utilizing the '@napi-rs/canvas' library. It seamlessly parses the input text, applies the custom 'Indie Flower' font, and algorithmically calculates precise coordinates, line heights, and word wrapping to accurately render text onto predefined background templates (folio or standard notebook). By generating the PNG buffer entirely in-house without relying on external services, developers are guaranteed a reliable, high-performance, and fully customizable handwriting simulation ideal for offline-capable or heavily scaled applications.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nulis2Bymode({
mode,
text,
}: {
mode: 'nuliskiri' | 'nuliskanan' | 'foliokiri' | 'foliokanan',
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/nulis2/{mode}',
            path: {
                'mode': mode,
            },
            query: {
                'text': text,
            },
        });
    }

    /**
     * Generate Nulis Image (Fallback)
     * This robust fallback endpoint provides native, server-side handwriting generation utilizing the '@napi-rs/canvas' library. It seamlessly parses the input text, applies the custom 'Indie Flower' font, and algorithmically calculates precise coordinates, line heights, and word wrapping to accurately render text onto predefined background templates (folio or standard notebook). By generating the PNG buffer entirely in-house without relying on external services, developers are guaranteed a reliable, high-performance, and fully customizable handwriting simulation ideal for offline-capable or heavily scaled applications.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNulis2Bymode({
mode,
text,
}: {
mode: 'nuliskiri' | 'nuliskanan' | 'foliokiri' | 'foliokanan',
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/nulis2/{mode}',
            path: {
                'mode': mode,
            },
            query: {
                'text': text,
            },
        });
    }

    /**
     * Periodic Table Cutout Sticker Meme PNG Generator
     * Create transparent PNG cutout-sticker meme images combining ransom-style uppercase boxes, colored chemical element pills, periodic table element tiles ([C][U][Te] or {CUTE}), and Apple emojis.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static periodicMeme({
text,
elements,
bg,
maxWidth,
raw,
}: {
/** Input text. Use ALL CAPS for bold cutout boxes, element names (carbon, uranium) for tinted pills, [C][U][Te] or {CUTE} for periodic table tiles, [PHRASE] for grouped multi-word boxes, and emojis. **/
text: string,
/** Optional comma-separated words to automatically decompose into periodic table tiles (e.g. CUTE) **/
elements?: string,
/** Optional background color (default: transparent) **/
bg?: string,
/** Maximum line width in pixels before wrapping (default: 880, range: 200-2000) **/
maxWidth?: number,
/** If true, returns raw PNG binary instead of JSON base64 response **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/periodic-meme',
            query: {
                'text': text,
                'elements': elements,
                'bg': bg,
                'max_width': maxWidth,
                'raw': raw,
            },
        });
    }

    /**
     * Periodic Table Cutout Sticker Meme PNG Generator
     * Create transparent PNG cutout-sticker meme images combining ransom-style uppercase boxes, colored chemical element pills, periodic table element tiles ([C][U][Te] or {CUTE}), and Apple emojis.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPeriodicMeme({
text,
elements,
bg,
maxWidth,
raw,
}: {
/** Input text. Use ALL CAPS for bold cutout boxes, element names (carbon, uranium) for tinted pills, [C][U][Te] or {CUTE} for periodic table tiles, [PHRASE] for grouped multi-word boxes, and emojis. **/
text: string,
/** Optional comma-separated words to automatically decompose into periodic table tiles (e.g. CUTE) **/
elements?: string,
/** Optional background color (default: transparent) **/
bg?: string,
/** Maximum line width in pixels before wrapping (default: 880, range: 200-2000) **/
maxWidth?: number,
/** If true, returns raw PNG binary instead of JSON base64 response **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/periodic-meme',
            query: {
                'text': text,
                'elements': elements,
                'bg': bg,
                'max_width': maxWidth,
                'raw': raw,
            },
        });
    }

    /**
     * Random High-Quality Photo
     * Get a random high-quality photo URL via Lorem Picsum (800x600).
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static photoRandom(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/photo/random',
        });
    }

    /**
     * Random Placeholder Image
     * Get a random placeholder image URL from Lorem Picsum.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static picsum({
width,
height,
id,
grayscale,
blur,
}: {
width?: number,
height?: number,
id?: number,
grayscale?: boolean,
blur?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/picsum',
            query: {
                'width': width,
                'height': height,
                'id': id,
                'grayscale': grayscale,
                'blur': blur,
            },
        });
    }

    /**
     * Picsum Image List
     * Get a list of available images from Lorem Picsum.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static picsumList({
limit,
page,
}: {
limit?: number,
page?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/picsum/list',
            query: {
                'limit': limit,
                'page': page,
            },
        });
    }

    /**
     * Create qc
     * Render a quote locally as PNG using text, name and an optional avatar URL. Text limit is 4096 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qc({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/qc',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create qc
     * Render a quote locally as PNG using text, name and an optional avatar URL. Text limit is 4096 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postQc({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/qc',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create qc2
     * Render a quote locally as PNG using text, name and an optional avatar URL. Text limit is 4096 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qc2({
text,
name,
avatar,
}: {
text: string,
name?: string,
avatar?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/qc2',
            query: {
                'text': text,
                'name': name,
                'avatar': avatar,
            },
        });
    }

    /**
     * Create qc2
     * Render a quote locally as PNG using text, name and an optional avatar URL. Text limit is 4096 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postQc2({
text,
name,
avatar,
}: {
text: string,
name?: string,
avatar?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/qc2',
            query: {
                'text': text,
                'name': name,
                'avatar': avatar,
            },
        });
    }

    /**
     * Create qc3
     * Render a quote locally as PNG using text, name and an optional avatar URL. Text limit is 4096 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static qc3({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/qc3',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create qc3
     * Render a quote locally as PNG using text, name and an optional avatar URL. Text limit is 4096 characters.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postQc3({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/qc3',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Remove Background
     * Remove the background from an image.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static removebg({
image,
formData,
}: {
image?: string,
formData?: {
image?: NazeMediaInput;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/removebg',
            query: {
                'image': image,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Background Remover V2 (Fast Transparent PNG)
     * Remove background from any image (via URL, base64, or multipart/form-data file upload) and return a transparent PNG URL or raw binary PNG when raw=true.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static removebgV2({
image,
raw = false,
}: {
image?: string,
/** If true, returns the transparent PNG binary directly. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/removebg-v2',
            query: {
                'image': image,
                'raw': raw,
            },
        });
    }

    /**
     * AI Background Remover V2 (Fast Transparent PNG)
     * Remove background from any image (via URL, base64, or multipart/form-data file upload) and return a transparent PNG URL or raw binary PNG when raw=true.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRemovebgV2({
image,
raw = false,
formData,
}: {
image?: string,
/** If true, returns the transparent PNG binary directly. **/
raw?: boolean,
formData?: {
image?: NazeMediaInput;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/removebg-v2',
            query: {
                'image': image,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * Image Optimizer
     * Optimize an image size using ReSmush.it API. Supports JPG, PNG, GIF.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static resmush({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/resmush',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Robot Avatar Generator
     * Generate a unique robot, alien, or monster avatar from any text.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static robohash({
text,
set,
}: {
text: string,
set?: 'set1' | 'set2' | 'set3' | 'set4' | 'set5',
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/robohash',
            query: {
                'text': text,
                'set': set,
            },
        });
    }

    /**
     * Create skin-tone (Anime)
     * This endpoint provides an advanced image processing capability specifically tuned to detect and dynamically alter skin tones in anime-style illustrations...
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static skinTone({
url,
style,
}: {
url: string,
style?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/skin-tone',
            query: {
                'url': url,
                'style': style,
            },
        });
    }

    /**
     * Create skin-tone (Anime)
     * This endpoint provides an advanced image processing capability specifically tuned to detect and dynamically alter skin tones in anime-style illustrations...
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSkinTone({
url,
style,
}: {
url: string,
style?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/skin-tone',
            query: {
                'url': url,
                'style': style,
            },
        });
    }

    /**
     * List skin-tone styles
     * This endpoint returns a list of available skin-tone styles for the create skin-tone endpoint...
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static skinToneStyles(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/skin-tone/styles',
        });
    }

    /**
     * List skin-tone styles
     * This endpoint returns a list of available skin-tone styles for the create skin-tone endpoint...
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSkinToneStyles(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/skin-tone/styles',
        });
    }

    /**
     * Create skin-tone2 (Anime)
     * This endpoint elevates anime-style skin tone modification by integrating TensorFlow-powered body segmentation via MediaPipe...
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static skinTone2({
url,
style,
}: {
url: string,
style?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/skin-tone2',
            query: {
                'url': url,
                'style': style,
            },
        });
    }

    /**
     * Create skin-tone2 (Anime)
     * This endpoint elevates anime-style skin tone modification by integrating TensorFlow-powered body segmentation via MediaPipe...
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSkinTone2({
url,
style,
}: {
url: string,
style?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/skin-tone2',
            query: {
                'url': url,
                'style': style,
            },
        });
    }

    /**
     * Create skin-tone3 (Human)
     * This endpoint is specifically calibrated for real human photos, utilizing TensorFlow body segmentation combined with real human skin heuristics (Peer et al.). It ignores anime-specific color constraints to accurately modify the skin tone of real people while preserving eye, teeth, and background integrity.
 *
 * **Popular Styles:** `obsidian`, `african`, `afro`, `darkblack`, `nagatoro`, `genshin`, `pale`
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static skinTone3({
url,
style,
}: {
url: string,
style?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/skin-tone3',
            query: {
                'url': url,
                'style': style,
            },
        });
    }

    /**
     * Create skin-tone3 (Human)
     * This endpoint is specifically calibrated for real human photos, utilizing TensorFlow body segmentation combined with real human skin heuristics (Peer et al.). It ignores anime-specific color constraints to accurately modify the skin tone of real people while preserving eye, teeth, and background integrity.
 *
 * **Popular Styles:** `obsidian`, `african`, `afro`, `darkblack`, `nagatoro`, `genshin`, `pale`
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSkinTone3({
url,
style,
}: {
url: string,
style?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/skin-tone3',
            query: {
                'url': url,
                'style': style,
            },
        });
    }

    /**
     * Text Match Cut Video Generator
     * Generate newspaper clipping text match cut video animations from text with sound effects and customizable aspect ratio.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static textMatchcut({
text,
ratio,
sound,
}: {
text: string,
ratio?: string,
sound?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/text/matchcut',
            query: {
                'text': text,
                'ratio': ratio,
                'sound': sound,
            },
        });
    }

    /**
     * Text Match Cut Video Generator
     * Generate newspaper clipping text match cut video animations from text with sound effects and customizable aspect ratio.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTextMatchcut({
text,
ratio,
sound,
}: {
text: string,
ratio?: string,
sound?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/text/matchcut',
            query: {
                'text': text,
                'ratio': ratio,
                'sound': sound,
            },
        });
    }

    /**
     * Create triggered
     * This endpoint generates the widely recognized 'Triggered' animated or stylistic overlay effect based on a provided avatar or image URL. By cleanly interfacing with the Some-Random-API canvas service, it proxies the generation process and pipes the resulting image data back to the user. This simple yet highly engaging API is exceptionally useful for Discord bots, chat applications, and social community platforms seeking to provide users with instant, humorous visual reactions derived dynamically from their profile pictures.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static triggered({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/triggered',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Create triggered
     * This endpoint generates the widely recognized 'Triggered' animated or stylistic overlay effect based on a provided avatar or image URL. By cleanly interfacing with the Some-Random-API canvas service, it proxies the generation process and pipes the resulting image data back to the user. This simple yet highly engaging API is exceptionally useful for Discord bots, chat applications, and social community platforms seeking to provide users with instant, humorous visual reactions derived dynamically from their profile pictures.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTriggered({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/triggered',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Create ttp
     * This endpoint converts plain text queries into expressive, stylized text-to-picture (TTP) PNG images. It efficiently routes requests to an external generation provider and seamlessly handles the binary image stream back to the user. With robust caching utilizing SHA1-hashed ETags based on the input text, it dramatically enhances performance for duplicate requests. This capability is exceptionally valuable for messaging bots and chat platforms that require quick, lightweight, and visually distinct text stickers to enhance user engagement and conversation aesthetics.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ttp({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/ttp',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create ttp2
     * This endpoint converts plain text queries into expressive, stylized text-to-picture (TTP) PNG images. It efficiently routes requests to an external generation provider and seamlessly handles the binary image stream back to the user. With robust caching utilizing SHA1-hashed ETags based on the input text, it dramatically enhances performance for duplicate requests. This capability is exceptionally valuable for messaging bots and chat platforms that require quick, lightweight, and visually distinct text stickers to enhance user engagement and conversation aesthetics.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ttp2({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/ttp2',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Create ttp3
     * This endpoint converts plain text queries into expressive, stylized text-to-picture (TTP) PNG images. It efficiently routes requests to an external generation provider and seamlessly handles the binary image stream back to the user. With robust caching utilizing SHA1-hashed ETags based on the input text, it dramatically enhances performance for duplicate requests. This capability is exceptionally valuable for messaging bots and chat platforms that require quick, lightweight, and visually distinct text stickers to enhance user engagement and conversation aesthetics.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ttp3({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/ttp3',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Upscale Image
     * Upscale image 2x or 4x without losing quality.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static upscale({
image,
scale = 2,
formData,
}: {
image?: string,
scale?: 2 | 4,
formData?: {
image?: NazeMediaInput;
scale?: 2 | 4;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/upscale',
            query: {
                'image': image,
                'scale': scale,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * AI Image Upscaler (ESRGAN 2x / 4x)
     * Upscale an image (via URL, base64, or multipart/form-data file upload) by 2x or 4x using ESRGAN photo/anime super-resolution.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static upscaleEsrgan({
image,
scale = '2',
mode = 'photo',
raw = false,
}: {
image?: string,
scale?: '2' | '4',
mode?: 'photo' | 'anime',
/** If true, returns the upscaled image binary directly. **/
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/upscale-esrgan',
            query: {
                'image': image,
                'scale': scale,
                'mode': mode,
                'raw': raw,
            },
        });
    }

    /**
     * AI Image Upscaler (ESRGAN 2x / 4x)
     * Upscale an image (via URL, base64, or multipart/form-data file upload) by 2x or 4x using ESRGAN photo/anime super-resolution.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postUpscaleEsrgan({
image,
scale = '2',
mode = 'photo',
raw = false,
formData,
}: {
image?: string,
scale?: '2' | '4',
mode?: 'photo' | 'anime',
/** If true, returns the upscaled image binary directly. **/
raw?: boolean,
formData?: {
image?: NazeMediaInput;
scale?: '2' | '4';
mode?: 'photo' | 'anime';
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/upscale-esrgan',
            query: {
                'image': image,
                'scale': scale,
                'mode': mode,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * ImgLarger AI Image Upscaler (2x / 4x)
     * Upscale images by 2x or 4x using ImgLarger AI Upscaler. Accepts image URL, base64 data URI, or multipart/form-data file upload.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static upscaleImglarger({
image,
scale = 2,
raw = false,
}: {
image?: string,
scale?: 2 | 4,
raw?: boolean,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/upscale-imglarger',
            query: {
                'image': image,
                'scale': scale,
                'raw': raw,
            },
        });
    }

    /**
     * ImgLarger AI Image Upscaler (2x / 4x)
     * Upscale images by 2x or 4x using ImgLarger AI Upscaler. Accepts image URL, base64 data URI, or multipart/form-data file upload.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postUpscaleImglarger({
image,
scale = 2,
raw = false,
formData,
}: {
image?: string,
scale?: 2 | 4,
raw?: boolean,
formData?: {
image?: NazeMediaInput;
scale?: 2 | 4;
raw?: boolean;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/upscale-imglarger',
            query: {
                'image': image,
                'scale': scale,
                'raw': raw,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * Random Wallpaper URL
     * Generate a random wallpaper URL at 1920x1080 resolution via Lorem Picsum.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wallpaper(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/wallpaper',
        });
    }

    /**
     * Create wasted
     * This endpoint applies the iconic 'Wasted' visual effect popularized by gaming culture to any provided image. It accepts an image buffer, performs format validation (including automatic WebP to JPEG conversion), and utilizes a specialized image processing function to seamlessly overlay the 'Wasted' graphic. The processed JPEG image is then returned inline, making this API perfect for entertainment applications or social platforms looking to add humorous, automated gaming-style photo filters directly to user-generated content.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wasted({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/create/wasted',
            query: {
                'url': url,
            },
        });
    }

    /**
     * Create wasted
     * This endpoint applies the iconic 'Wasted' visual effect popularized by gaming culture to any provided image. It accepts an image buffer, performs format validation (including automatic WebP to JPEG conversion), and utilizes a specialized image processing function to seamlessly overlay the 'Wasted' graphic. The processed JPEG image is then returned inline, making this API perfect for entertainment applications or social platforms looking to add humorous, automated gaming-style photo filters directly to user-generated content.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWasted({
url,
}: {
url: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/create/wasted',
            query: {
                'url': url,
            },
        });
    }

}