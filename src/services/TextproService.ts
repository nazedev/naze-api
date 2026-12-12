/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class TextproService {

    /**
     * TextPro Single: 1917
     * Text to be applied to the effect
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
            url: '/textpro/1917',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 1917
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post1917({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/1917',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3d-glowing-blue
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dGlowingBlue({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/3d-glowing-blue',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3d-glowing-blue
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post3DGlowingBlue({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/3d-glowing-blue',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3d-neon-blue
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dNeonBlue({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/3d-neon-blue',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3d-neon-blue
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post3DNeonBlue({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/3d-neon-blue',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3dchristmas
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dchristmas({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/3dchristmas',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3dchristmas
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post3Dchristmas({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/3dchristmas',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3dglowingneo
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dglowingneo({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/3dglowingneo',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3dglowingneo
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post3Dglowingneo({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/3dglowingneo',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3dneonlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dneonlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/3dneonlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3dneonlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post3Dneonlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/3dneonlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3dstone
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dstone({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/3dstone',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: 3dstone
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static post3Dstone({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/3dstone',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Advance-glow
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static advanceGlow({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/advance-glow',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Advance-glow
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAdvanceGlow({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/advance-glow',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Ancient
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ancient({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/ancient',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Ancient
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAncient({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/ancient',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Arcane
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static arcane({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/arcane',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Arcane
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postArcane({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/arcane',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Avengers
     * Second text to be applied to the effect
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
            url: '/textpro/avengers',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Avengers
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAvengers({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/avengers',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Berry
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static berry({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/berry',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Berry
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBerry({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/berry',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Big-sale
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bigSale({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/big-sale',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Big-sale
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBigSale({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/big-sale',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Biscuit
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static biscuit({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/biscuit',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Biscuit
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBiscuit({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/biscuit',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Blackpink
     * Text to be applied to the effect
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
            url: '/textpro/blackpink',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Blackpink
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBlackpink({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/blackpink',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Blackpink-album
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blackpinkAlbum({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/blackpink-album',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Blackpink-album
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBlackpinkAlbum({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/blackpink-album',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Blackpinkneon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blackpinkneon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/blackpinkneon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Blackpinkneon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBlackpinkneon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/blackpinkneon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Blood
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static blood({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/blood',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Blood
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBlood({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/blood',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Bloodglas
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bloodglas({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/bloodglas',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Bloodglas
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBloodglas({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/bloodglas',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Bokeh
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bokeh({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/bokeh',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Bokeh
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBokeh({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/bokeh',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Brokenglass
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static brokenglass({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/brokenglass',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Brokenglass
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBrokenglass({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/brokenglass',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Candy
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static candy({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/candy',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Candy
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCandy({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/candy',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Captain-america
     * Second text to be applied to the effect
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
            url: '/textpro/captain-america',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Captain-america
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCaptainAmerica({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/captain-america',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Chocolate
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chocolate({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/chocolate',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Chocolate
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChocolate({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/chocolate',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Christmas
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static christmas({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/christmas',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Christmas
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChristmas({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/christmas',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Chrome-luxury
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static chromeLuxury({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/chrome-luxury',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Chrome-luxury
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChromeLuxury({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/chrome-luxury',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Cinematic-horror
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cinematicHorror({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/cinematic-horror',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Cinematic-horror
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCinematicHorror({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/cinematic-horror',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Circuit
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static circuit({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/circuit',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Circuit
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCircuit({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/circuit',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Cloud
     * Text to be applied to the effect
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
            url: '/textpro/cloud',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Cloud
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCloud({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/cloud',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Darkgold
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static darkgold({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/darkgold',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Darkgold
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDarkgold({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/darkgold',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Deadpool
     * Second text to be applied to the effect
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
            url: '/textpro/deadpool',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Deadpool
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeadpool({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/deadpool',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Deepsea
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static deepsea({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/deepsea',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Deepsea
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDeepsea({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/deepsea',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Demon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static demon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/demon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Demon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDemon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/demon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Discovery
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static discovery({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/discovery',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Discovery
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDiscovery({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/discovery',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Dropwater
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dropwater({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/dropwater',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Dropwater
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postDropwater({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/dropwater',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Fiction
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fiction({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/fiction',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Fiction
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFiction({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/fiction',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Firework
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static firework({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/firework',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Firework
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFirework({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/firework',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Fruitjuice
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fruitjuice({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/fruitjuice',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Fruitjuice
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFruitjuice({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/fruitjuice',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Glitch
     * Text to be applied to the effect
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
            url: '/textpro/glitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Glitch
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGlitch({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/glitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Glitch2
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glitch2({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/glitch2',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Glitch2
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGlitch2({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/glitch2',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Glowingneonlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glowingneonlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/glowingneonlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Glowingneonlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGlowingneonlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/glowingneonlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Glue
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static glue({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/glue',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Glue
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGlue({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/glue',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Gold-glitter
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static goldGlitter({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/gold-glitter',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Gold-glitter
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGoldGlitter({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/gold-glitter',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Gold-rose
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static goldRose({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/gold-rose',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Gold-rose
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGoldRose({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/gold-rose',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Golden
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static golden({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/golden',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Golden
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGolden({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/golden',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Gradienneon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gradienneon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/gradienneon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Gradienneon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGradienneon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/gradienneon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Graffitibike
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static graffitibike({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/graffitibike',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Graffitibike
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGraffitibike({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/graffitibike',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Green-neon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static greenNeon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/green-neon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Green-neon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGreenNeon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/green-neon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Hallowen
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hallowen({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/hallowen',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Hallowen
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postHallowen({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/hallowen',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Harrypotter
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static harrypotter({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/harrypotter',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Harrypotter
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postHarrypotter({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/harrypotter',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Hellfire
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static hellfire({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/hellfire',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Hellfire
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postHellfire({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/hellfire',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Honey
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static honey({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/honey',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Honey
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postHoney({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/honey',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Ice
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ice({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/ice',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Ice
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postIce({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/ice',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Impressiveglitch
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static impressiveglitch({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/impressiveglitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Impressiveglitch
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postImpressiveglitch({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/impressiveglitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Joker
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static joker({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/joker',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Joker
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postJoker({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/joker',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Lava
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lava({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/lava',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Lava
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLava({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/lava',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Leaves
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static leaves({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/leaves',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Leaves
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLeaves({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/leaves',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Magma
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static magma({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/magma',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Magma
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMagma({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/magma',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Marvel
     * Second text to be applied to the effect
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
            url: '/textpro/marvel',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Marvel
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMarvel({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/marvel',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Marver-metal
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static marverMetal({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/marver-metal',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Marver-metal
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMarverMetal({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/marver-metal',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Matrix
     * Text to be applied to the effect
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
            url: '/textpro/matrix',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Matrix
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMatrix({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/matrix',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Metal-galaxy
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalGalaxy({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metal-galaxy',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Metal-galaxy
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalGalaxy({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metal-galaxy',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Metal-gold
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalGold({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metal-gold',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Metal-gold
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalGold({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metal-gold',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Metal-online
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalOnline({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metal-online',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Metal-online
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalOnline({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metal-online',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Metal-rose
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalRose({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metal-rose',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Metal-rose
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalRose({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metal-rose',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Metal-rusted
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalRusted({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metal-rusted',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metal-rusted
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalRusted({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metal-rusted',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Metal-silver
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalSilver({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metal-silver',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Metal-silver
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalSilver({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metal-silver',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Metalic
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalic({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metalic',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalic({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metalic',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-cold
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalicCold({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metalic-cold',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-cold
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalicCold({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metalic-cold',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-glossy
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalicGlossy({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metalic-glossy',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-glossy
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalicGlossy({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metalic-glossy',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-grunge
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalicGrunge({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metalic-grunge',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-grunge
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalicGrunge({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metalic-grunge',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-luxury
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalicLuxury({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metalic-luxury',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-luxury
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalicLuxury({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metalic-luxury',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-shiny
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static metalicShiny({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/metalic-shiny',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Metalic-shiny
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMetalicShiny({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/metalic-shiny',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Multicolor
     * Text to be applied to the effect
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
            url: '/textpro/multicolor',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Multicolor
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postMulticolor({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/multicolor',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neon
     * Text to be applied to the effect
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
            url: '/textpro/neon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neon-blackpink
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonBlackpink({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neon-blackpink',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neon-blackpink
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeonBlackpink({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neon-blackpink',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neon-reflected
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonReflected({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neon-reflected',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neon-reflected
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeonReflected({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neon-reflected',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neonbrickwall
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonbrickwall({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neonbrickwall',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neonbrickwall
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeonbrickwall({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neonbrickwall',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neondefil
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neondefil({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neondefil',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neondefil
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeondefil({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neondefil',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neondevil
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neondevil({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neondevil',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neondevil
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeondevil({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neondevil',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neonfuturistic
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonfuturistic({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neonfuturistic',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neonfuturistic
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeonfuturistic({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neonfuturistic',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neongalaxy
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neongalaxy({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neongalaxy',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neongalaxy
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeongalaxy({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neongalaxy',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neonglitch
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonglitch({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neonglitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neonglitch
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeonglitch({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neonglitch',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neonlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/neonlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Neonlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeonlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/neonlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Papercut
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static papercut({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/papercut',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Papercut
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPapercut({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/papercut',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Pencil
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static pencil({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/pencil',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Pencil
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPencil({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/pencil',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Pornhub
     * Second text to be applied to the effect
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
            url: '/textpro/pornhub',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Pornhub
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postPornhub({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/pornhub',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Rainbow
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rainbow({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/rainbow',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Rainbow
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRainbow({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/rainbow',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Realburning
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static realburning({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/realburning',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Realburning
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRealburning({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/realburning',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Retro
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static retro({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/retro',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Retro
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRetro({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/retro',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Rock
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static rock({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/rock',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Rock
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postRock({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/rock',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Sand
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sand({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/sand',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Sand
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSand({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/sand',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Scary-halloween
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scaryHalloween({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/scary-halloween',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Scary-halloween
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postScaryHalloween({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/scary-halloween',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Scifi
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static scifi({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/scifi',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Scifi
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postScifi({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/scifi',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Skeleton
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static skeleton({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/skeleton',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Skeleton
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSkeleton({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/skeleton',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Slicedlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static slicedlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/slicedlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Slicedlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSlicedlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/slicedlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Snow
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static snow({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/snow',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Snow
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSnow({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/snow',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Space
     * Second text to be applied to the effect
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
            url: '/textpro/space',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Space
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSpace({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/space',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Sparklechristmas
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sparklechristmas({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/sparklechristmas',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Sparklechristmas
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSparklechristmas({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/sparklechristmas',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Spooky
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static spooky({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/spooky',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Spooky
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSpooky({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/spooky',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Strawberry
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static strawberry({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/strawberry',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Strawberry
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postStrawberry({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/strawberry',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Summerneon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static summerneon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/summerneon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Summerneon
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSummerneon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/summerneon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Sunsetlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sunsetlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/sunsetlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Sunsetlight
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSunsetlight({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/sunsetlight',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Thor
     * Second text to be applied to the effect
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
            url: '/textpro/thor',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Thor
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postThor({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/thor',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Thunder
     * Text to be applied to the effect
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
            url: '/textpro/thunder',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Thunder
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postThunder({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/thunder',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Tiktok
     * Second text to be applied to the effect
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
            url: '/textpro/tiktok',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Tiktok
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTiktok({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/tiktok',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Toxic
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static toxic({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/toxic',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Toxic
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postToxic({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/toxic',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Transformer
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static transformer({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/transformer',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Transformer
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTransformer({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/transformer',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Underwater
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static underwater({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/underwater',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Underwater
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postUnderwater({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/underwater',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Double: Vintage-light
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static vintageLight({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/vintage-light',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Double: Vintage-light
     * Second text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postVintageLight({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/vintage-light',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * TextPro Single: Watercolor
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static watercolor({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/watercolor',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Watercolor
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWatercolor({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/watercolor',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Waterpipe
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static waterpipe({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/waterpipe',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Waterpipe
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWaterpipe({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/waterpipe',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: White-gold
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static whiteGold({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/white-gold',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: White-gold
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWhiteGold({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/white-gold',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Wicker
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wicker({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/wicker',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Wicker
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWicker({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/wicker',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Wood
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static wood({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/textpro/wood',
            query: {
                'text': text,
            },
        });
    }

    /**
     * TextPro Single: Wood
     * Text to be applied to the effect
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWood({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/textpro/wood',
            query: {
                'text': text,
            },
        });
    }

}