/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SuccessResponse } from '../models/SuccessResponse';

import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
import type { NazeMediaInput } from '../core/media';

export class UploadService {

    /**
     * Tmpfile File Storage Uploader
     * Upload file content, base64 data, or remote URL to tmpfile.link temporary Cloudflare R2 storage up to 20MB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static tmpfile({
url,
content,
filename,
}: {
url?: string,
content?: string,
filename?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/upload/tmpfile',
            query: {
                'url': url,
                'content': content,
                'filename': filename,
            },
        });
    }

    /**
     * Tmpfile File Storage Uploader
     * Upload file content, base64 data, or remote URL to tmpfile.link temporary Cloudflare R2 storage up to 20MB.
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static postTmpfile({
url,
content,
filename,
}: {
url?: string,
content?: string,
filename?: string,
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/upload/tmpfile',
            query: {
                'url': url,
                'content': content,
                'filename': filename,
            },
        });
    }

    /**
     * Videy.co Uploader
     * URL of the video file to be uploaded
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static videy({
formData,
}: {
formData: {
file?: NazeMediaInput;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/upload/videy',
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

    /**
     * File uploader
     * URL of the file to be uploaded
     * @returns SuccessResponse Successful response
     * @throws ApiError
     */
    public static byservice({
service,
formData,
}: {
service: 'uguuse' | 'quax' | 'tmpfiles' | 'imgbb' | 'github' | 'aceimg' | 'shz' | 'kappa' | 'pone' | 'leopard' | 'uploadee' | 'top4top',
formData: {
file?: NazeMediaInput;
},
}): CancelablePromise<SuccessResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/upload/{service}',
            path: {
                'service': service,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
        });
    }

}