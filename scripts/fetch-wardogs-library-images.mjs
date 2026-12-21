/**
 * Fetch wardogs Supabase library images:
 * - Hero masters (homepage carousel): wardogs library — refresh when FORCE_WF_HERO_FETCH=1.
 * - Blog / product galleries: same library — refresh when FORCE_WF_BLOG_FETCH=1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];

const WARDOGS_BASE =
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/wardogs';

const MASTERS = {
  showcase:
    `${WARDOGS_BASE}/0e78c912-900f-4849-91c9-74888510b61b/1794392257086-hgqo80-updated-showcase-wardogs-wardogs-cheat-hack-vlone-undetected-2-27-screenshot.webp`,
  beach:
    `${WARDOGS_BASE}/0e78c912-900f-4849-91c9-74888510b61b/1794391484424-tv4zy5-tropical-operator-survival-beach-gameplay.webp`,
  shoreline:
    `${WARDOGS_BASE}/0e78c912-900f-4849-91c9-74888510b61b/1794391470698-bvj1xo-tropical-operator-shoreline-adventure.webp`,
  jungleHud:
    `${WARDOGS_BASE}/0e78c912-900f-4849-91c9-74888510b61b/1794391132695-vcbksq-jungle-root-hunter-hud.webp`,
  wardogs3: `${WARDOGS_BASE}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1793458663436-u7jj0r-wardogs3.webp`,
};

/** Homepage hero carousel */
const HERO_FETCH = [
  {
    id: 'wardogs-hero-1',
    url: MASTERS.showcase,
    alt: 'wardogs wardogs cheat showcase with ESP overlay and HUD on PC',
    caption: 'Loader view',
    captionDesc: 'ESP and menu layers over live wardogs gameplay',
  },
  {
    id: 'wardogs-hero-2',
    url: MASTERS.beach,
    alt: 'Tropical operator survival beach gameplay on wardogs',
    caption: 'Shoreline grow',
    captionDesc: 'Read the beach before you commit to a hunt',
  },
  {
    id: 'wardogs-hero-3',
    url: MASTERS.shoreline,
    alt: 'Tropical operator shoreline adventure on wardogs wardogs',
    caption: 'Coast rotation',
    captionDesc: 'Spot subs and ambush lanes along the water',
  },
  {
    id: 'wardogs-hero-4',
    url: MASTERS.jungleHud,
    alt: 'wardogs jungle hunt with urban tactical HUD and overlay markers',
    caption: 'Jungle reads',
    captionDesc: 'HUD cues when roots and cover get dense',
  },
  {
    id: 'wardogs-hero-5',
    url: MASTERS.wardogs3,
    alt: 'wardogs gameplay screenshot with cheat overlay on PC',
    caption: 'Field ESP',
    captionDesc: 'Player and threat markers in open terrain',
  },
];

/** Blogs, product slides — reuse hero masters */
const BLOG_FETCH = [
  { id: 'wardogs-shot-1', url: MASTERS.showcase, alt: HERO_FETCH[0].alt },
  { id: 'wardogs-shot-2', url: MASTERS.beach, alt: HERO_FETCH[1].alt },
  { id: 'wardogs-shot-3', url: MASTERS.shoreline, alt: HERO_FETCH[2].alt },
  { id: 'wardogs-shot-4', url: MASTERS.jungleHud, alt: HERO_FETCH[3].alt },
  { id: 'wardogs-shot-5', url: MASTERS.wardogs3, alt: HERO_FETCH[4].alt },
  { id: 'wardogs-shot-6', url: MASTERS.showcase, alt: HERO_FETCH[0].alt },
  { id: 'wardogs-shot-7', url: MASTERS.jungleHud, alt: HERO_FETCH[3].alt },
];

const RAID_BASE = `${WARDOGS_BASE}/225f6a30-6122-4c29-9cf0-e9e2b7459c9b`;

/** Products hub in-raid flip cards */
const GALLERY_FETCH = [
  {
    id: 'wardogs-gallery-1',
    url: `${RAID_BASE}/1796679628275-7k20v8-wardogs1.webp`,
    alt: 'wardogs in-raid screenshot with cheat overlay wardogs1',
  },
  {
    id: 'wardogs-gallery-2',
    url: `${RAID_BASE}/1796679645625-r9fgt2-wardogs2.webp`,
    alt: 'wardogs in-raid gameplay with ESP markers wardogs2',
  },
  {
    id: 'wardogs-gallery-3',
    url: `${RAID_BASE}/1796679664412-j77b1q-wardogs3.webp`,
    alt: 'wardogs in-raid combat with overlay HUD wardogs3',
  },
];

fs.mkdirSync(blogDir, { recursive: true });

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function writeDerivatives(item, buf, sharp) {
  const master = path.join(blogDir, `${item.id}.webp`);
  await sharp(buf).webp({ quality: 82, effort: 6 }).toFile(master);
  await sharp(buf)
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .webp({ quality: 78 })
    .toFile(path.join(blogDir, `${item.id}-og.webp`));
  for (const width of widths) {
    await sharp(buf)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 68 })
      .toFile(path.join(blogDir, `${item.id}-${width}.webp`));
  }
}

async function fetchSet(list, { skipIfPresent, label }) {
  const { default: sharp } = await import('sharp');
  for (const item of list) {
    const master = path.join(blogDir, `${item.id}.webp`);
    if (skipIfPresent && fs.existsSync(master)) {
      process.stdout.write(`${item.id} (cached) `);
      continue;
    }
    process.stdout.write(item.id);
    const buf = await download(item.url);
    await writeDerivatives(item, buf, sharp);
    process.stdout.write(' ok ');
  }
  console.log(`\n${label}`);
}

const forceBlog = process.env.FORCE_WF_BLOG_FETCH === '1' || process.env.FORCE_OW2_FETCH === '1';
const forceHero = process.env.FORCE_WF_HERO_FETCH === '1' || process.env.FORCE_OW2_FETCH === '1';

const heroMissing = HERO_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (heroMissing || forceHero) {
  await fetchSet(HERO_FETCH, { skipIfPresent: false, label: `Hero carousel (${HERO_FETCH.length} shots).` });
} else {
  console.log('Hero masters present; set FORCE_WF_HERO_FETCH=1 to refresh.');
}

const blogMissing = BLOG_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (blogMissing || forceBlog) {
  await fetchSet(BLOG_FETCH, { skipIfPresent: false, label: `Blog WF library (${BLOG_FETCH.length} shots).` });
} else {
  console.log('Blog WF masters present; set FORCE_WF_BLOG_FETCH=1 to refresh from Supabase.');
}

const galleryMissing = GALLERY_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (galleryMissing || forceBlog) {
  await fetchSet(GALLERY_FETCH, { skipIfPresent: false, label: `Gallery WF shots (${GALLERY_FETCH.length}).` });
} else {
  console.log('Gallery masters present; set FORCE_WF_BLOG_FETCH=1 to refresh.');
}

/** Remove stale blog files not in operator or blog sets. */
const keep = new Set([
  ...HERO_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
  ...BLOG_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
  ...GALLERY_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
]);

let pruned = 0;
for (const name of fs.readdirSync(blogDir)) {
  if (!/\.webp$/i.test(name)) continue;
  if (keep.has(name)) continue;
  if (!name.startsWith('wardogs-')) continue;
  fs.unlinkSync(path.join(blogDir, name));
  pruned++;
}
console.log(`Pruned ${pruned} unused blog derivative(s).`);