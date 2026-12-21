# Supporting blog indexation (cannibalization review)

Five long-tail URLs are **indexable** with **self-canonicals** (see `scripts/seo-support-config.mjs`).

| URL | Primary guide | Unique query angle | Decision |
|-----|---------------|-------------------|----------|
| `/blog/undetected-wardogs-cheats/` | `/blog/are-wardogs-cheats-safe/` | “undetected overwatch 2 cheats” + status labels | **Keep indexable** (~1k words) |
| `/blog/wardogs-anti-cheat-undetected/` | same | “anti-cheat undetected” / DICE stack | **Keep indexable** (distinct title & SERP intent) |
| `/blog/wardogs-aimbot-silent-magic-bullet/` | `/blog/aimbot/` | silent aim / magic bullet myths | **Keep indexable** |
| `/blog/wardogs-esp-wallhack/` | `/blog/esp/` | ranked ESP / wallhack + checkout intent | **Keep indexable** |
| `/blog/wardogs-loot-aim/` | `/blog/loot/` | loot ESP + aim combo | **Keep indexable** |

Re-run after content changes:

```bash
npm run build
node scripts/audit-supporting-blogs.mjs
```

Report: `dist/_reports/supporting-blogs-audit.json`