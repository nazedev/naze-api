/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';

export class SportsService {

    /**
     * Next Sports Events by League
     * Fetch upcoming sports events for a given league ID from TheSportsDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static eventsNext({
leagueId,
}: {
leagueId?: number,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sports/events/next',
            query: {
                'league_id': leagueId,
            },
        });
    }

    /**
     * Formula 1 Drivers
     * Returns the list of current Formula 1 drivers from the Ergast API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static f1Drivers(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sports/f1/drivers',
        });
    }

    /**
     * F1 Last Race Results
     * Returns the results of the most recent Formula 1 race from the Ergast API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static f1ResultsLast(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sports/f1/results/last',
        });
    }

    /**
     * Formula 1 Driver Standings
     * Returns current Formula 1 driver championship standings from the Ergast API.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static f1Standings(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sports/f1/standings',
        });
    }

    /**
     * All Sports Leagues
     * Returns a list of all sports leagues from TheSportsDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static footballLeagues(): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sports/football/leagues',
        });
    }

    /**
     * Sports Team Details Search
     * Search for a sports team by name using TheSportsDB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static team({
name,
}: {
name: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sports/team',
            query: {
                'name': name,
            },
        });
    }

}