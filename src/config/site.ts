export const SITE_DOMAIN = 'cheat-wardogs.net';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Site mark (favicon + footer). Regenerate: npm run brand:logos */
export const SITE_LOGO = '/images/wardogs-logo-cutout.png';
/** Navbar corner mark */
export const SITE_MARK_IMAGE = '/images/wardogs-logo-cutout.png';
/** Forum sidebar mark */
export const FORUM_LOGO = '/images/wardogs-logo-cutout.png';
export const PRODUCT_BASE = '/products/wardogs-cheats/';
export const TITLE_PREFIX = 'Wardogs Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Discord invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';
