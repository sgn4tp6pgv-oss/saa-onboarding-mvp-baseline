# MVP Technical Baseline

Minimal reusable baseline for shipping validated SaaS MVPs quickly.

## Local bootstrap

Prerequisites:

- Node.js 20+
- npm 10+

Run one command on a clean machine:

```bash
npm run bootstrap
```

This command installs dependencies, creates `.env.local` from `.env.example` (if missing), then runs lint, tests, and build.

## Development

```bash
npm run dev
```

## CI

`.github/workflows/ci.yml` runs lint, tests, and build on every PR and on pushes to `main`.

## Preview deployments

`.github/workflows/preview.yml` creates a Vercel preview URL for every PR update and comments the URL on the PR.

Setup details are documented in [docs/preview-deployment.md](docs/preview-deployment.md).

## Production promotion

Use [docs/production-promotion-checklist.md](docs/production-promotion-checklist.md) before promoting preview-tested changes to production.

Validation marker: trigger preview workflow on 2026-04-23 21:41:04+02:00.
