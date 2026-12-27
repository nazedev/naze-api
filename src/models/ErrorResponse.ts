/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type ErrorResponse = {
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