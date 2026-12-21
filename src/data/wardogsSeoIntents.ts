import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const WARDOGS_SEO_INTENTS = [
  {
    id: 'primary-wardogs-cheat',
    terms: 'wardogs cheat, cheat for wardogs, cheats for wardogs, War Dogs cheats',
    path: '/',
    note: 'Primary brand and product overview; singular query leads the homepage.',
  },
  {
    id: 'status',
    terms:
      'Wardogs cheat status, loader status, undetected Wardogs cheats, patch day, patch day checklist, status page, Wardogs cheats online, EAC patch, loader update, testing status',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'Wardogs ESP, player ESP, operator ESP, objective ESP, player ESP, skeleton ESP, player ESP, distance ESP, weapon ESP, drone ESP, bomb ESP, player ESP, bleed ESP, stamina ESP, box ESP, streamproof ESP',
    path: '/products/wardogs-cheats/lite/',
    note: 'Awareness tier; no aim assist.',
  },
  {
    id: 'pro-aim',
    terms:
      'Wardogs aimbot, soft aim, smoothing aimbot, FOV aimbot, prediction aimbot, humanized aimbot, melee aimbot, operator aimbot, aim assist, triggerbot, smoothing combat assist, stream proof cheat',
    path: '/products/wardogs-cheats/pro/',
    note: 'Soft aim and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms:
      'Wardogs skin changer, unlock all, skin preview, cosmetic preview local, skin cosmetics hack',
    path: '/products/wardogs-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms:
      'HWID spoofer Wardogs, wardogs HWID spoofer, EAC spoofer, spoofer setup, HWID ban, HWID banned fix, hardware ban, EAC hardware ban',
    path: '/products/wardogs-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'wardogs UGC, account recovery, appeal, ban dispute, account ban vs HWID ban',
    path: '/products/wardogs-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms:
      'buy Wardogs cheats, buy wardogs cheat, buy War Dogs cheats, Wardogs cheats 2026, Wardogs cheats 2027, Wardogs cheats 2027, cheats for Wardogs, how to buy, how to buy Wardogs cheats, Wardogs buy guide, single checkout, Wardogs, EAC',
    path: '/products/wardogs-cheats/',
    note: 'Tier table + partner checkout (Zadeyo).',
  },
  {
    id: 'Wardogs-horde',
    terms:
      'Wardogs PC cheat, Wardogs Horde cheat, Wardogs hacks, player ESP, drone awareness, aim assist, recoil control',
    path: '/products/wardogs-cheats/',
    note: 'Same hub as buy; melee/operator vocabulary in copy.',
  },
  {
    id: 'external',
    terms: 'Wardogs external hack, Wardogs external cheat, private loader, portal updates',
    path: '/blog/external/',
    note: 'Architecture; pairs with product hub.',
  },
  {
    id: 'blog-safe',
    terms:
      'are Wardogs cheats safe, Wardogs cheats safe, wardogs cheating, ban risk, EAC ban, undetected Wardogs cheats, HWID vs account ban',
    path: '/blog/are-wardogs-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'blog-eac',
    terms:
      'Wardogs anti cheat, EAC, patch day, patch day checklist, patch day hack, loader status after update',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-anticheat-deep',
    terms: 'wardogs anti cheat, Wardogs Elytra anti cheat, Wardogs anti cheat undetected, ban waves, kernel anti-cheat',
    path: '/blog/wardogs-anti-cheat-undetected/',
    note: 'Secondary AC intent.',
  },
  {
    id: 'blog-aim',
    terms:
      'Wardogs aimbot, soft aim, smoothing aimbot, FOV aimbot, prediction, triggerbot, humanized smoothing, melee tuning',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms:
      'Wardogs ESP, player ESP, operator ESP, objective ESP, player ESP, skeleton ESP, player ESP, dropped equipment water herb player ESP',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-stream',
    terms: 'Wardogs stream proof cheat, streamproof ESP, OBS overlay',
    path: '/blog/stream-proof/',
    note: 'Creators; stream-proof toggle.',
  },
  {
    id: 'blog-radar',
    terms:
      '2D radar, map overlay, web radar second screen, 360 degree radar, player radar, radar hack',
    path: '/blog/map-overlay/',
    note: 'Map overlay vs on-screen ESP.',
  },
  {
    id: 'blog-compare',
    terms: 'lite vs pro, internal vs external, DMA vs external, external loader',
    path: '/blog/lite-vs-pro/',
    note: 'Single comparison URL; hub links here.',
  },
  {
    id: 'blog-settings',
    terms:
      'best settings Wardogs, improve aim, official vs community servers, community server cheats',
    path: '/blog/settings/',
    note: 'Informational; one CTA to products.',
  },
  {
    id: 'cloud-dma',
    terms: 'wardogs dma cheat, Wardogs cloud DMA, DMA vs external, hardware bridge',
    path: '/products/wardogs-cheats/utilities/',
    note: 'Utilities compare + shop card.',
  },
  {
    id: 'price-and-delivery',
    terms: 'Wardogs cheats price, Wardogs cheat 1 day, Wardogs cheat 7 days, Wardogs cheat 30 days, Wardogs instant delivery, Wardogs cheat refund policy',
    path: '/products/wardogs-cheats/details/',
    note: 'Answer purchase questions using verified checkout terms; do not invent prices or durations.',
  },
  {
    id: 'vehicle-and-world-esp',
    terms: 'Wardogs vehicle ESP, Wardogs helicopter ESP, Wardogs tank ESP, Wardogs FOB ESP, Wardogs mine ESP, Wardogs grenade ESP, Wardogs throwables ESP',
    path: '/blog/vehicles/',
    note: 'Explain game-specific ESP categories; confirm actual product support before making feature claims.',
  },
  {
    id: 'mortar-and-map',
    terms: 'Wardogs mortar calculator, Wardogs mortar cheat, Wardogs map overlay',
    path: '/blog/map-overlay/',
    note: 'Explain the distinction between a map overlay and a mortar calculator.',
  },
  {
    id: 'setup-requirements',
    terms: 'Wardogs cheat controller support, Wardogs cheat USB required, Wardogs cheats no USB',
    path: '/products/wardogs-cheats/details/',
    note: 'Only publish a hardware or controller compatibility answer after verifying the seller requirements.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'wardogs cheat',
    'buy Wardogs cheats',
    'Wardogs cheats 2026',
    'Wardogs cheats 2027',
    'cheats for Wardogs',
    'Wardogs PC cheat',
    'undetected Wardogs cheats',
    'Wardogs loader status',
    'how to buy Wardogs cheats',
  ],
  '/status/': [
    'wardogs anti cheat',
    'Wardogs loader status',
    'Wardogs cheat status',
    'Wardogs loader update',
    'Wardogs patch day',
    'undetected Wardogs cheats',
    'Wardogs anti cheat',
    'Wardogs cheats online',
    'Wardogs external loader',
  ],
  '/products/wardogs-cheats/': [
    'buy wardogs cheat',
    'buy Wardogs cheats',
    'Wardogs cheats 2027',
    'cheats for Wardogs',
    'how to buy Wardogs cheats',
    'Wardogs PC cheat',
    'Wardogs Horde cheat',
    'undetected Wardogs cheats',
    'Wardogs EAC',
  ],
  '/products/wardogs-cheats/details/': [
    'Wardogs cheats price',
    'Wardogs buy guide',
    'how to buy Wardogs cheats',
    'Wardogs cheats 2026',
    'Lite vs Pro',
    'Wardogs cheat subscription',
    'checkout',
    'Wardogs cheat status',
    'buy Wardogs cheats',
  ],
  '/products/wardogs-cheats/lite/': [
    'Wardogs ESP',
    'Wardogs operator ESP',
    'Wardogs player ESP',
    'Wardogs objective ESP',
    'Wardogs player ESP',
    'Wardogs weapon ESP',
    'Wardogs 2D radar',
    'Wardogs stream proof',
  ],
  '/products/wardogs-cheats/pro/': [
    'Wardogs aimbot',
    'Wardogs soft aim',
    'Wardogs smoothing aimbot',
    'Wardogs FOV aimbot',
    'Wardogs aim assist',
    'Wardogs triggerbot',
    'Wardogs prediction aimbot',
    'humanized aimbot',
  ],
  '/products/wardogs-cheats/unlock-all/': [
    'Wardogs skin changer',
    'skin cosmetics hack',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/wardogs-cheats/hwid-spoofer/': [
    'wardogs HWID spoofer',
    'Wardogs spoofer setup',
    'wardogs HWID banned fix',
    'Wardogs hardware ban',
    'HWID ban',
    'hardware ban',
  ],
  '/products/wardogs-cheats/ugc/': [
    'wardogs UGC',
    'Wardogs account recovery',
    'ban appeal',
    'account recovery',
  ],
  '/products/wardogs-cheats/utilities/': [
    'wardogs dma cheat',
    'wardogs HWID spoofer',
    'wardogs UGC',
    'Wardogs cloud DMA',
    'hardware ban',
    'account recovery',
  ],
  '/blog/': [
    'Wardogs buy guide',
    'how to buy Wardogs cheats',
    'Wardogs cheats safe',
    'Wardogs ban risk',
    'Wardogs ESP cheat',
    'patch day hack',
    'undetected Wardogs cheats',
    'Wardogs external hack',
  ],
  '/forum/': [
    'Wardogs cheats',
    'Wardogs private cheats',
    'Wardogs loader status',
    'Lite vs Pro',
    'wardogs HWID ban',
    'Wardogs ESP',
  ],
  '/faq/': [
    'Wardogs cheats safe',
    'Wardogs ban risk',
    'Wardogs cheat subscription',
    'Wardogs loader status',
    'Wardogs external hack',
    'buy Wardogs cheats',
  ],
  '/reviews/': [
    'Wardogs cheats',
    'Wardogs cheats 2026',
    'buy Wardogs cheats',
    'Wardogs private cheats',
  ],
  '/support/': [
    'Wardogs javelin anti cheat error',
    'Wardogs loader',
    'Wardogs spoofer setup',
    'buy Wardogs cheats',
    'Wardogs external loader',
    'Wardogs anti cheat',
    'wardogs HWID ban',
    'how to buy Wardogs cheats',
  ],
};

