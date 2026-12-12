/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class PhotofuniaService {

    /**
     * PhotoFunia: Airline
     * Generates a Airline image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static airline({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/airline',
            query: {
                'name': name,
            },
        });
    }

    /**
     * PhotoFunia: Airline
     * Generates a Airline image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postAirline({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/airline',
            query: {
                'name': name,
            },
        });
    }

    /**
     * PhotoFunia: Arrowsigns
     * Generates a Arrowsigns image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static arrowsigns({
text1,
text2,
}: {
text1: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/arrowsigns',
            query: {
                'text1': text1,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Arrowsigns
     * Generates a Arrowsigns image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postArrowsigns({
text1,
text2,
}: {
text1: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/arrowsigns',
            query: {
                'text1': text1,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Balloon
     * Generates a Balloon image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static balloon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/balloon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Balloon
     * Generates a Balloon image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBalloon({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/balloon',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Beachsign
     * Generates a Beachsign image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static beachsign({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/beachsign',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Beachsign
     * Generates a Beachsign image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBeachsign({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/beachsign',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Bloodwriting
     * Generates a Bloodwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bloodwriting({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/bloodwriting',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Bloodwriting
     * Generates a Bloodwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBloodwriting({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/bloodwriting',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Bracelet
     * Generates a Bracelet image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bracelet({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/bracelet',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Bracelet
     * Generates a Bracelet image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postBracelet({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/bracelet',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Christmastlist
     * Generates a Christmastlist image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static christmastlist({
lst,
text,
text2,
text3,
text4,
}: {
lst: string,
text: string,
text2: string,
text3: string,
text4: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/christmastlist',
            query: {
                'lst': lst,
                'text': text,
                'text2': text2,
                'text3': text3,
                'text4': text4,
            },
        });
    }

    /**
     * PhotoFunia: Christmastlist
     * Generates a Christmastlist image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChristmastlist({
lst,
text,
text2,
text3,
text4,
}: {
lst: string,
text: string,
text2: string,
text3: string,
text4: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/christmastlist',
            query: {
                'lst': lst,
                'text': text,
                'text2': text2,
                'text3': text3,
                'text4': text4,
            },
        });
    }

    /**
     * PhotoFunia: Christmastwriting
     * Generates a Christmastwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static christmastwriting({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/christmastwriting',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Christmastwriting
     * Generates a Christmastwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postChristmastwriting({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/christmastwriting',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Cinematicket
     * Generates a Cinematicket image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static cinematicket({
text1,
text2,
}: {
text1: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/cinematicket',
            query: {
                'text1': text1,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Cinematicket
     * Generates a Cinematicket image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postCinematicket({
text1,
text2,
}: {
text1: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/cinematicket',
            query: {
                'text1': text1,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Einstein
     * Generates a Einstein image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static einstein({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/einstein',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Einstein
     * Generates a Einstein image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postEinstein({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/einstein',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Emdroidery
     * Generates a Emdroidery image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static emdroidery({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/emdroidery',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Emdroidery
     * Generates a Emdroidery image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postEmdroidery({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/emdroidery',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Foggywindow
     * Generates a Foggywindow image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static foggywindow({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/foggywindow',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Foggywindow
     * Generates a Foggywindow image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFoggywindow({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/foggywindow',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Footballplayer
     * Generates a Footballplayer image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static footballplayer({
text,
number,
}: {
text: string,
number: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/footballplayer',
            query: {
                'text': text,
                'number': number,
            },
        });
    }

    /**
     * PhotoFunia: Footballplayer
     * Generates a Footballplayer image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFootballplayer({
text,
number,
}: {
text: string,
number: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/footballplayer',
            query: {
                'text': text,
                'number': number,
            },
        });
    }

    /**
     * PhotoFunia: Fortunecookie
     * Generates a Fortunecookie image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fortunecookie({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/fortunecookie',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Fortunecookie
     * Generates a Fortunecookie image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postFortunecookie({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/fortunecookie',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Gates
     * Generates a Gates image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static gates({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/gates',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Gates
     * Generates a Gates image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postGates({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/gates',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Ledroadlight
     * Generates a Ledroadlight image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static ledroadlight({
text,
sign,
}: {
text: string,
sign: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/ledroadlight',
            query: {
                'text': text,
                'sign': sign,
            },
        });
    }

    /**
     * PhotoFunia: Ledroadlight
     * Generates a Ledroadlight image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLedroadlight({
text,
sign,
}: {
text: string,
sign: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/ledroadlight',
            query: {
                'text': text,
                'sign': sign,
            },
        });
    }

    /**
     * PhotoFunia: Lifebuoy
     * Generates a Lifebuoy image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lifebuoy({
text1,
text2,
}: {
text1: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/lifebuoy',
            query: {
                'text1': text1,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Lifebuoy
     * Generates a Lifebuoy image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLifebuoy({
text1,
text2,
}: {
text1: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/lifebuoy',
            query: {
                'text1': text1,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Lightgraffiti
     * Generates a Lightgraffiti image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static lightgraffiti({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/lightgraffiti',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Lightgraffiti
     * Generates a Lightgraffiti image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postLightgraffiti({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/lightgraffiti',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Neonsign
     * Generates a Neonsign image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonsign({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/neonsign',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Neonsign
     * Generates a Neonsign image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeonsign({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/neonsign',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Neonwriting
     * Generates a Neonwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static neonwriting({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/neonwriting',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Neonwriting
     * Generates a Neonwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNeonwriting({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/neonwriting',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Nightmare
     * Generates a Nightmare image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static nightmare({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/nightmare',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Nightmare
     * Generates a Nightmare image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postNightmare({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/nightmare',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Sandwriting
     * Generates a Sandwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sandwriting({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/sandwriting',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Sandwriting
     * Generates a Sandwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSandwriting({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/sandwriting',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Snowsign
     * Generates a Snowsign image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static snowsign({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/snowsign',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Snowsign
     * Generates a Snowsign image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSnowsign({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/snowsign',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Soupletters
     * Generates a Soupletters image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static soupletters({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/soupletters',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Soupletters
     * Generates a Soupletters image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSoupletters({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/soupletters',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Streetsign
     * Generates a Streetsign image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static streetsign({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/streetsign',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Streetsign
     * Generates a Streetsign image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postStreetsign({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/streetsign',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Surfingboard
     * Generates a Surfingboard image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static surfingboard({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/surfingboard',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Surfingboard
     * Generates a Surfingboard image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postSurfingboard({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/surfingboard',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Typewrite
     * Generates a Typewrite image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static typewrite({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/typewrite',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Typewrite
     * Generates a Typewrite image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTypewrite({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/typewrite',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Watercolour
     * Generates a Watercolour image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static watercolour({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/watercolour',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Watercolour
     * Generates a Watercolour image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWatercolour({
text,
text2,
}: {
text: string,
text2: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/watercolour',
            query: {
                'text': text,
                'text2': text2,
            },
        });
    }

    /**
     * PhotoFunia: Waterwriting
     * Generates a Waterwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static waterwriting({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/waterwriting',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Waterwriting
     * Generates a Waterwriting image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postWaterwriting({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/waterwriting',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Yacht
     * Generates a Yacht image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static yacht({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/photofunia/yacht',
            query: {
                'text': text,
            },
        });
    }

    /**
     * PhotoFunia: Yacht
     * Generates a Yacht image effect.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postYacht({
text,
}: {
text: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/photofunia/yacht',
            query: {
                'text': text,
            },
        });
    }

}