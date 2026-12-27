/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export interface DetectedMediaType {
    mimeType: string;
    extension: string;
}

export interface NazeMediaFile {
    readonly __nazeMediaFile: true;
    readonly data: Uint8Array | Blob;
    readonly filename: string;
    readonly contentType: string;
}

export type NazeMediaInput =
    | NazeMediaFile
    | Blob
    | Uint8Array
    | ArrayBuffer
    | ArrayBufferView
    | string;

export interface NazeMediaMetadata {
    contentType: string;
    mimeType: string;
    filename: string;
    extension: string;
    size: number;
    status: number;
    url: string;
    headers: Record<string, string>;
}

export type NazeMedia = Uint8Array &
    NazeMediaMetadata & {
        readonly isMedia: true;
        toBuffer(): Uint8Array;
        toUint8Array(): Uint8Array;
        toBase64(): string;
        toDataUri(): string;
        toBlob(): Blob;
        save(filePath: string): Promise<string>;
    };

const MIME_TO_EXT: Record<string, string> = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/gif': 'gif',
    'image/webp': 'webp',
    'image/bmp': 'bmp',
    'image/svg+xml': 'svg',
    'image/x-icon': 'ico',
    'audio/mpeg': 'mp3',
    'audio/mp3': 'mp3',
    'audio/mp4': 'm4a',
    'audio/ogg': 'ogg',
    'audio/wav': 'wav',
    'audio/x-wav': 'wav',
    'audio/webm': 'weba',
    'audio/flac': 'flac',
    'video/mp4': 'mp4',
    'video/webm': 'webm',
    'video/quicktime': 'mov',
    'video/x-matroska': 'mkv',
    'application/pdf': 'pdf',
    'application/zip': 'zip',
    'application/gzip': 'gz',
    'application/octet-stream': 'bin',
};

const EXT_TO_MIME: Record<string, string> = {
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    gif: 'image/gif',
    webp: 'image/webp',
    bmp: 'image/bmp',
    svg: 'image/svg+xml',
    ico: 'image/x-icon',
    mp3: 'audio/mpeg',
    m4a: 'audio/mp4',
    ogg: 'audio/ogg',
    wav: 'audio/wav',
    flac: 'audio/flac',
    mp4: 'video/mp4',
    webm: 'video/webm',
    mov: 'video/quicktime',
    mkv: 'video/x-matroska',
    pdf: 'application/pdf',
    zip: 'application/zip',
    gz: 'application/gzip',
};

export function detectMediaType(bytes: Uint8Array, fallbackName?: string): DetectedMediaType {
    if (bytes.length >= 8) {
        if (
            bytes[0] === 0x89 &&
            bytes[1] === 0x50 &&
            bytes[2] === 0x4e &&
            bytes[3] === 0x47 &&
            bytes[4] === 0x0d &&
            bytes[5] === 0x0a &&
            bytes[6] === 0x1a &&
            bytes[7] === 0x0a
        ) {
            return { mimeType: 'image/png', extension: 'png' };
        }
    }
    if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
        return { mimeType: 'image/jpeg', extension: 'jpg' };
    }
    if (
        bytes.length >= 4 &&
        bytes[0] === 0x47 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x38
    ) {
        return { mimeType: 'image/gif', extension: 'gif' };
    }
    if (
        bytes.length >= 12 &&
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
    ) {
        return { mimeType: 'image/webp', extension: 'webp' };
    }
    if (
        bytes.length >= 12 &&
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x41 &&
        bytes[10] === 0x56 &&
        bytes[11] === 0x45
    ) {
        return { mimeType: 'audio/wav', extension: 'wav' };
    }
    if (bytes.length >= 2 && bytes[0] === 0x42 && bytes[1] === 0x4d) {
        return { mimeType: 'image/bmp', extension: 'bmp' };
    }
    if (
        bytes.length >= 4 &&
        bytes[0] === 0x25 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x44 &&
        bytes[3] === 0x46
    ) {
        return { mimeType: 'application/pdf', extension: 'pdf' };
    }
    if (
        bytes.length >= 4 &&
        bytes[0] === 0x50 &&
        bytes[1] === 0x4b &&
        bytes[2] === 0x03 &&
        bytes[3] === 0x04
    ) {
        return { mimeType: 'application/zip', extension: 'zip' };
    }
    if (
        bytes.length >= 4 &&
        bytes[0] === 0x4f &&
        bytes[1] === 0x67 &&
        bytes[2] === 0x67 &&
        bytes[3] === 0x53
    ) {
        return { mimeType: 'audio/ogg', extension: 'ogg' };
    }
    if (
        bytes.length >= 4 &&
        bytes[0] === 0x66 &&
        bytes[1] === 0x4c &&
        bytes[2] === 0x61 &&
        bytes[3] === 0x43
    ) {
        return { mimeType: 'audio/flac', extension: 'flac' };
    }
    if (
        bytes.length >= 8 &&
        bytes[4] === 0x66 &&
        bytes[5] === 0x74 &&
        bytes[6] === 0x79 &&
        bytes[7] === 0x70
    ) {
        return { mimeType: 'video/mp4', extension: 'mp4' };
    }
    if (
        bytes.length >= 4 &&
        bytes[0] === 0x1a &&
        bytes[1] === 0x45 &&
        bytes[2] === 0xdf &&
        bytes[3] === 0xa3
    ) {
        return { mimeType: 'video/webm', extension: 'webm' };
    }
    if (
        bytes.length >= 3 &&
        ((bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) ||
            (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0))
    ) {
        return { mimeType: 'audio/mpeg', extension: 'mp3' };
    }

    if (fallbackName) {
        const ext = fallbackName.split('.').pop()?.toLowerCase() || '';
        if (ext && EXT_TO_MIME[ext]) {
            return { mimeType: EXT_TO_MIME[ext], extension: ext };
        }
    }

    return { mimeType: 'application/octet-stream', extension: 'bin' };
}

