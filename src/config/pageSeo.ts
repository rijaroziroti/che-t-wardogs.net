/** Unique search titles, descriptions (150 chars max), and visible headings by route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Wardogs Cheat for PC | ESP, Soft Aim & Status',
    description: 'Explore the Wardogs cheat for PC: ESP, soft aim and utilities. Check current status, compare products and review setup before buying.',
    h1: 'Wardogs Cheats for PC', h2: 'Features, Tools & Updates',
  },
  '/products/wardogs-cheats/': {
    title: 'Buy Wardogs Cheats | ESP, Aim & Utilities',
    description: 'Compare Wardogs cheat tiers, ESP, aim features and utilities. Review current status and product details before choosing access for PC.',
    h1: 'Buy Wardogs Cheats', h2: 'ESP, Aim Features & Utilities',
  },
  '/products/wardogs-cheats/lite/': {
    title: 'Wardogs ESP Cheats for PC | Lite Features',
    description: 'See what Wardogs Lite includes, from player ESP and map markers to display options. Check compatibility and status before checkout.',
    h1: 'Wardogs ESP Cheats for PC',
  },
  '/products/wardogs-cheats/pro/': {
    title: 'Wardogs Pro Cheats | Aim Assist & ESP',
    description: 'Compare Wardogs Pro aim assistance, ESP and tuning options. Review setup details and current loader status before choosing a tier.',
    h1: 'Wardogs Pro Cheats: Aim Assist & ESP',
  },
  '/products/wardogs-cheats/unlock-all/': {
    title: 'Wardogs Skin Changer | Local Preview',
    description: 'Learn how the Wardogs skin preview works, what appears only on your PC, and how it differs from permanent game inventory items.',
    h1: 'Wardogs Skin Changer',
  },
  '/products/wardogs-cheats/hwid-spoofer/': {
    title: 'Wardogs HWID Spoofer | Hardware Ban Help',
    description: 'Understand Wardogs HWID restrictions, setup requirements and recovery options. Check whether your issue is device or account related.',
    h1: 'Wardogs HWID Spoofer for Hardware Bans',
  },
  '/products/wardogs-cheats/ugc/': {
    title: 'Wardogs Ban Appeal | UGC Recovery Tools',
    description: 'Organize Wardogs appeal notes, evidence and timelines. See what UGC recovery tools can help with and what they cannot guarantee.',
    h1: 'Wardogs Ban Appeal & Account Recovery',
  },
  '/products/wardogs-cheats/utilities/': {
    title: 'Wardogs Cheat Utilities | Spoofer & UGC',
    description: 'Compare Wardogs HWID, UGC and DMA utilities. Match the product to your hardware, account or setup needs before checkout.',
    h1: 'Wardogs Cheat Utilities: Spoofer & Recovery',
  },
  '/products/wardogs-cheats/details/': {
    title: 'Wardogs Cheats Pricing | Tiers & Delivery',
    description: 'Review Wardogs cheat tiers, delivery steps and checkout details. Compare Lite and Pro features and check current status before buying.',
    h1: 'Wardogs Cheats Pricing & Checkout', h2: 'Modules included & secure delivery',
  },
  '/blog/': {
    title: 'Wardogs Cheats Guides | Setup & Updates',
    description: 'Read Wardogs guides on ESP, setup, updates, settings and troubleshooting. Find practical answers before choosing a product or changing your setup.',
    h1: 'Wardogs Cheats Guides', h2: 'Features, Setup & Updates',
  },
  '/forum/': {
    title: 'Wardogs Cheats Forum | Community Help',
    description: 'Browse Wardogs discussions about setup, ESP, product tiers and updates, with links to detailed guides and support resources.',
    h1: 'Wardogs Cheat Forum', h2: 'Community Discussions & Support',
  },
  '/reviews/': {
    title: 'Wardogs Cheats Reviews | Buyer Feedback',
    description: 'Read buyer feedback about Wardogs product setup, features, updates and support. Browse reviews by product or star rating.',
    h1: 'Wardogs Cheats Reviews', h2: 'Buyer ratings and feedback',
  },
  '/faq/': {
    title: 'Wardogs Cheats FAQ | Setup & Recovery',
    description: 'Get answers about Wardogs product tiers, setup, loader status, account restrictions, recovery tools, checkout and delivery.',
    h1: 'Wardogs Cheats FAQ', h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'Wardogs Cheats Terms of Sale',
    description: 'Review the terms for Wardogs product licenses, digital delivery, refunds and acceptable use before placing an order.',
    h1: 'Wardogs Cheats Terms of Sale',
  },
  '/about/': {
    title: 'About cheat-wardogs.net | Wardogs PC',
    description: 'Learn about cheat-wardogs.net, our Wardogs product guides, status updates, support channels and editorial approach.',
    h1: 'About Buy Wardogs Cheats',
  },
  '/status/': {
    title: 'Wardogs Cheat Status | Loader Updates',
    description: 'Check current Wardogs loader and product status before checkout or launch. See whether supported features are online, updating or offline.',
    h1: 'Wardogs Cheats Loader Status',
  },
  '/support/': {
    title: 'Wardogs Cheat Support | Setup & Checkout',
    description: 'Get help with Wardogs setup, loader access, checkout and troubleshooting. Find the right support route and details for your request.',
    h1: 'Wardogs Cheats Support & Setup Help', h2: 'Loader & checkout help',
  },
  '/privacy/': {
    title: 'Privacy Policy | cheat-wardogs.net',
    description: 'Read how cheat-wardogs.net handles site analytics, support requests and information related to checkout partners.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | Wardogs Cheats',
    description: 'This page could not be found. Visit Wardogs product details, setup guides, current status or support.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}
