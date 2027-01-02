import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

import Naze, {
    ApiError,
    NazeApiError,
    NazeConnectionError,
    NazeTimeoutError,
    DEFAULT_BASE_URL,
    DEFAULT_FALLBACK_BASE_URL,
    DEFAULT_TIMEOUT_MS,
    createMediaFile,
    detectMediaType,
    isNazeMedia,
    resetFailoverState,
} from '../dist/index.mjs';

const require = createRequire(import.meta.url);
const cjsBundle = require('../dist/index.js');

const PNG_BYTES = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHUlEQVQokWP4TyJgGNVABGAgRhEyGNVADKB9KAEAr639H8LdEzEAAAAASUVORK5CYII=',
    'base64',
);

const MP3_BYTES = Buffer.from([0x49, 0x44, 0x33, 0x03, 0x00, 0x00, 0x00, 0x00, 0x00, 0x01, 0xff, 0xfb]);

test('CJS and ESM exports match and expose v2.3.0 symbols', () => {
    assert.equal(typeof Naze, 'function');
    assert.equal(typeof cjsBundle.Naze, 'function');
    assert.equal(typeof cjsBundle.default, 'function');
    assert.equal(typeof Naze.file, 'function');
    assert.equal(typeof Naze.fromFile, 'function');
    assert.equal(ApiError, NazeApiError);
    assert.equal(DEFAULT_BASE_URL, 'https://naze.dev/api/v1');
    assert.equal(DEFAULT_FALLBACK_BASE_URL, 'https://nazedev-api.hf.space');
    assert.equal(DEFAULT_TIMEOUT_MS, 60_000);
});

test('Magic-byte media type detection handles PNG, JPEG, MP3, MP4, PDF', () => {
    assert.deepEqual(detectMediaType(PNG_BYTES), { mimeType: 'image/png', extension: 'png' });
    assert.deepEqual(detectMediaType(MP3_BYTES), { mimeType: 'audio/mpeg', extension: 'mp3' });
    assert.deepEqual(detectMediaType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), { mimeType: 'image/jpeg', extension: 'jpg' });
    assert.deepEqual(detectMediaType(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])), { mimeType: 'application/pdf', extension: 'pdf' });
});

test('Binary media output returns Buffer-compatible NazeMedia with helpers and save()', async (t) => {
    resetFailoverState();
    const origFetch = globalThis.fetch;
    t.after(() => { globalThis.fetch = origFetch; });

    globalThis.fetch = async (url) => {
        if (String(url).includes('/create/brat')) {
            return new Response(PNG_BYTES, {
                status: 200,
                headers: {
                    'content-type': 'image/png',
                    'content-disposition': 'inline; filename="brat-output.png"',
                },
            });
        }
        return new Response(MP3_BYTES, {
            status: 200,
            headers: { 'content-type': 'audio/mpeg' },
        });
    };

    const client = new Naze({ apiKey: 'nz_test_media', fallbackBaseUrl: null });
    const img = await client.create.brat({ text: 'halo' });

    assert.equal(Buffer.isBuffer(img), true);
    assert.equal(isNazeMedia(img), true);
    assert.equal(img.isMedia, true);
    assert.equal(img.mimeType, 'image/png');
    assert.equal(img.filename, 'brat-output.png');
    assert.equal(img.extension, 'png');
    assert.equal(img.size, PNG_BYTES.length);
    assert.equal(Buffer.compare(Buffer.from(img), PNG_BYTES), 0);
    assert.ok(img.toDataUri().startsWith('data:image/png;base64,'));
    assert.equal(img.toBlob().type, 'image/png');

    const tmpOut = path.join(os.tmpdir(), `naze-sdk-test-${Date.now()}.png`);
    t.after(async () => { await fs.rm(tmpOut, { force: true }); });
    await img.save(tmpOut);
    const saved = await fs.readFile(tmpOut);
    assert.equal(Buffer.compare(saved, PNG_BYTES), 0);

    const audio = await client.get('/tools/tts', { text: 'halo' });
    assert.equal(isNazeMedia(audio), true);
    assert.equal(audio.mimeType, 'audio/mpeg');
    assert.equal(audio.extension, 'mp3');
    assert.equal(Buffer.compare(Buffer.from(audio), MP3_BYTES), 0);
});

