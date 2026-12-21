# Deploy cheat-wardogs.net (Cloudflare Worker)

Production serves the Astro static build from `dist/` via `src/worker.ts`.

## Build & deploy

```bash
npm ci
npm run build
npx wrangler deploy
```

## Worker settings

In **Cloudflare → Workers & Pages → cheatwardogs → Settings**:

| Variable | Type | Value |
|----------|------|--------|
| `INDEXNOW_KEY` | Secret | Random hex (optional; enables IndexNow on build) |
| `INDEXNOW_HOST` | Plain | `cheat-wardogs.net` (default in `wrangler.toml`) |

Build publishes `https://cheat-wardogs.net/{INDEXNOW_KEY}.txt` when the secret is set.

## Canonical host

- Canonical: `https://cheat-wardogs.net`
- The Worker redirects `www` and HTTP requests to the canonical HTTPS host. Historical page URLs remain mapped to Wardogs pages in `public/_redirects` to preserve existing links.
