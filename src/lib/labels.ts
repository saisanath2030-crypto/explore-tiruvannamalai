import type { TFunction } from 'i18next';

import {
  destinationCategories,
  destinationAreas,
  type DestinationCategory,
  type DestinationArea,
} from '@/data/destinations';

const categoryKeys: Record<string, string> = {
  Temples: 'destinationCategories.temples',
  'Hills & Mountains': 'destinationCategories.hillsMountains',
  Waterfalls: 'destinationCategories.waterfalls',
  'Dams & Lakes': 'destinationCategories.damsLakes',
  'Historical Places': 'destinationCategories.historicalPlaces',
  'Nature & Wildlife': 'destinationCategories.natureWildlife',
  Adventure: 'destinationCategories.adventure',
};

const areaKeys: Record<string, string> = {
  Tiruvannamalai: 'destinationAreas.tiruvannamalai',
  Polur: 'destinationAreas.polur',
  Chengam: 'destinationAreas.chengam',
  Arani: 'destinationAreas.arani',
  Vandavasi: 'destinationAreas.vandavasi',
  Cheyyar: 'destinationAreas.cheyyar',
  Chetpet: 'destinationAreas.chetpet',
  'Other areas': 'destinationAreas.other',
};

export function categoryLabel(category: string, t: TFunction): string {
  return t(categoryKeys[category] ?? category);
}

export function areaLabel(area: string, t: TFunction): string {
  return t(areaKeys[area] ?? area);
}

export function categoryKey(category: string): string {
  return categoryKeys[category] ?? category;
}

export function areaKey(area: string): string {
  return areaKeys[area] ?? area;
}

export const allCategoryKeys = destinationCategories.map((c) => categoryKey(c));
export const allAreaKeys = destinationAreas.map((a) => areaKey(a));
export type { DestinationCategory, DestinationArea };
