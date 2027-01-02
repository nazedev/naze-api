export const DEFAULT_BASE_URL = 'https://naze.dev/api/v1';
export const DEFAULT_FALLBACK_BASE_URL = 'https://nazedev-api.hf.space';
export const DEFAULT_FALLBACK_COOLDOWN_MS = 60_000;
export const DEFAULT_TIMEOUT_MS = 60_000;

/**
 * Cloudflare origin/tunnel unreachable status codes (e.g., 530 = Error 1033 Argo Tunnel offline
 * when home STB/Nginx loses power, 520-526 = Cloudflare origin unreachable/SSL/timeout).
 */
const CF_ORIGIN_ERROR_STATUSES = new Set([520, 521, 522, 523, 524, 525, 526, 530]);

/**
 * Gateway error status codes that trigger failover ONLY when the response is NOT JSON
 * (i.e. Cloudflare/Nginx HTML error page rather than a structured Naze API backend JSON error).
 */
const GATEWAY_HTML_ERROR_STATUSES = new Set([502, 503, 504]);

const DEFAULT_PRIMARY_BASES = new Set([
    'https://naze.dev/api/v1',
    'https://www.naze.dev/api/v1',
]);

const MAX_TRACKED_FAILOVER_KEYS = 64;
const primaryUnhealthyUntilMap = new Map<string, number>();

export function normalizeBaseUrl(url: string): string {
    return url.trim().replace(/\/+$/, '');
}

export function isDefaultNazeBaseUrl(url: string): boolean {
    return DEFAULT_PRIMARY_BASES.has(normalizeBaseUrl(url).toLowerCase());
}

export function resolveFallbackBaseUrl(
    baseUrl: string,
    fallbackBaseUrl?: string | null,
): string | undefined {
    const normalizedPrimary = normalizeBaseUrl(baseUrl);

    // Explicit opt-out via null or empty string
    if (fallbackBaseUrl === null || fallbackBaseUrl === '') {
        return undefined;
    }

    if (typeof fallbackBaseUrl === 'string') {
        const normalizedFallback = normalizeBaseUrl(fallbackBaseUrl);
        if (!normalizedFallback || normalizedFallback === normalizedPrimary) {
            return undefined;
        }
        return normalizedFallback;
    }

    // Default behavior: auto-enable HF Space fallback when using default naze.dev primary domain
    if (isDefaultNazeBaseUrl(normalizedPrimary)) {
        return DEFAULT_FALLBACK_BASE_URL;
    }

    return undefined;
}

export function isGatewayErrorStatus(status: number): boolean {
    return GATEWAY_HTML_ERROR_STATUSES.has(status);
}

export function isCloudflareJsonError(body: unknown): boolean {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return false;
    }
    const obj = body as Record<string, unknown>;
    // Never failover a genuine Naze API backend JSON error envelope
    if (typeof obj.success === 'boolean') {
        return false;
    }
    if (obj.cloudflare_error === true) {
        return true;
    }
    if (typeof obj.type === 'string' && /developers\.cloudflare\.com/i.test(obj.type)) {
        return true;
    }
    if (
        typeof obj.ray_id === 'string' &&
        (obj.error_category === 'origin' ||
            obj.error_category === 'cloudflare' ||
            typeof obj.error_name === 'string')
    ) {
        return true;
    }
    return false;
}

export function shouldFailoverResponse(
    status: number,
    contentType?: string | null,
    parsedBody?: unknown,
): boolean {
    if (CF_ORIGIN_ERROR_STATUSES.has(status)) {
        return true;
    }
    if (GATEWAY_HTML_ERROR_STATUSES.has(status)) {
        const ct = (contentType || '').toLowerCase();
        if (!ct.includes('application/json') && !ct.includes('+json')) {
            return true;
        }
        return isCloudflareJsonError(parsedBody);
    }
    return false;
}

export function isIdempotentMethod(method?: string): boolean {
    const m = (method || 'GET').toUpperCase();
    return m === 'GET' || m === 'HEAD' || m === 'OPTIONS';
}

function getStateKey(primaryBase: string, fallbackBase: string): string {
    return `${normalizeBaseUrl(primaryBase)}|${normalizeBaseUrl(fallbackBase)}`;
}

export function getOrderedBaseUrls(primaryBase: string, fallbackBase?: string): string[] {
    const primary = normalizeBaseUrl(primaryBase);
    const fallback = fallbackBase ? normalizeBaseUrl(fallbackBase) : undefined;

    if (!fallback || fallback === primary) {
        return [primary];
    }

    const key = getStateKey(primary, fallback);
    const unhealthyUntil = primaryUnhealthyUntilMap.get(key) ?? 0;

    if (Date.now() < unhealthyUntil) {
        return [fallback, primary];
    }

    return [primary, fallback];
}

export function markPrimaryUnhealthy(
    primaryBase: string,
    fallbackBase: string,
    cooldownMs: number = DEFAULT_FALLBACK_COOLDOWN_MS,
): void {
    const key = getStateKey(primaryBase, fallbackBase);
    const safeCooldown = Number.isFinite(cooldownMs) && cooldownMs > 0 ? cooldownMs : 0;
    if (safeCooldown > 0) {
        if (primaryUnhealthyUntilMap.size >= MAX_TRACKED_FAILOVER_KEYS && !primaryUnhealthyUntilMap.has(key)) {
            const oldestKey = primaryUnhealthyUntilMap.keys().next().value;
            if (oldestKey) primaryUnhealthyUntilMap.delete(oldestKey);
        }
        primaryUnhealthyUntilMap.set(key, Date.now() + safeCooldown);
    }
}

export function markPrimaryHealthy(primaryBase: string, fallbackBase: string): void {
    const key = getStateKey(primaryBase, fallbackBase);
    primaryUnhealthyUntilMap.delete(key);
}

export function resetFailoverState(): void {
    primaryUnhealthyUntilMap.clear();
}
