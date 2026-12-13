# GarudaBase — Frontend (Astro SSR + Vue 3 + Tailwind v4 + shadcn-vue)

Enterprise-grade, security-first **Astro SSR + Vue 3 + Tailwind CSS v4 + shadcn-vue (Reka UI)** frontend template designed to pair seamlessly with any GarudaBase backend (starting with `garudabase/backend-php-symfony`).

## Security Features

- **BFF `HttpOnly` Cookie Session**: Tokens stay server-side in `HttpOnly` cookies (`/api/auth/login`, `/api/auth/refresh`, `/api/auth/logout`, `/api/auth/me`) — zero JWT exposure in `localStorage`.
- **Automatic Refresh Token Rotation**: Middleware/BFF handles transparent token refresh and clears cookies on reuse/revocation.
- **Zero-JS by Default**: Astro Islands architecture minimizes XSS attack surface; Vue 3 is only hydrated for interactive forms & session management.
- **Strict Security Headers & CSRF**: `src/middleware.ts` enforces `CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and Astro's `checkOrigin: true`.
- **i18n (`en` / `id`)**: Forwards `Accept-Language` to the backend so RFC 9457 `detail` errors are localized.

## Quick Start

```bash
cp .env.example .env
npm install
npm run dev
```