export function isJsonContentType(contentType?: string | null): boolean {
    if (!contentType) return false;
    const mime = contentType.split(';')[0].trim().toLowerCase();
    return mime === 'application/json' || mime.endsWith('+json');
}

export function isBinaryContentType(
    contentType?: string | null,
    contentDisposition?: string | null,
): boolean {
    const mime = (contentType || '').split(';')[0].trim().toLowerCase();
    if (isJsonContentType(mime)) return false;
    if (
        mime.startsWith('image/') ||
        mime.startsWith('audio/') ||
        mime.startsWith('video/') ||
        mime.startsWith('font/') ||
        mime === 'application/octet-stream' ||
        mime === 'application/pdf' ||
        mime === 'application/zip' ||
        mime === 'application/gzip' ||
        mime === 'application/x-tar'
    ) {
        return true;
    }
    if (
        contentDisposition &&
        /\battachment\b/i.test(contentDisposition) &&
        mime !== '' &&
        !mime.startsWith('text/') &&
        mime !== 'application/xml'
    ) {
        return true;
    }
    return false;
}

export function parseContentDispositionFilename(header?: string | null): string | undefined {
    if (!header) return undefined;
    const utf8Match = header.match(/filename\*\s*=\s*UTF-8''([^;\r\n]+)/i);
    if (utf8Match && utf8Match[1]) {
        try {
            const decoded = decodeURIComponent(utf8Match[1].trim());
            const clean = decoded.replace(/^.*[\\/]/, '').trim();
            if (clean) return clean;
        } catch {
            // Fall back to regular filename parsing
        }
    }
    const basicMatch = header.match(/filename\s*=\s*(?:"([^"]+)"|([^;\r\n]+))/i);
    const raw = (basicMatch?.[1] || basicMatch?.[2] || '').trim();
    const clean = raw.replace(/^.*[\\/]/, '').trim();
    return clean || undefined;
}

export function bytesToBase64(bytes: Uint8Array): string {
    const NodeBuffer = (globalThis as any).Buffer;
    if (typeof NodeBuffer !== 'undefined' && typeof NodeBuffer.from === 'function') {
        return NodeBuffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('base64');
    }
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
        const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
        binary += String.fromCharCode(...Array.from(chunk));
    }
    return btoa(binary);
}

export function base64ToBytes(b64: string): Uint8Array {
    const clean = b64.replace(/\s+/g, '');
    const NodeBuffer = (globalThis as any).Buffer;
    if (typeof NodeBuffer !== 'undefined' && typeof NodeBuffer.from === 'function') {
        const buf = NodeBuffer.from(clean, 'base64');
        return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
    }
    const binary = atob(clean);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        out[i] = binary.charCodeAt(i);
    }
    return out;
}

export function parseDataUri(value: string): { mimeType: string; bytes: Uint8Array } | null {
    const match = value.match(/^data:([^;,]+);base64,(.+)$/i);
    if (!match) return null;
    try {
        return {
            mimeType: match[1].trim().toLowerCase(),
            bytes: base64ToBytes(match[2]),
        };
    } catch {
        return null;
    }
}

export function isBlobLike(value: any): value is Blob {
    return (
        typeof value === 'object' &&
        value !== null &&
        typeof value.type === 'string' &&
        typeof value.stream === 'function' &&
        typeof value.arrayBuffer === 'function'
    );
}

