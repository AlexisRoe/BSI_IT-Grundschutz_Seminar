# 0022. Deploy via Cloudflare Workers Builds

Date: 2026-11-28 · Status: accepted

## Context
`.github/workflows/deploy.yml` was meant to deploy `main` with `cloudflare/wrangler-action`. It needs a `CLOUDFLARE_API_TOKEN` repository secret, which was never set. Its last run (2026-11-23) failed for that reason, and the workflow has been disabled by hand since. Meanwhile, Cloudflare Workers Builds, Cloudflare's Git integration for the Worker `bsi-it-grundschutz-seminar`, builds and deploys every push to `main`. It reports a "Workers Builds" check on each commit.

## Decision
- **Cloudflare Workers Builds is the only deploy path.** Build and deploy settings live in the Cloudflare dashboard; `wrangler.jsonc` describes the Worker (static assets from `dist`, SPA fallback).
- **The GitHub Actions deploy workflow is removed** instead of left disabled, so the repository doesn't suggest a second deploy path.
- **No Cloudflare credentials in GitHub.** None are needed, which keeps the API token out of the repository secrets.

## Consequences
The quality gate before deployment is the `PR` workflow (`npm run check`) on pull requests into `main`; the deleted workflow also ran `npm run check` right before deploying. Pushing straight to `main` deploys whatever Workers Builds builds. The `production` GitHub environment was only used by the deleted workflow.
