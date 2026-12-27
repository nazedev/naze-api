/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type SuccessResponse = {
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