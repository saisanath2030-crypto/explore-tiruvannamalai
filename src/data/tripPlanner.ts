import type { Destination } from '@/data/destinations';
import { mapDestinations } from '@/data/mapLocations';

export const tripInterests = [
  { id: 'temples', label: 'Temples' },
  { id: 'spiritual', label: 'Spiritual Places' },
  { id: 'nature', label: 'Nature' },
  { id: 'hills', label: 'Hills' },
  { id: 'waterfalls', label: 'Waterfalls' },
  { id: 'heritage', label: 'History & Heritage' },
] as const;

export type TripInterest = (typeof tripInterests)[number]['id'];

export interface TripConfig {
  startDate: string;
  days: number;
  travellers: number;
  interests: TripInterest[];
}

export interface ItinerarySlot {
  destination: Destination;
}

export interface ItineraryDay {
  day: number;
  date: string | null;
  destinations: Destination[];
}

const interestCategoryMap: Record<TripInterest, string[]> = {
  temples: ['Temples'],
  spiritual: ['Temples'],
  nature: ['Nature & Wildlife', 'Waterfalls', 'Dams & Lakes'],
  hills: ['Hills & Mountains'],
  waterfalls: ['Waterfalls'],
  heritage: ['Historical Places', 'Temples'],
};

export const MAX_DESTINATIONS_PER_DAY = 3;

export function generateItinerary(
  selected: Destination[],
  config: TripConfig
): ItineraryDay[] {
  if (selected.length === 0) return [];

  const interestSet = new Set(config.interests);
  const scored = selected.map((d, idx) => {
    const categories = interestCategoryMap;
    const match = (Object.keys(categories) as TripInterest[]).some(
      (key) => interestSet.has(key) && categories[key].includes(d.category)
    );
    return { destination: d, rank: match ? 0 : 1, order: idx };
  });
  scored.sort((a, b) => a.rank - b.rank || a.order - b.order);

  const perDay = Math.min(
    MAX_DESTINATIONS_PER_DAY,
    Math.max(1, Math.ceil(selected.length / config.days))
  );

  const days: ItineraryDay[] = [];
  let cursor = 0;
  for (let day = 1; day <= config.days && cursor < scored.length; day++) {
    const slice = scored.slice(cursor, cursor + perDay).map((s) => s.destination);
    if (slice.length === 0) break;
    let date: string | null = null;
    if (config.startDate) {
      const d = new Date(config.startDate + 'T00:00:00');
      d.setDate(d.getDate() + (day - 1));
      date = d.toISOString().slice(0, 10);
    }
    days.push({ day, date, destinations: slice });
    cursor += perDay;
  }
  return days;
}

export function formatDateLabel(date: string): string {
  return new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function googleMapsUrlFor(destination: Destination): string {
  const point = mapDestinations.find((m) => m.slug === destination.slug)?.coordinates;
  if (point) {
    return `https://www.google.com/maps/search/?api=1&query=${point.lat},${point.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${destination.name}, Tiruvannamalai district, Tamil Nadu`
  )}`;
}

export interface SavedTrip {
  id: string;
  name: string;
  savedAt: string;
  config: TripConfig;
  destinationSlugs: string[];
  itinerary: { day: number; destinationSlugs: string[] }[];
}

const STORAGE_KEY = 'explore-tiruvannamalai-saved-trips';

export function loadSavedTrips(): SavedTrip[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTrip(trip: SavedTrip): SavedTrip[] {
  const trips = [trip, ...loadSavedTrips()].slice(0, 20);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  return trips;
}

export function deleteTrip(id: string): SavedTrip[] {
  const trips = loadSavedTrips().filter((t) => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  return trips;
}

export function buildShareText(
  config: TripConfig,
  itinerary: ItineraryDay[],
  destinationBySlug: (slug: string) => Destination | undefined
): string {
  const lines: string[] = [];
  lines.push(`My Tiruvannamalai trip — ${config.days} day(s), ${config.travellers} traveller(s)`);
  lines.push('');
  for (const day of itinerary) {
    const dateLabel = day.date ? ` (${formatDateLabel(day.date)})` : '';
    lines.push(`Day ${day.day}${dateLabel}:`);
    for (const d of day.destinations) {
      const maps = googleMapsUrlFor(d);
      lines.push(`  • ${d.name} — ${maps}`);
    }
    lines.push('');
  }
  void destinationBySlug;
  return lines.join('\n');
}