export function isNazeMediaFile(value: any): value is NazeMediaFile {
    return typeof value === 'object' && value !== null && value.__nazeMediaFile === true;
}

export function isNazeMedia(value: any): value is NazeMedia {
    return value instanceof Uint8Array && (value as any).isMedia === true;
}

export function isBinaryInput(value: any): boolean {
    return (
        isNazeMediaFile(value) ||
        isBlobLike(value) ||
        value instanceof Uint8Array ||
        value instanceof ArrayBuffer ||
        ArrayBuffer.isView(value)
    );
}

function toUint8ArrayView(input: Uint8Array | ArrayBuffer | ArrayBufferView): Uint8Array {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
}

export function createMediaFile(
    input: NazeMediaInput,
    filename?: string,
    contentType?: string,
): NazeMediaFile {
    if (isNazeMediaFile(input)) {
        return {
            __nazeMediaFile: true,
            data: input.data,
            filename: filename || input.filename,
            contentType: contentType || input.contentType,
        };
    }

    if (isBlobLike(input)) {
        const resolvedMime = contentType || input.type || 'application/octet-stream';
        const ext = MIME_TO_EXT[resolvedMime.toLowerCase()] || 'bin';
        const resolvedName = filename || (input as any).name || `upload.${ext}`;
        return {
            __nazeMediaFile: true,
            data: input,
            filename: resolvedName,
            contentType: resolvedMime,
        };
    }

    let bytes: Uint8Array;
    let detectedMime: string | undefined;

    if (typeof input === 'string') {
        const parsed = parseDataUri(input);
        if (parsed) {
            bytes = parsed.bytes;
            detectedMime = parsed.mimeType;
        } else {
            bytes = base64ToBytes(input);
        }
    } else {
        bytes = toUint8ArrayView(input);
    }

    const guessed = detectMediaType(bytes, filename);
    const resolvedMime = contentType || detectedMime || guessed.mimeType;
    const ext = MIME_TO_EXT[resolvedMime.toLowerCase()] || guessed.extension || 'bin';
    const resolvedName = filename || `upload.${ext}`;

    return {
        __nazeMediaFile: true,
        data: bytes,
        filename: resolvedName,
        contentType: resolvedMime,
    };
}

export async function fromFile(
    filePath: string,
    filename?: string,
    contentType?: string,
): Promise<NazeMediaFile> {
    if (typeof (globalThis as any).process === 'undefined' || !(globalThis as any).process?.versions?.node) {
        throw new Error('Naze.fromFile() is only available in Node.js environments. In browsers, pass a File or Blob directly.');
    }
    const fsModuleName = 'node:fs/promises';
    const pathModuleName = 'node:path';
    const fsPromises = await import(/* @vite-ignore */ fsModuleName);
    const pathMod = await import(/* @vite-ignore */ pathModuleName);
    const data: Uint8Array = await fsPromises.readFile(filePath);
    const resolvedName = filename || pathMod.basename(filePath);
    return createMediaFile(data, resolvedName, contentType);
}

export function appendToFormData(formData: FormData, key: string, value: any): void {
    if (value === undefined || value === null) return;

    if (isNazeMediaFile(value)) {
        const blob = isBlobLike(value.data)
            ? value.data
            : new Blob([value.data as BlobPart], { type: value.contentType });
        formData.append(key, blob, value.filename);
        return;
    }

    if (isBlobLike(value)) {
        const existingName = typeof (value as any).name === 'string' && (value as any).name ? (value as any).name : undefined;
        if (existingName) {
            formData.append(key, value, existingName);
        } else {
            const ext = MIME_TO_EXT[(value.type || '').toLowerCase()] || 'bin';
            formData.append(key, value, `upload.${ext}`);
        }
        return;
    }

    if (value instanceof Uint8Array || value instanceof ArrayBuffer || ArrayBuffer.isView(value)) {
        const u8 = toUint8ArrayView(value);
        const guessed = detectMediaType(u8);
        const blob = new Blob([u8 as BlobPart], { type: guessed.mimeType });
        formData.append(key, blob, `upload.${guessed.extension}`);
        return;
    }

    if (typeof value === 'string') {
        if (/^(file|image\d?|media|mask|audio|video)$/i.test(key)) {
            const parsed = parseDataUri(value);
            if (parsed) {
                const ext = MIME_TO_EXT[parsed.mimeType] || detectMediaType(parsed.bytes).extension;
                const blob = new Blob([parsed.bytes as BlobPart], { type: parsed.mimeType });
                formData.append(key, blob, `upload.${ext}`);
                return;
            }
        }
        formData.append(key, value);
        return;
    }

    if (typeof value === 'boolean' || typeof value === 'number') {
        formData.append(key, String(value));
        return;
    }

    formData.append(key, JSON.stringify(value));
}

