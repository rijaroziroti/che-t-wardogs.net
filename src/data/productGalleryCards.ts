import { WARDOGS_RAID_IMAGE_URLS } from './wardogsImageUrls';

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
}

/** In-raid gallery cards on the Wardogs products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'wardogs-combat-assist',
    title: 'Combat & Aim',
    image: WARDOGS_RAID_IMAGE_URLS[0],
    imageAlt: 'HBS Forces Wardogs combat gameplay video still',
    tag: 'Combat',
    points: [
      'Review soft aim, target selection and recoil settings.',
      'Choose a readable player ESP layout during fights.',
      'Tune movement assistance for close-range encounters.',
    ],
  },
  {
    id: 'wardogs-esp',
    title: 'Loot & Resource Awareness',
    image: WARDOGS_RAID_IMAGE_URLS[1],
    imageAlt: 'Niksion Wardogs Season 2 gameplay video still at 15 seconds',
    tag: 'Resources',
    points: [
      'Use map and player information to plan resource routes.',
      'Prioritize supplies and objectives before rotating.',
      'Keep awareness markers readable in busy areas.',
    ],
  },
  {
    id: 'wardogs-world-esp',
    title: 'Tactical & Map Intel',
    image: WARDOGS_RAID_IMAGE_URLS[2],
    imageAlt: 'Niksion Wardogs Season 2 tactical gameplay video still at 36 seconds',
    tag: 'Tactics',
    points: [
      'Compare routes to objectives and valuable areas.',
      'Track nearby activity before committing to a push.',
      'Use cover and squad positioning to guide rotations.',
    ],
  },
];
