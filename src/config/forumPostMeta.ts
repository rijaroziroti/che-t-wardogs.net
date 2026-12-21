/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Admin Commands on Official wardogs?',
    description:
      'Can admin commands work in official Wardogs matches? Read the forum discussion and see how server permissions differ from PC tools.',
  },
  'practice-console': {
    title: 'Forum: Practice Mode vs Live Cheats',
    description:
      'Offline practice vs paid ESP loaders—how buyers separate drills from live wardogs cheats before joining public grow servers.',
  },
  'aim-drill-safe': {
    title: 'Forum: Aim Assist Without Reports',
    description:
      'Smoothing, bite-assist FOV & timing so wardogs combat help stays subtle—community tips for heated official and community fights.',
  },
  'after-patch': {
    title: 'Forum: After a wardogs Patch',
    description:
      'Post-update ritual—loader status, portal version, anti-cheat errors & when to pause cheats until cheat-wardogs.net shows Online again.',
  },
  'lite-or-pro': {
    title: 'Forum: First Buy — Lite or Pro?',
    description:
      'ESP-only Lite vs Pro aim assist—thread links to buy guide, products hub & live loader status before you checkout on PC.',
  },
  'aim-drill-host': {
    title: 'Forum: Private Bite-Assist Drills',
    description:
      'Low-pressure grow drills before enabling Pro aim assist on public wardogs servers—hosting tips from buyers on cheat-wardogs.net.',
  },
  'esp-include': {
    title: 'Forum: What Lite ESP Includes',
    description:
      'Boxes, team indicators and distance labels—what Wardogs Lite lists and which modules require Pro.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & squad filters—first-time wardogs ESP layout advice before you grow on public servers.',
  },
  'fov-settings': {
    title: 'Forum: Aim Assist FOV That Feels Natural',
    description:
      'Soft bite cones & FOV limits that avoid snaps—pair search radius with in-game sensitivity for believable wardogs grow fights.',
  },
  'aim-smooth': {
    title: 'Forum: Aim Assist Smoothing Explained',
    description:
      'What smoothing sliders do for wardogs aim assist—delay, humanization & report hygiene when testing private loaders.',
  },
  'shot-timing-drill': {
    title: 'Forum: Melee Timing Drills in PvP',
    description:
      'Practice bite timing without rage toggles—forum notes on keeping wardogs cheats believable in public wardogs queues.',
  },
  'elite-tools': {
    title: 'Forum: Lite vs Pro Upgrades',
    description:
      'Player ESP, radar and skin tools vs Pro aim assist—community picks for Wardogs subscriptions.',
  },
  'lite-pro': {
    title: 'Forum: Lite vs Pro in Plain English',
    description:
      'ESP-only vs aim assist pricing—who should buy HWID spoofer utilities instead of upgrading combat tiers on cheat-wardogs.net.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how wardogs skin changer checkout works & what streams still show on recordings.',
  },
  'anti-cheat-init': {
    title: 'Forum: anti-cheat Init Failed on wardogs?',
    description:
      'anti-cheat startup errors—repair steps before assuming HWID ban or buying spoofer tools you may not need on PC.',
  },
  'ext-loader': {
    title: 'Forum: External wardogs Loader FAQ',
    description:
      'External loader basics—overlay process, portal updates after patches & why official delivery beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for wardogs ESP—OBS, Discord share & capture cards before you go live with overlays enabled.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after anti-cheat bans on wardogs.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—loader status, tier pick, anti-cheat acceptance & avoiding leaked loader downloads before first inject.',
  },
  'choose-tier': {
    title: 'Forum: Which wardogs Tier to Buy?',
    description:
      'Community tier advice for buy intent—Lite operator ESP vs Pro aim assist plus links to live loader status on cheat-wardogs.net.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  return FORUM_POST_META[slug];
}