test('Media input handles Buffer, Naze.file, Naze.fromFile, URL, and JSON base64 normalization without breaking multipart boundaries', async (t) => {
    resetFailoverState();
    const origFetch = globalThis.fetch;
    t.after(() => { globalThis.fetch = origFetch; });

    const seen = [];
    globalThis.fetch = async (url, init) => {
        const hdrs = new Headers(init.headers);
        seen.push({
            url: String(url),
            method: init.method,
            contentType: hdrs.get('content-type'),
            body: init.body,
        });
        return new Response(JSON.stringify({
            success: true,
            code: 200,
            result: { service: 'uguuse', url: 'https://a.uguu.se/test.png' },
            meta: { requestId: 'req_upload1' },
        }), { status: 200, headers: { 'content-type': 'application/json' } });
    };

    const client = new Naze({ apiKey: 'nz_test_upload', fallbackBaseUrl: null });

    // 1. Upload via Buffer using uploadMedia -> FormData with NO hardcoded Content-Type header (fetch generates boundary)
    const r1 = await client.uploadMedia('uguuse', PNG_BYTES);
    assert.equal(r1.success, true);
    assert.equal(seen[0].method, 'POST');
    assert.equal(seen[0].contentType, null);
    assert.equal(seen[0].body instanceof FormData, true);
    const uploadedPart = seen[0].body.get('file');
    assert.ok(uploadedPart);
    assert.equal(uploadedPart.type, 'image/png');
    assert.equal(uploadedPart.size, PNG_BYTES.length);

    // 2. Upload via remote URL using uploadMedia -> JSON { url }
    await client.uploadMedia('top4top', 'https://example.com/pic.jpg');
    assert.equal(seen[1].contentType, 'application/json');
    assert.deepEqual(JSON.parse(seen[1].body), { url: 'https://example.com/pic.jpg' });

    // 3. Upload via Naze.fromFile()
    const tmpIn = path.join(os.tmpdir(), `naze-in-${Date.now()}.png`);
    await fs.writeFile(tmpIn, PNG_BYTES);
    t.after(async () => { await fs.rm(tmpIn, { force: true }); });
    const fileObj = await Naze.fromFile(tmpIn);
    await client.upload.byservice({ service: 'uguuse', formData: { file: fileObj } });
    assert.equal(seen[2].contentType, null);
    assert.equal(seen[2].body.get('file').name, path.basename(tmpIn));

    // 4. JSON POST body auto-encodes Buffer: `buffer` -> raw base64, `image` -> data URI
    await client.post('/create/upscale-imglarger', {
        body: { image: PNG_BYTES, buffer: PNG_BYTES, scale: 2 },
    });
    const parsedJson = JSON.parse(seen[3].body);
    assert.equal(parsedJson.buffer, PNG_BYTES.toString('base64'));
    assert.equal(parsedJson.image, `data:image/png;base64,${PNG_BYTES.toString('base64')}`);
    assert.equal(parsedJson.scale, 2);
});

