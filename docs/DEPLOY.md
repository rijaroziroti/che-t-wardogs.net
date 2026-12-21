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
- Both Worker custom domains specify `zone_name = "cheat-wardogs.net"` in `wrangler.toml`. The `cheat-wardogs.net` zone must be active in the same Cloudflare account as `CLOUDFLARE_ACCOUNT_ID`, and the deploy token must be able to manage Workers and the zone. Cloudflare error `10082` means the route's zone could not be inferred or found. If it persists after this config change, add or move the domain's zone to that account and finish its nameserver setup before rerunning deploy.
