# Search Console workflow (cheat-wardogs.net)

1. Add the **domain** property for `cheat-wardogs.net` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://cheat-wardogs.net/sitemap-index.xml`
3. After deploy, use **URL inspection** on:

| Intent | URL |
|--------|-----|
| Home / buy | `/` |
| Products hub | `/products/wardogs-cheats/` |
| Loader status | `/status/` |
| Safety guide | `/blog/are-wardogs-cheats-safe/` |
| ESP guide | `/blog/esp/` |
| HWID spoofer | `/products/wardogs-cheats/hwid-spoofer/` |

Historical URLs 301 to current Wardogs routes via `public/_redirects`.
