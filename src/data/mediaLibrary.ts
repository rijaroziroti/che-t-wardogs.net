/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/wardogs).
 */
import { WARDOGS_IMAGE_URLS } from './wardogsImageUrls';

export const heroMediaLibrary = [
  {
    id: 'wardogs-hero-1',
    hero: true,
    src: WARDOGS_IMAGE_URLS[0],
    alt: 'Wardogs tactical gameplay image in the homepage gallery',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-hero-2',
    hero: true,
    src: WARDOGS_IMAGE_URLS[1],
    alt: 'Tactical FPS encounter in a muddy yard in Wardogs',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-hero-3',
    hero: true,
    src: WARDOGS_IMAGE_URLS[2],
    alt: 'Wardogs tactical pine forest scene with HUD overlay',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-hero-4',
    hero: true,
    src: WARDOGS_IMAGE_URLS[3],
    alt: 'Wardogs tactical compound after rain',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-hero-5',
    hero: true,
    src: WARDOGS_IMAGE_URLS[4],
    alt: 'Mr Fitness Wardogs cheats gameplay video still',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
] as const;

/** Blog / product galleries — five wardogs Supabase masters */
export const blogMediaLibrary = [
  {
    id: 'wardogs-shot-1',
    src: WARDOGS_IMAGE_URLS[0],
    alt: 'Wardogs tactical gameplay image for guide articles',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-shot-2',
    src: WARDOGS_IMAGE_URLS[1],
    alt: 'Muddy yard tactical FPS encounter in Wardogs',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-shot-3',
    src: WARDOGS_IMAGE_URLS[2],
    alt: 'Wardogs pine forest gameplay with tactical HUD',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-shot-4',
    src: WARDOGS_IMAGE_URLS[3],
    alt: 'Rain-soaked tactical compound in Wardogs',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-shot-5',
    src: WARDOGS_IMAGE_URLS[4],
    alt: 'Mr Fitness Wardogs gameplay video thumbnail',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-shot-6',
    src: WARDOGS_IMAGE_URLS[4],
    alt: 'Wardogs video still showing a tactical match',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
  {
    id: 'wardogs-shot-7',
    src: WARDOGS_IMAGE_URLS[0],
    alt: 'Wardogs tactical gameplay cover image',
    caption: 'Wardogs gameplay',
    captionDesc: 'Wardogs gameplay view',
  },
] as const;

export type HeroMediaAsset = (typeof heroMediaLibrary)[number];
export type BlogMediaAsset = (typeof blogMediaLibrary)[number];
export type MediaAsset = HeroMediaAsset | BlogMediaAsset;

function findMedia(id: string): MediaAsset | undefined {
  return (
    heroMediaLibrary.find((m) => m.id === id) ?? blogMediaLibrary.find((m) => m.id === id)
  );
}

export function mediaById(id: string): MediaAsset {
  const hit = findMedia(id);
  if (!hit) throw new Error(`Unknown media id: ${id}`);
  return hit;
}

export function blogMediaById(id: string): BlogMediaAsset {
  const hit = blogMediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(`Unknown blog media id: ${id}`);
  return hit;
}
