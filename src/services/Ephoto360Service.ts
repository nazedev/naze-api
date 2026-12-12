/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class Ephoto360Service {

    /**
     * 1917 Effect
     * Generate an ephoto360 image with the 1917 effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/1917',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Anonymous Neon Effect
     * Generate an ephoto360 image with the Anonymous Neon effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static anonymousNeon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/anonymous-neon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Avengers Effect
     * Generate an ephoto360 image with the Avengers effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static avengers({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/avengers',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Ballon Effect
     * Generate an ephoto360 image with the Ballon effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ballon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/ballon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Black And White Effect
     * Generate an ephoto360 image with the Black And White effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blackAndWhite({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/black-and-white',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Blackpink Effect
     * Generate an ephoto360 image with the Blackpink effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blackpink({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/blackpink',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Blackpink Logo Effect
     * Generate an ephoto360 image with the Blackpink Logo effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blackpinkLogo({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/blackpink-logo',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Blackpink2 Effect
     * Generate an ephoto360 image with the Blackpink2 effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blackpink2({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/blackpink2',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Bokeh Style Effect
     * Generate an ephoto360 image with the Bokeh Style effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bokehStyle({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/bokeh-style',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Captain America Effect
     * Generate an ephoto360 image with the Captain America effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static captainAmerica({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/captain-america',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Chrome Effect
     * Generate an ephoto360 image with the Chrome effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chrome({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/chrome',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Cloud Effect
     * Generate an ephoto360 image with the Cloud effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cloud({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/cloud',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Clouds Effect
     * Generate an ephoto360 image with the Clouds effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static clouds({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/clouds',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Color Effect
     * Generate an ephoto360 image with the Color effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static color({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/color',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Colorfull Effect
     * Generate an ephoto360 image with the Colorfull effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorfull({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/colorfull',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Colorfull Glowing Effect
     * Generate an ephoto360 image with the Colorfull Glowing effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorfullGlowing({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/colorfull-glowing',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Colorfull Neon Effect
     * Generate an ephoto360 image with the Colorfull Neon effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colorfullNeon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/colorfull-neon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Colours Effect
     * Generate an ephoto360 image with the Colours effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static colours({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/colours',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Deadpool Effect
     * Generate an ephoto360 image with the Deadpool effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deadpool({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/deadpool',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Flares Effect
     * Generate an ephoto360 image with the Flares effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static flares({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/flares',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Futuristic Effect
     * Generate an ephoto360 image with the Futuristic effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static futuristic({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/futuristic',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Galaxy Effect
     * Generate an ephoto360 image with the Galaxy effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static galaxy({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/galaxy',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Galaxy2 Effect
     * Generate an ephoto360 image with the Galaxy2 effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static galaxy2({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/galaxy2',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Glass Effect
     * Generate an ephoto360 image with the Glass effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glass({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/glass',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Glass2 Effect
     * Generate an ephoto360 image with the Glass2 effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glass2({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/glass2',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Glitch Effect
     * Generate an ephoto360 image with the Glitch effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glitch({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/glitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Glitter Effect
     * Generate an ephoto360 image with the Glitter effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glitter({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/glitter',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Glossy Silver Effect
     * Generate an ephoto360 image with the Glossy Silver effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glossySilver({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/glossy-silver',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Glow Effect Effect
     * Generate an ephoto360 image with the Glow Effect effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glowEffect({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/glow-effect',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Glowing Text Effect
     * Generate an ephoto360 image with the Glowing Text effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glowingText({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/glowing-text',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Graffiti Effect
     * Generate an ephoto360 image with the Graffiti effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static graffiti({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/graffiti',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Letters Effect
     * Generate an ephoto360 image with the Letters effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static letters({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/letters',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Light Effect Effect
     * Generate an ephoto360 image with the Light Effect effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lightEffect({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/light-effect',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Light Neon Effect
     * Generate an ephoto360 image with the Light Neon effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lightNeon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/light-neon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Logo Effect
     * Generate an ephoto360 image with the Logo effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static logo({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/logo',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Logo Company Effect
     * Generate an ephoto360 image with the Logo Company effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static logoCompany({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/logo-company',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Logo Company2 Effect
     * Generate an ephoto360 image with the Logo Company2 effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static logoCompany2({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/logo-company2',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Luxury Effect
     * Generate an ephoto360 image with the Luxury effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static luxury({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/luxury',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Marvel Effect
     * Generate an ephoto360 image with the Marvel effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static marvel({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/marvel',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Matrix Effect
     * Generate an ephoto360 image with the Matrix effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static matrix({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/matrix',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Metal Effect
     * Generate an ephoto360 image with the Metal effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metal({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/metal',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Multicolor Effect
     * Generate an ephoto360 image with the Multicolor effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static multicolor({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/multicolor',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Naruto Effect
     * Generate an ephoto360 image with the Naruto effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static naruto({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/naruto',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Neon Effect
     * Generate an ephoto360 image with the Neon effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/neon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Neon Galayx Effect
     * Generate an ephoto360 image with the Neon Galayx effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonGalayx({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/neon-galayx',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Neon Glitch Effect
     * Generate an ephoto360 image with the Neon Glitch effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonGlitch({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/neon-glitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Nigeria Effect
     * Generate an ephoto360 image with the Nigeria effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nigeria({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/nigeria',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Night Effect
     * Generate an ephoto360 image with the Night effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static night({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/night',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Pixel Glitch Effect
     * Generate an ephoto360 image with the Pixel Glitch effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pixelGlitch({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/pixel-glitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Plasma Effect
     * Generate an ephoto360 image with the Plasma effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static plasma({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/plasma',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Pornhub Effect
     * Generate an ephoto360 image with the Pornhub effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pornhub({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/pornhub',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Purple Effect
     * Generate an ephoto360 image with the Purple effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static purple({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/purple',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Space Effect
     * Generate an ephoto360 image with the Space effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static space({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/space',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Sunset Effect
     * Generate an ephoto360 image with the Sunset effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sunset({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/sunset',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Thor Effect
     * Generate an ephoto360 image with the Thor effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static thor({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/thor',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Thunder Effect
     * Generate an ephoto360 image with the Thunder effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static thunder({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/thunder',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Tiktok Effect
     * Generate an ephoto360 image with the Tiktok effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tiktok({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/tiktok',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * Typography Effect
     * Generate an ephoto360 image with the Typography effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static typography({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/typography',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Typography Art Effect
     * Generate an ephoto360 image with the Typography Art effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static typographyArt({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/typography-art',
            query: {
                'text': text,
            },
        });
    }

    /**
     * Vintage Effect
     * Generate an ephoto360 image with the Vintage effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static vintage({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/ephoto360/vintage',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

}