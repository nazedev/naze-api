const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');
const servicesDir = path.join(srcDir, 'services');
const indexFile = path.join(srcDir, 'index.ts');

// 1. Widen `Blob` formData fields in generated service files to `NazeMediaInput`
// so Node.js Buffers, Uint8Arrays, ArrayBuffers, Naze.file(), Blobs, Files, and Data URIs all type-check cleanly.
const serviceFiles = fs
  .readdirSync(servicesDir)
  .filter((f) => f.endsWith('.ts'))
  .sort();

let widenedFiles = 0;
for (const file of serviceFiles) {
  const full = path.join(servicesDir, file);
  let content = fs.readFileSync(full, 'utf8');
  if (/\bBlob\b/.test(content)) {
    if (!content.includes("from '../core/media'")) {
      content = content.replace(
        "import { request as __request } from '../core/request';",
        "import { request as __request } from '../core/request';\nimport type { NazeMediaInput } from '../core/media';"
      );
    }
    content = content.replace(/\bBlob\b/g, 'NazeMediaInput');
    fs.writeFileSync(full, content, 'utf8');
    widenedFiles++;
  }
}

// 2. Write a clean, complete src/index.ts exporting all services, models, errors, failover, and media helpers
const serviceExports = serviceFiles
  .map((f) => {
    const name = f.replace(/\.ts$/, '');
    return `export { ${name} } from './services/${name}';`;
  })
  .join('\n');

const indexContent = `/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export {
    ApiError,
    NazeApiError,
    NazeError,
    NazeConnectionError,
    NazeTimeoutError,
} from './core/ApiError';
export type { NazeErrorDetail } from './core/ApiError';
export { CancelablePromise, CancelError } from './core/CancelablePromise';
export { OpenAPI } from './core/OpenAPI';
export type { OpenAPIConfig } from './core/OpenAPI';
export type { ApiRequestOptions } from './core/ApiRequestOptions';
export type { ApiResult } from './core/ApiResult';

export {
    createMediaFile,
    fromFile,
    detectMediaType,
    isNazeMedia,
    isNazeMediaFile,
    isBinaryInput,
    bytesToBase64,
    base64ToBytes,
} from './core/media';
export type {
    DetectedMediaType,
    NazeMedia,
    NazeMediaFile,
    NazeMediaInput,
    NazeMediaMetadata,
} from './core/media';

export type { ErrorResponse } from './models/ErrorResponse';
export type { FeatureUnavailableResponse } from './models/FeatureUnavailableResponse';
export type { SuccessResponse } from './models/SuccessResponse';

${serviceExports}

export { Naze, default } from './Naze';
export type { NazeConfig, UploadServiceName } from './Naze';
export {
    DEFAULT_BASE_URL,
    DEFAULT_FALLBACK_BASE_URL,
    DEFAULT_FALLBACK_COOLDOWN_MS,
    DEFAULT_TIMEOUT_MS,
    resetFailoverState,
} from './core/failover';
`;

fs.writeFileSync(indexFile, indexContent, 'utf8');
console.log(`Post-generate complete: ${serviceFiles.length} services synced (${widenedFiles} widened for NazeMediaInput).`);
