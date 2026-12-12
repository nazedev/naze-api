/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class AnimalsService {

    /**
     * Random Bird Image
     * Get a random bird image and fact from Some Random API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static bird(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/bird',
        });
    }

    /**
     * Human to Animal Age Converter
     * Convert human years into Dog years, Cat years, and Horse years based on veterinary formulas.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static calculateAnimalYears({
humanYears,
}: {
humanYears: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/calculate/animal/years',
            query: {
                'human_years': humanYears,
            },
        });
    }

    /**
     * Cat Breeds List
     * Retrieve a list of cat breeds with details and temperament.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static catBreeds(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/cat/breeds',
        });
    }

    /**
     * Cat As A Service (CATAAS)
     * Get a random cat image data from Cataas.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static catCataas(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/cat/cataas',
        });
    }

    /**
     * CatFactNinja Breeds
     * CatFactNinja Breeds API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static catfactninjaBreeds(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/catfactninja/breeds',
        });
    }

    /**
     * CatFactNinja Fact
     * CatFactNinja Fact API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static catfactninjaFact(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/catfactninja/fact',
        });
    }

    /**
     * Dog Breeds Details
     * Retrieve the full list of dog breeds and sub-breeds from the Dog CEO API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dogBreeds(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/dog/breeds',
        });
    }

    /**
     * Dog CEO Hound Images
     * Dog CEO Hound Images API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dogCeoHoundImages(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/dog/ceo/hound/images',
        });
    }

    /**
     * Dog CEO Random Multiple
     * Dog CEO Random Multiple API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dogCeoRandomMultiple(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/dog/ceo/random/multiple',
        });
    }

    /**
     * DogAPI Breeds
     * DogAPI Breeds API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dogapiBreeds(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/dogapi/breeds',
        });
    }

    /**
     * DogAPI Facts
     * DogAPI Facts API endpoint.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dogapiFacts(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/dogapi/facts',
        });
    }

    /**
     * Random Dog Facts
     * Get random dog facts from the dog-api.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dogfacts({
number,
}: {
number?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/dogfacts',
            query: {
                'number': number,
            },
        });
    }

    /**
     * Random Dog Image
     * Get a random dog image from the Stanford Dogs Dataset.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dogimage({
count,
breed,
}: {
count?: number,
breed?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/dogimage',
            query: {
                'count': count,
                'breed': breed,
            },
        });
    }

    /**
     * Dog Breeds List
     * Get all available dog breeds and sub-breeds.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static dogimageBreeds(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/dogimage/breeds',
        });
    }

    /**
     * Random Duck Image
     * Get a random image of a duck.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static duck(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/duck',
        });
    }

    /**
     * Random Fox Image
     * Get a random picture of a fox.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static fox(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/fox',
        });
    }

    /**
     * Random Koala Image
     * Get a random koala image and fact from Some Random API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static koala(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/koala',
        });
    }

    /**
     * Random Cat Fact (MeowFacts)
     * Get a random cat fact.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static meowfacts(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/meowfacts',
        });
    }

    /**
     * Random Panda Image
     * Get a random panda image and fact from Some Random API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static panda(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/panda',
        });
    }

    /**
     * Animal Sound Facts
     * Get animal sound data from a local static map. Optionally filter by a specific animal name.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static sound({
animal,
}: {
animal?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/animals/sound',
            query: {
                'animal': animal,
            },
        });
    }

}