export function normalizeJsonPayload(value: any, keyName = '', depth = 0): any {
    if (value === null || value === undefined || depth > 8) return value;

    if (isNazeMediaFile(value)) {
        if (value.data instanceof Uint8Array) {
            const b64 = bytesToBase64(value.data);
            return keyName === 'buffer' ? b64 : `data:${value.contentType};base64,${b64}`;
        }
        return value;
    }

    if (value instanceof Uint8Array || value instanceof ArrayBuffer || ArrayBuffer.isView(value)) {
        const u8 = toUint8ArrayView(value);
        const b64 = bytesToBase64(u8);
        if (keyName === 'buffer') return b64;
        const guessed = detectMediaType(u8);
        return `data:${guessed.mimeType};base64,${b64}`;
    }

    if (Array.isArray(value)) {
        return value.map((item) => normalizeJsonPayload(item, keyName, depth + 1));
    }

    if (typeof value === 'object' && !isBlobLike(value) && !(value instanceof Date)) {
        const out: Record<string, any> = {};
        for (const [k, v] of Object.entries(value)) {
            if (v !== undefined) {
                out[k] = normalizeJsonPayload(v, k, depth + 1);
            }
        }
        return out;
    }

    return value;
}

export function createNazeMedia(
    rawBytes: Uint8Array,
    opts: {
        contentType?: string | null;
        contentDisposition?: string | null;
        status: number;
        url: string;
        headers: Record<string, string>;
    },
): NazeMedia {
    const NodeBuffer = (globalThis as any).Buffer;
    const base: Uint8Array =
        typeof NodeBuffer !== 'undefined' && typeof NodeBuffer.from === 'function'
            ? NodeBuffer.from(rawBytes.buffer, rawBytes.byteOffset, rawBytes.byteLength)
            : new Uint8Array(rawBytes);

    const headerCt = (opts.contentType || '').trim();
    const headerMime = headerCt.split(';')[0].trim().toLowerCase();
    const guessed = detectMediaType(base);
    const mimeType =
        headerMime && headerMime !== 'application/octet-stream' ? headerMime : guessed.mimeType;
    const contentType = headerCt || mimeType;
    const extension = MIME_TO_EXT[mimeType] || guessed.extension || 'bin';
    const filename = parseContentDispositionFilename(opts.contentDisposition) || `media.${extension}`;

    const toUint8Array = (): Uint8Array =>
        new Uint8Array(base.buffer, base.byteOffset, base.byteLength);
    const toBuffer = (): Uint8Array => base;
    const toBase64 = (): string => bytesToBase64(base);
    const toDataUri = (): string => `data:${mimeType};base64,${bytesToBase64(base)}`;
    const toBlob = (): Blob => new Blob([toUint8Array() as BlobPart], { type: mimeType });
    const save = async (filePath: string): Promise<string> => {
        if (typeof (globalThis as any).process === 'undefined' || !(globalThis as any).process?.versions?.node) {
            throw new Error('media.save() is only available in Node.js environments. Use media.toBlob() in browsers.');
        }
        const fsModuleName = 'node:fs/promises';
        const pathModuleName = 'node:path';
        const fsPromises = await import(/* @vite-ignore */ fsModuleName);
        const pathMod = await import(/* @vite-ignore */ pathModuleName);
        const resolved = pathMod.resolve(filePath);
        await fsPromises.mkdir(pathMod.dirname(resolved), { recursive: true });
        await fsPromises.writeFile(resolved, base);
        return resolved;
    };

    Object.defineProperties(base, {
        isMedia: { value: true, enumerable: false, configurable: false },
        contentType: { value: contentType, enumerable: false, configurable: false },
        mimeType: { value: mimeType, enumerable: false, configurable: false },
        filename: { value: filename, enumerable: false, configurable: false },
        extension: { value: extension, enumerable: false, configurable: false },
        size: { value: base.byteLength, enumerable: false, configurable: false },
        status: { value: opts.status, enumerable: false, configurable: false },
        url: { value: opts.url, enumerable: false, configurable: false },
        headers: { value: opts.headers, enumerable: false, configurable: false },
        toBuffer: { value: toBuffer, enumerable: false, configurable: false },
        toUint8Array: { value: toUint8Array, enumerable: false, configurable: false },
        toBase64: { value: toBase64, enumerable: false, configurable: false },
        toDataUri: { value: toDataUri, enumerable: false, configurable: false },
        toBlob: { value: toBlob, enumerable: false, configurable: false },
        save: { value: save, enumerable: false, configurable: false },
    });

    return base as NazeMedia;
}
