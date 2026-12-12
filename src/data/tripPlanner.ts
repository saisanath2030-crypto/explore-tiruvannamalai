import { destinations } from './destinations';

export interface TripConfig {
  days: 1 | 2 | 3;
  startLocation: string;
  interestIds: string[];
  styleId: string;
}

export const tripDurations: { days: 1 | 2 | 3; label: string }[] = [
  { days: 1, label: '1 day' },
  { days: 2, label: '2 days' },
  { days: 3, label: '3 days' },
];

export interface TripInterest {
  id: string;
  label: string;
  categories: string[];
}

export const tripInterests: TripInterest[] = [
  { id: 'temples', label: 'Temples', categories: ['Temples'] },
  {
    id: 'hills-nature',
    label: 'Hills and Nature',
    categories: ['Hills & Mountains', 'Nature & Wildlife'],
  },
  { id: 'waterfalls', label: 'Waterfalls', categories: ['Waterfalls'] },
  { id: 'dams-lakes', label: 'Dams and Lakes', categories: ['Dams & Lakes'] },
  { id: 'historical', label: 'Historical Places', categories: ['Historical Places'] },
  { id: 'adventure', label: 'Adventure', categories: ['Adventure'] },
  {
    id: 'culture',
    label: 'Culture and Heritage',
    categories: ['Historical Places', 'Temples'],
  },
];

export interface TravelStyle {
  id: string;
  label: string;
  description: string;
  boosts: Record<string, number>;
}

export const travelStyles: TravelStyle[] = [
  {
    id: 'family',
    label: 'Family',
    description: 'Easy-paced stops the whole family enjoys.',
    boosts: { 'Dams & Lakes': 1.5, Temples: 0.5 },
  },
  {
    id: 'friends',
    label: 'Friends',
    description: 'A lively mix of viewpoints and wide-open spaces.',
    boosts: { Adventure: 1, 'Hills & Mountains': 0.5 },
  },
  {
    id: 'solo',
    label: 'Solo',
    description: 'Quiet places with room to wander at your own pace.',
    boosts: { 'Historical Places': 1, 'Nature & Wildlife': 0.5 },
  },
  {
    id: 'spiritual',
    label: 'Spiritual journey',
    description: 'Temples, ashrams and the sacred hill first.',
    boosts: { Temples: 2, 'Hills & Mountains': 0.5 },
  },
];

export const startLocations = [
  'Tiruvannamalai',
  'Chengam',
  'Polur',
  'Arani',
  'Vandavasi',
  'Cheyyar',
  'Chetpet',
];

export const defaultTripConfig: TripConfig = {
  days: 2,
  startLocation: 'Tiruvannamalai',
  interestIds: ['temples', 'hills-nature'],
  styleId: 'family',
};

export const destinationBySlug = new Map(destinations.map((d) => [d.slug, d]));

const slotNames = ['Morning', 'Afternoon', 'Evening'];

export function slotLabel(index: number): string {
  return index < 3 ? slotNames[index] : 'Flexible';
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateItinerary(config: TripConfig, variant: number): string[] {
  const slots = config.days * 3;
  const matched = new Set(
    config.interestIds.flatMap(
      (id) => tripInterests.find((i) => i.id === id)?.categories ?? []
    )
  );
  const style = travelStyles.find((s) => s.id === config.styleId);
  const rand = mulberry32(1000 + variant * 97);

  const scored = destinations.map((d) => {
    let score = matched.size === 0 ? 0.5 : matched.has(d.category) ? 2 : 0;
    if (style) score += style.boosts[d.category] ?? 0;
    score += rand() * 0.4;
    return { slug: d.slug, score, matched: matched.size === 0 || matched.has(d.category) };
  });
  scored.sort((a, b) => b.score - a.score);

  const primary = scored.filter((s) => s.matched).map((s) => s.slug);
  const secondary = scored.filter((s) => !s.matched).map((s) => s.slug);
  const chosen = primary.length >= Math.min(slots, 4) ? primary : [...primary, ...secondary];
  const picked = chosen.slice(0, slots);

  const rot = picked.length > 0 ? variant % picked.length : 0;
  return [...picked.slice(rot), ...picked.slice(0, rot)];
}

export interface SavedTrip {
  id: string;
  savedAt: number;
  config: TripConfig;
  stops: string[];
}

const STORAGE_KEY = 'explore-tiruvannamalai-saved-trips';

export function loadSavedTrips(): SavedTrip[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t): t is SavedTrip =>
        !!t &&
        typeof t === 'object' &&
        typeof (t as SavedTrip).id === 'string' &&
        Array.isArray((t as SavedTrip).stops)
    );
  } catch {
    return [];
  }
}

function persistTrips(trips: SavedTrip[]): SavedTrip[] {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  } catch {
    // Storage unavailable (private mode etc.) — keep working without persistence.
  }
  return trips;
}

export function saveTrip(config: TripConfig, stops: string[]): SavedTrip[] {
  const trip: SavedTrip = { id: `${Date.now()}`, savedAt: Date.now(), config, stops };
  return persistTrips([trip, ...loadSavedTrips()].slice(0, 12));
}

export function deleteSavedTrip(id: string): SavedTrip[] {
  return persistTrips(loadSavedTrips().filter((t) => t.id !== id));
}

export function buildShareText(config: TripConfig, stops: string[]): string {
  const lines: string[] = [
    'My Tiruvannamalai trip plan — Explore Tiruvannamalai',
    `${config.days} ${config.days === 1 ? 'day' : 'days'} · starting from ${config.startLocation}`,
    '',
  ];
  const groupCount = Math.max(config.days, Math.ceil(stops.length / 3));
  for (let g = 0; g < groupCount; g++) {
    lines.push(`Day ${g + 1}`);
    stops.slice(g * 3, g * 3 + 3).forEach((slug, j) => {
      const d = destinationBySlug.get(slug);
      if (d) lines.push(`  ${slotLabel(j)}: ${d.name}`);
    });
    lines.push('');
  }
  return lines.join('\n').trim();
}