test('Structured ApiError exposes message, code, target, details, requestId, retryAfter, and Cloudflare X-Upstream-Status', async (t) => {
    resetFailoverState();
    const origFetch = globalThis.fetch;
    t.after(() => { globalThis.fetch = origFetch; });

    const client = new Naze({ apiKey: 'nz_test_err', fallbackBaseUrl: null });

    // 1. Validation 400 with full enterprise formatError payload
    globalThis.fetch = async () => new Response(JSON.stringify({
        success: false,
        code: 400,
        message: "Parameter 'url' is required",
        error: {
            code: 'MISSING_REQUIRED_PARAMETER',
            target: 'url',
            details: [{ field: 'url', issue: 'REQUIRED', message: 'Must provide a non-empty string' }],
        },
        meta: { timestamp: '2026-12-27T00:00:00Z', requestId: 'req_val400', path: '/download/tiktok' },
    }), { status: 400, headers: { 'content-type': 'application/json' } });

    await assert.rejects(
        () => client.download.tiktok({ url: '' }),
        (err) => {
            assert.ok(err instanceof ApiError);
            assert.equal(err.status, 400);
            assert.equal(err.message, "Parameter 'url' is required");
            assert.equal(err.code, 'MISSING_REQUIRED_PARAMETER');
            assert.equal(err.target, 'url');
            assert.equal(err.details.length, 1);
            assert.equal(err.requestId, 'req_val400');
            assert.equal(err.isValidationError, true);
            assert.equal(err.toJSON().requestId, 'req_val400');
            return true;
        },
    );

    // 2. Cloudflare JSON guard wire 500 + X-Upstream-Status: 504
    globalThis.fetch = async () => new Response(JSON.stringify({
        success: false,
        code: 504,
        message: 'Upstream timed out',
        error: { code: 'UPSTREAM_TIMEOUT', target: null, details: [] },
        meta: { requestId: 'req_up504' },
    }), {
        status: 500,
        headers: { 'content-type': 'application/json', 'x-upstream-status': '504' },
    });

    await assert.rejects(
        () => client.get('/download/downvideo', { url: 'https://example.com' }),
        (err) => {
            assert.ok(err instanceof ApiError);
            assert.equal(err.status, 500);
            assert.equal(err.upstreamStatus, 504);
            assert.equal(err.code, 'UPSTREAM_TIMEOUT');
            assert.equal(err.message, 'Upstream timed out');
            assert.equal(err.isTimeout, true);
            assert.equal(err.isUpstreamError, true);
            return true;
        },
    );

    // 3. 429 Rate Limit with Retry-After
    globalThis.fetch = async () => new Response(JSON.stringify({
        success: false,
        code: 429,
        message: 'Daily quota exceeded',
        error: { code: 'RATE_LIMIT_EXCEEDED', target: null, details: [] },
    }), { status: 429, headers: { 'content-type': 'application/json', 'retry-after': '45' } });

    await assert.rejects(
        () => client.get('/games/tebakkata'),
        (err) => {
            assert.ok(err instanceof ApiError);
            assert.equal(err.status, 429);
            assert.equal(err.isRateLimit, true);
            assert.equal(err.retryAfter, 45);
            return true;
        },
    );

    // 4. Defensive rejection of HTTP 200 with explicit { success: false }
    globalThis.fetch = async () => new Response(JSON.stringify({
        success: false,
        message: 'Provider returned error body',
    }), { status: 200, headers: { 'content-type': 'application/json' } });

    await assert.rejects(
        () => client.get('/other/check'),
        (err) => err instanceof ApiError && err.message === 'Provider returned error body',
    );
});

test('Origin failover is write-safe (POST never replays on timeout) and isolates multiple concurrent Naze instances', async (t) => {
    resetFailoverState();
    const origFetch = globalThis.fetch;
    t.after(() => { globalThis.fetch = origFetch; });

    // A. CF 530 HTML triggers failover to HF Space + sticky cooldown
    const seenUrls = [];
    globalThis.fetch = async (url) => {
        seenUrls.push(String(url));
        if (String(url).startsWith(DEFAULT_BASE_URL) && seenUrls.length === 1) {
            return new Response('<html>Error 1033</html>', { status: 530, headers: { 'content-type': 'text/html' } });
        }
        return new Response(JSON.stringify({ success: true, result: { ok: true } }), {
            status: 200,
            headers: { 'content-type': 'application/json' },
        });
    };
    const client = new Naze({ apiKey: 'nz_live_fo', fallbackCooldownMs: 60_000 });
    const r1 = await client.get('/games/tebakkata');
    assert.equal(r1.success, true);
    assert.deepEqual(seenUrls, [
        `${DEFAULT_BASE_URL}/games/tebakkata`,
        `${DEFAULT_FALLBACK_BASE_URL}/games/tebakkata`,
    ]);
    // 2nd call goes straight to HF Space during cooldown
    await client.get('/games/tebakkata');
    assert.equal(seenUrls.length, 3);
    assert.equal(seenUrls[2], `${DEFAULT_FALLBACK_BASE_URL}/games/tebakkata`);

    // B. Write-safety: POST timeout MUST NOT replay on fallback origin
    resetFailoverState();
    let postCalls = 0;
    globalThis.fetch = async (_url, init) => {
        postCalls++;
        return await new Promise((_resolve, reject) => {
            init.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
        });
    };
    const fastClient = new Naze({ apiKey: 'nz_live_post', timeout: 40 });
    await assert.rejects(
        () => fastClient.post('/upload/uguuse', { body: { url: 'https://example.com/a.png' } }),
        (err) => err instanceof NazeTimeoutError && err.isTimeout === true,
    );
    assert.equal(postCalls, 1, 'Timed-out POST must not replay to fallback origin');

    // C. Multi-instance isolation under concurrent Promise.all
    resetFailoverState();
    const seenAuth = [];
    globalThis.fetch = async (url, init) => {
        const hdrs = new Headers(init.headers);
        seenAuth.push({ url: String(url), key: hdrs.get('x-api-key') });
        await new Promise((r) => setTimeout(r, 15));
        return new Response(JSON.stringify({ success: true, result: { key: hdrs.get('x-api-key') } }), {
            status: 200,
            headers: { 'content-type': 'application/json' },
        });
    };

    const clientA = new Naze({ apiKey: 'nz_key_ALPHA', baseUrl: 'https://a.example.test', fallbackBaseUrl: null });
    const clientB = new Naze({ apiKey: 'nz_key_BETA', baseUrl: 'https://b.example.test', fallbackBaseUrl: null });

    const [resA, resB] = await Promise.all([
        clientA.games.tebakkata(),
        clientB.games.tebakkata(),
    ]);
    assert.equal(resA.result.key, 'nz_key_ALPHA');
    assert.equal(resB.result.key, 'nz_key_BETA');
    assert.equal(seenAuth.find((s) => s.key === 'nz_key_ALPHA')?.url, 'https://a.example.test/games/tebakkata');
    assert.equal(seenAuth.find((s) => s.key === 'nz_key_BETA')?.url, 'https://b.example.test/games/tebakkata');
});

