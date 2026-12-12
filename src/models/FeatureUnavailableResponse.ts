/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type FeatureUnavailableResponse = {
    success?: boolean;
    error?: string;
    status?: 'maintenance' | 'paused' | 'sleep';
    message?: string;
};