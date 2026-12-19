<div align="center">

# naze-api

[![NPM Version](https://img.shields.io/npm/v/naze-api.svg?style=flat-square)](https://www.npmjs.com/package/naze-api)
[![NPM Downloads](https://img.shields.io/npm/dt/naze-api.svg?style=flat-square)](https://www.npmjs.com/package/naze-api)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6.svg?style=flat-square)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/npm/l/naze-api.svg?style=flat-square)](https://github.com/nazedev/naze-api/blob/main/LICENSE)

**Official TypeScript and JavaScript Client SDK for [Naze API](https://naze.dev).**

Zero-dependency, strictly typed, dual-module (ESM and CommonJS) SDK providing programmatic access to 1,380+ REST endpoints across 30 categories.

[Documentation](https://naze.dev/docs) · [API Reference](https://naze.dev/docs/api) · [NPM Registry](https://www.npmjs.com/package/naze-api) · [Report an Issue](https://github.com/nazedev/naze-api/issues)

</div>

---

## Overview

`naze-api` is the official client library for integrating the [Naze API](https://naze.dev) platform into Node.js backends, serverless edge functions, and modern browser applications. Built directly on the standard `fetch` API with zero runtime dependencies, the SDK provides deterministic TypeScript definitions, semantic method names, and structured options objects for every endpoint.

### Key Capabilities

| Capability | Description |
| :--- | :--- |
| **Comprehensive Coverage** | Access 1,380+ production endpoints across 30 domain categories and dedicated authentication introspection. |
| **Zero Dependencies** | Relies exclusively on the native `fetch` API, minimizing bundle size and eliminating supply-chain overhead. |
| **Strict TypeScript Support** | Ships complete `.d.ts` and `.d.mts` declarations with union types and destructured options objects. |
| **Dual Module Output** | First-class support for both ECMAScript Modules (`import`) and CommonJS (`require`). |
| **Tree-Shakable Architecture** | Import the unified `Naze` client for convenience or individual service classes for minimal edge bundles. |
| **Automatic Origin Failover** | Seamlessly fails over from `https://naze.dev/api/v1` to `https://nazedev-api.hf.space` during edge/tunnel outages (`530`, `520–526`, non-JSON `502–504`, network/timeout errors) with 60s sticky cooldown and automatic recovery. |
| **Authentication Introspection** | Built-in `naze.auth` namespace to verify API keys, inspect active scopes, and track remaining daily quota. |

---

## Requirements

| Environment | Minimum Version | Notes |
| :--- | :--- | :--- |
| **Node.js** | `>= 18.0.0` | Required for native global `fetch` support without polyfills. |
| **TypeScript** | `>= 5.0.0` | Recommended for full type inference and IDE autocompletion. |
| **Bun / Deno** | Latest | Supported natively via standard Web Fetch APIs. |
| **Browsers** | ES2022+ | Compatible with modern Chromium, Firefox, and Safari releases. |

---

## Installation

Install the package using your preferred package manager:

```bash
npm install naze-api
```

```bash
pnpm add naze-api
```

```bash
yarn add naze-api
```

```bash
bun add naze-api
```

---

## Configuration

### Environment Variables

The `Naze` client automatically resolves your API key from the `NAZE_API_KEY` environment variable when `apiKey` is omitted from the constructor options.

```bash
export NAZE_API_KEY="nz_live_your_api_key_here"
```

> [!IMPORTANT]
> Never hardcode production API keys in client-side bundles or commit them to version control. Always store credentials in environment variables or a dedicated secrets manager.

### Client Options (`NazeConfig`)

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `apiKey` | `string \| undefined` | `process.env.NAZE_API_KEY` | Your Naze API key. Sent via `x-api-key` and `apikey` headers, as well as Bearer authorization. |
| `baseUrl` | `string` | `"https://naze.dev/api/v1"` | Base URL for API requests. Override only for staging or self-hosted deployments. |
| `fallbackBaseUrl` | `string \| null \| undefined` | `"https://nazedev-api.hf.space"` *(auto when using default `naze.dev`)* | Automatic failover origin used when the primary gateway is unreachable (network/timeout error, Cloudflare Tunnel `530`, or non-JSON `502`/`503`/`504`). Pass `null` or `""` to disable. |
| `fallbackCooldownMs` | `number` | `60000` | Sticky cooldown window (ms) to route directly to the fallback origin after a primary outage before probing `naze.dev` again for automatic recovery. |
| `timeout` | `number` | `30000` | Per-attempt request timeout in milliseconds. |
| `headers` | `Record<string, string>` | `undefined` | Custom HTTP headers merged into every outgoing request. |

---

## Quick Start

### Unified Client (ESM / TypeScript)

The unified `Naze` class exposes all 30 category namespaces plus authentication utilities from a single entry point.

```typescript
import { Naze } from 'naze-api';

const naze = new Naze({
  apiKey: process.env.NAZE_API_KEY,
  baseUrl: 'https://naze.dev/api/v1',
});

async function main() {
  // Verify API key status and remaining daily quota
  const auth = await naze.auth.verifyApiKey({});
  console.log('Account Quota:', auth.data?.quota);

  // Search TikTok videos using typed options
  const searchResults = await naze.search.tiktok({
    query: 'typescript tutorial',
    type: 'video',
  });
  console.log('Search Results:', searchResults);

  // Generate an AI completion
  const aiResponse = await naze.ai.chatgpt({
    message: 'Summarize the benefits of strict static typing in three bullet points.',
  });
  console.log('AI Response:', aiResponse);

  // Download media metadata
  const media = await naze.download.douyin({
    url: 'https://v.douyin.com/example/',
  });
  console.log('Media:', media);
}

main().catch(console.error);
```

### CommonJS (Node.js)

```javascript
const { Naze } = require('naze-api');

const naze = new Naze({
  apiKey: process.env.NAZE_API_KEY,
});

async function run() {
  const result = await naze.search.tiktok({
    query: 'architecture',
    type: 'video',
  });
  console.log(result);
}

run().catch((err) => {
  console.error('Request failed:', err.message);
});
```

### Modular Tree-Shaking (Edge & Serverless)

When targeting size-constrained runtimes such as Cloudflare Workers, Vercel Edge Functions, or AWS Lambda, import only the required service classes so your bundler can eliminate unused code.

```typescript
import { OpenAPI, SearchService, DownloadService } from 'naze-api';

OpenAPI.BASE = 'https://naze.dev/api/v1';
OpenAPI.HEADERS = { 'x-api-key': process.env.NAZE_API_KEY ?? '' };

export async function handleRequest() {
  const search = await SearchService.tiktok({ query: 'minimalism' });
  const video = await DownloadService.tiktok({ url: 'https://vt.tiktok.com/example/' });
  return { search, video };
}
```

> [!TIP]
> In Visual Studio Code, Cursor, or WebStorm, type `naze.` to browse all available namespaces, and type `naze.search.` (or any namespace) to inspect every method signature and its required or optional parameters directly via IntelliSense.

---

## Error Handling

All non-2xx HTTP responses reject with an `ApiError` instance containing structured request and response metadata.

```typescript
import { Naze, ApiError } from 'naze-api';

const naze = new Naze({ apiKey: process.env.NAZE_API_KEY });

async function fetchSafely() {
  try {
    const response = await naze.search.tiktok({ query: 'design systems' });
    return response;
  } catch (error) {
    if (error instanceof ApiError) {
      console.error(`HTTP ${error.status} (${error.statusText})`);
      console.error('Request URL:', error.url);
      console.error('Response Body:', error.body);

      if (error.status === 401 || error.status === 403) {
        // Handle invalid, revoked, or insufficient-scope API keys
      } else if (error.status === 429) {
        // Implement exponential backoff before retrying
      }
    } else {
      console.error('Unexpected runtime error:', error);
    }
    throw error;
  }
}
```

### HTTP Status Reference

| Status Code | Meaning | Recommended Action |
| :--- | :--- | :--- |
| `400` | Bad Request | Inspect required query or body parameters for missing or malformed values. |
| `401` | Unauthorized | Verify that `apiKey` is provided, active, and not expired. |
| `403` | Forbidden | Confirm that your plan tier or key scopes permit access to the endpoint. |
| `404` | Not Found | Confirm the endpoint path and resource identifier. |
| `429` | Too Many Requests | Respect rate limits and retry after the cooldown window. |
| `5xx` | Server Error | Retry using exponential backoff; check service status if the error persists. |

> [!WARNING]
> Exceeding your plan's per-minute or daily request quota results in `429 Too Many Requests` responses. Use `naze.auth.verifyApiKey({})` to monitor remaining quota without consuming request limits.

---

## Request Cancellation

Every SDK method returns a `CancelablePromise<T>`, allowing you to abort in-flight HTTP requests when a user navigates away or a timeout threshold is reached.

```typescript
import { Naze, CancelError } from 'naze-api';

const naze = new Naze({ apiKey: process.env.NAZE_API_KEY });

const request = naze.ai.chatgpt({ message: 'Write a detailed technical essay.' });

// Abort the request if it takes longer than 5 seconds
const timer = setTimeout(() => request.cancel(), 5000);

try {
  const result = await request;
  clearTimeout(timer);
  console.log(result);
} catch (error) {
  clearTimeout(timer);
  if (error instanceof CancelError) {
    console.warn('Request was cancelled.');
  } else {
    throw error;
  }
}
```

---

## Concurrency & Runtime Notes

> [!CAUTION]
> Underlying generated service classes read from the shared `OpenAPI` singleton configuration object. Constructing multiple `Naze` instances with different API keys concurrently inside the same Node.js process will overwrite `OpenAPI.HEADERS` with the most recently instantiated client's credentials. For single-tenant servers, scripts, and browser sessions, this behavior is transparent and safe.

---

## Category Namespaces

The SDK organizes 1,380+ endpoints into 31 structured namespaces (30 feature categories plus Authentication):

| Namespace | Service Class | Scope & Capabilities |
| :--- | :--- | :--- |
| `naze.auth` | `AuthenticationService` | API key verification, introspection, active scopes, and daily quota tracking. |
| `naze.ai` | `AiService` | ChatGPT, DeepSeek, Claude, Gemini, Flux image generation, and AI utilities. |
| `naze.animals` | `AnimalsService` | Animal facts, breed datasets, image lookups, and unit converters. |
| `naze.anime` | `AnimeService` | Anime search, character profiles, wallpapers, and airing schedules. |
| `naze.bypass` | `BypassService` | Link decoders, URL shortener bypassers, and redirect extractors. |
| `naze.create` | `CreateService` | Image generation, meme templates, photo filters, and text-to-image tools. |
| `naze.developer` | `DeveloperService` | DNS lookup, WHOIS, package registry metadata, IP intelligence, and dev utilities. |
| `naze.download` | `DownloadService` | Media downloaders for TikTok, YouTube, Instagram, Douyin, Spotify, and more. |
| `naze.education` | `EducationService` | Astronomy datasets, exoplanets, mathematical solvers, and academic references. |
| `naze.entertainment` | `EntertainmentService` | Trivia, jokes, text transformations, and interactive entertainment datasets. |
| `naze.ephoto360` | `Ephoto360Service` | 3D typography, logo effects, and custom text photo rendering. |
| `naze.finance` | `FinanceService` | Currency exchange rates, bank code lookup, BIN validation, and market data. |
| `naze.games` | `GamesService` | Game account lookups, player statistics, leaderboards, and game data. |
| `naze.geography` | `GeographyService` | Country metadata, coordinates, postal regions, and geospatial utilities. |
| `naze.health` | `HealthService` | Medical calculators, BMI, calorie estimators, and health reference data. |
| `naze.media` | `MediaService` | Subtitle search, streaming utilities, and media metadata inspection. |
| `naze.music` | `MusicService` | Track search, lyrics retrieval, audio metadata, and Spotify integrations. |
| `naze.news` | `NewsService` | Real-time global and Indonesian news aggregations. |
| `naze.other` | `OtherService` | Postal code lookup, Fear & Greed index, and miscellaneous utilities. |
| `naze.photofunia` | `PhotofuniaService` | Billboard, retro, neon, and custom graphic text templates. |
| `naze.primbon` | `PrimbonService` | Indonesian traditional calendar, weton calculations, and cultural references. |
| `naze.random` | `RandomService` | Randomized quotes, avatars, trivia facts, and media generators. |
| `naze.religion` | `ReligionService` | Quran verses, Hadith collections, daily prayers, and prayer schedules. |
| `naze.search` | `SearchService` | Web search, DuckDuckGo, Google CSE, TikTok, YouTube, and platform search. |
| `naze.social` | `SocialService` | Social profile inspection, account analytics, and follower metrics. |
| `naze.sports` | `SportsService` | Match fixtures, league standings, and tournament statistics. |
| `naze.text` | `TextService` | Text encoders, ciphers, Morse code, Zalgo, and string transformations. |
| `naze.textpro` | `TextproService` | 100+ TextPro 3D neon, metallic, luxury, and glitch banner generators. |
| `naze.tools` | `ToolsService` | 2FA generators, QR code and barcode utilities, encryption, and converters. |
| `naze.upload` | `UploadService` | Temporary file and image hosting uploaders. |
| `naze.weather` | `WeatherService` | BMKG weather forecasts, earthquake alerts, and air quality indices. |

> [!NOTE]
> Convenience aliases are also provided on the `Naze` client instance: `naze.authentication` (`naze.auth`), `naze.downloader` (`naze.download`), and `naze.uploader` (`naze.upload`).

---

## Resources

- **Official Website**: [https://naze.dev](https://naze.dev)
- **API Documentation**: [https://naze.dev/docs](https://naze.dev/docs)
- **NPM Package**: [https://www.npmjs.com/package/naze-api](https://www.npmjs.com/package/naze-api)
- **Python SDK**: [https://pypi.org/project/naze-api](https://pypi.org/project/naze-api)

---

## License

Released under the **ISC License**. Copyright (c) 2026 [nazedev](https://naze.dev).