test('Cloudflare RFC 7807 JSON 502 triggers failover while genuine Naze API JSON 502 does not', async (t) => {
    resetFailoverState();
    const origFetch = globalThis.fetch;
    t.after(() => { globalThis.fetch = origFetch; });

    const cfJson502 = {
        type: 'https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-502/',
        title: 'Error 502: Bad gateway',
        status: 502,
        detail: 'The origin web server returned an invalid or incomplete response to Cloudflare.',
        error_code: 502,
        error_name: 'origin_bad_gateway',
        error_category: 'origin',
        ray_id: 'a734289b985537b5',
        zone: 'naze.dev',
        cloudflare_error: true,
        retryable: true,
        retry_after: 60,
    };

    // 1. Cloudflare JSON 502 -> MUST fail over automatically to HF Space
    const cfCalls = [];
    globalThis.fetch = async (url) => {
        cfCalls.push(String(url));
        if (String(url).startsWith(DEFAULT_BASE_URL)) {
            return new Response(JSON.stringify(cfJson502), {
                status: 502,
                headers: { 'content-type': 'application/json; charset=utf-8', 'retry-after': '60' },
            });
        }
        return new Response(JSON.stringify({ success: true, code: 200, result: { name: 'Indonesia' } }), {
            status: 200,
            headers: { 'content-type': 'application/json' },
        });
    };
    const client = new Naze({ apiKey: 'nz_live_cfjson', fallbackCooldownMs: 60_000 });
    const res = await client.games.tebakbendera();
    assert.equal(res.success, true);
    assert.equal(res.result.name, 'Indonesia');
    assert.deepEqual(cfCalls, [
        `${DEFAULT_BASE_URL}/games/tebakbendera`,
        `${DEFAULT_FALLBACK_BASE_URL}/games/tebakbendera`,
    ]);

    // 2. Genuine Naze API JSON 502 ({ success: false }) -> MUST NOT fail over
    resetFailoverState();
    const backendCalls = [];
    globalThis.fetch = async (url) => {
        backendCalls.push(String(url));
        return new Response(JSON.stringify({
            success: false,
            code: 502,
            message: 'Upstream scraper unavailable',
            error: { code: 'UPSTREAM_ERROR', target: null, details: [] },
        }), { status: 502, headers: { 'content-type': 'application/json; charset=utf-8' } });
    };
    const client2 = new Naze({ apiKey: 'nz_live_cfjson', fallbackCooldownMs: 0 });
    await assert.rejects(
        () => client2.get('/download/tiktok', { url: 'https://vt.tiktok.com/x' }),
        (err) => err instanceof ApiError && err.status === 502 && err.message === 'Upstream scraper unavailable',
    );
    assert.equal(backendCalls.length, 1, 'Genuine Naze API JSON 502 must not trigger failover');

    // 3. When fallback is disabled, Cloudflare JSON 502 surfaces clear RFC 7807 `detail` message
    globalThis.fetch = async () => new Response(JSON.stringify(cfJson502), {
        status: 502,
        headers: { 'content-type': 'application/json; charset=utf-8', 'retry-after': '60' },
    });
    const noFb = new Naze({ apiKey: 'nz_live_cfjson', fallbackBaseUrl: null });
    await assert.rejects(
        () => noFb.games.tebakbendera(),
        (err) => err instanceof ApiError && err.status === 502 && err.message.includes('origin web server'),
    );
});