/** Per-article keywords (≤8) for indexable blog URLs. */
export const BLOG_META_KEYWORDS: Record<string, readonly string[]> = {
  'are-wardogs-cheats-safe': [
    'wardogs cheating',
    'are Wardogs cheats safe',
    'Wardogs ban risk',
    'EAC ban',
    'HWID vs account ban',
    'undetected Wardogs cheats',
    'Wardogs anti cheat',
    'hardware ban',
  ],
  'buy-guide': [
    'Wardogs buy guide',
    'Wardogs cheat subscription',
    'how to buy Wardogs cheats',
    'buy Wardogs cheats',
    'cheats for Wardogs',
  ],
  'patch-day': [
    'Wardogs patch day checklist',
    'patch day',
    'Wardogs loader status',
    'Wardogs cheat status',
    'EAC patch',
  ],
  hwid: [
    'wardogs HWID ban',
    'wardogs HWID banned fix',
    'Wardogs spoofer setup',
    'Wardogs hardware ban',
  ],
  external: [
    'Wardogs external hack',
    'Wardogs external cheat',
    'Wardogs private cheats',
    'Wardogs loader update',
  ],
  'stream-proof': [
    'Wardogs stream proof cheat',
    'Wardogs streamproof ESP',
    'Wardogs ESP',
  ],
  esp: [
    'Wardogs ESP',
    'Wardogs operator ESP',
    'player ESP',
    'objective ESP',
    'player ESP',
    'player ESP',
    'skeleton ESP',
  ],
  aimbot: [
    'Wardogs aimbot',
    'soft aim',
    'smoothing aimbot',
    'FOV aimbot',
    'prediction aimbot',
    'triggerbot',
    'melee aimbot',
  ],
  'map-overlay': [
    'Wardogs mortar calculator',
    'Wardogs map overlay',
    '2D radar',
    '360 degree radar',
    'web radar',
    'player radar',
  ],
  'lite-vs-pro': [
    'lite vs pro Wardogs',
    'internal vs external',
    'DMA vs external',
    'Lite ESP',
    'Pro aimbot',
  ],
  loot: ['Wardogs player ESP', 'weapon ESP', 'drone ESP', 'bomb ESP', 'player radar'],
  vehicles: ['Wardogs vehicle ESP', 'Wardogs helicopter ESP', 'Wardogs tank ESP', 'Wardogs FOB ESP', 'Wardogs mine ESP', 'Wardogs grenade ESP', 'Wardogs throwables ESP'],
  settings: [
    'best settings Wardogs',
    'Wardogs aim settings',
    'official vs community servers',
    'Wardogs ESP',
    'FOV aimbot',
  ],
  recoil: [
    'Wardogs strike timing control',
    'Wardogs no strike timing cheat',
    'Wardogs RCS cheat',
    'no spread hack',
  ],
  'wardogs-anti-cheat-undetected': [
    'Wardogs Elytra anti cheat',
    'Wardogs anti cheat',
    'Wardogs anti cheat',
    'undetected Wardogs cheats',
    'Wardogs ban risk',
  ],
  'eac-error': [
    'Wardogs javelin anti cheat error',
    'Wardogs anti cheat',
    'Wardogs anti cheat',
    'wardogs HWID ban',
    'Wardogs loader status',
    'hydra cheat scam',
    'Wardogs hardware ban',
  ],
};

const BLOG_KEYWORD_FALLBACK: readonly string[] = [
  'Wardogs cheats',
  'cheats for Wardogs',
  'buy Wardogs cheats',
  'Wardogs cheats 2026',
  'Wardogs cheats 2027',
  'Wardogs PC cheat',
  'undetected Wardogs cheats',
  'Wardogs loader status',
];

export function getMetaKeywordsForPath(pathname: string): string | undefined {
  const path = normalizeSeoPath(pathname);
  let terms = PAGE_META_KEYWORDS[path];

  if (!terms && path.startsWith('/blog/') && path !== '/blog/') {
    const slug = path.replace(/^\/blog\//, '').replace(/\/$/, '');
    terms = BLOG_META_KEYWORDS[slug] ?? BLOG_KEYWORD_FALLBACK;
  }

  if (!terms?.length) return undefined;
  return terms.slice(0, 8).join(', ');
}
