# ZoGebouwd

ZoGebouwd is a React website served by an Express application.

## Requirements and commands

Use Node.js 24 LTS (see `.nvmrc` and `package.json`).

```sh
npm ci
npm run dev
npm run build
npm start
npm test
npm run test:e2e
```

`npm run dev` starts Express with Vite middleware and hot-module replacement.
`npm run build` creates the Vite frontend in `dist/` and compiles the TypeScript
server to `dist/server.js`. `npm start` starts that compiled production server;
run a production build first.

## Environment configuration

Copy `.env.example` to `.env` for local settings. Never commit real `.env` files.
Configure production and preview values in the hosting provider's environment
settings; secrets must remain server-side and must never use a `VITE_` prefix.

| Variable | Required | Scope | Purpose |
| --- | --- | --- | --- |
| `PUBLIC_SITE_URL` | Production | Build-time, public URL | HTTPS origin used for canonical/Open Graph URLs and `sitemap.xml`. Do not use a placeholder in production. |
| `RESEND_API_KEY` | Production unless webhook is intentionally used | Server-only secret | Resend API authentication. |
| `CONTACT_TO_EMAIL` | With Resend | Server-only | Verified business inbox receiving contact inquiries. |
| `CONTACT_FROM_EMAIL` | With Resend | Server-only | Sender address on a domain verified in Resend. |
| `CONTACT_WEBHOOK_URL` | Optional alternative | Server-only URL | HTTPS webhook transport, only when deliberately configured. |
| `NODE_ENV` | Set to `production` by hosting in production | Server runtime | Selects production readiness behavior. |
| `PORT` | Optional | Server runtime | HTTP port; defaults to `3000`. |
| `TRUST_PROXY_HOPS` | Production | Server runtime | Required integer matching the verified reverse-proxy hops. Do not set from guesswork; an unset/invalid value keeps proxy headers untrusted and marks production unready. |
| `DISABLE_HMR` | Optional, development only | Vite runtime | Disables Vite HMR/file watching when set to `true`. |
| `GEMINI_API_KEY` | Not used by this app | Platform-managed secret | AI Studio may inject this value; this repository does not read it. Never expose it to the browser. |
| `APP_URL` | Not used by this app | Platform-managed URL | AI Studio may inject this value; this repository does not read it. |

Production readiness requires a valid HTTPS `PUBLIC_SITE_URL` and a configured
contact transport, plus a verified `TRUST_PROXY_HOPS` setting matching the
hosting proxy chain. Resend sender-domain verification must be completed in the
Resend dashboard. `/api/health` reports readiness and missing variable names
only; it never returns secret values. A `503` health response means production
configuration is incomplete. An absent transport is reported to the visitor as
not sent, with the existing direct contact options available.

The contact endpoint's current rate limiter is process-local. It limits a
single server process, but does not coordinate limits across multiple
instances; use a shared rate-limit store or an equivalent verified hosting
control before scaling to multiple instances.

Set `PUBLIC_SITE_URL` to the verified production origin in the production build
environment only. For Vercel preview builds, leave it unset; the build uses
`VERCEL_ENV=preview` to emit `noindex` metadata and disallow crawling. In
development, the contact transport and public URL can remain unset; no email is
sent and no production sitemap is generated. Configure separate Resend test
credentials and a test inbox for previews only if preview email delivery is
deliberately required.

## Browser tests and CI

The Playwright suite tests desktop and mobile customer journeys. Contact API
responses are mocked in browser tests; no real inquiry or customer data is sent.
Install Chromium once with `npx playwright install chromium`, then run
`npm run test:e2e`. GitHub Actions installs Chromium and runs lint, type-check,
unit tests, the production build, and browser tests on pushes and pull requests.
Actions are pinned to immutable commit SHAs; Playwright reports and traces are
uploaded as workflow artifacts.

## SEO and performance

`robots.txt` allows crawling. The build adds a canonical URL, Open Graph URL,
and absolute `sitemap.xml` only when `PUBLIC_SITE_URL` is a valid HTTPS origin.
If it is missing, the build prints a warning and omits those origin-dependent
artifacts rather than publishing an invented domain.

The server's Content Security Policy restricts framing to the same origin and
the ZoGebouwd Google AI Studio preview origin, preserving the existing preview
while preventing arbitrary sites from embedding the page.

Measure Lighthouse against the production server on desktop and mobile before
and after performance changes. Save only scores and findings actually produced
by the Lighthouse run; never infer or promise search rankings.
