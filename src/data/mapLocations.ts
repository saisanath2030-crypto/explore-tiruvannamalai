import { destinations } from '@/data/destinations';

export interface LatLng {
  lat: number;
  lng: number;
}

/**
 * Coordinates from verified public sources only:
 * - Arunachaleswarar Temple: Wikipedia infobox (12.2316, 79.0672)
 * - Sathanur Dam: Wikipedia infobox (12.1334278, 78.9468472)
 * - Parvathamalai summit: surveyed trail/elevation records (12.4375211, 78.9716564)
 * - Jawadhu Hills block: Wikipedia (12.4081799, 78.7227582)
 * - Tirumalai Jain complex: Wikipedia (12.556675, 79.205946)
 * - Mamandur caves: Grotto Centre survey record (12.75, 79.6667)
 * Destinations without a verified point are omitted — never guess.
 */
const verifiedCoordinates: Record<string, LatLng> = {
  'arunachaleswarar-temple': { lat: 12.2316, lng: 79.0672 },
  'sathanur-dam': { lat: 12.1334278, lng: 78.9468472 },
  parvathamalai: { lat: 12.4375211, lng: 78.9716564 },
  'jawadhu-hills': { lat: 12.4081799, lng: 78.7227582 },
  'thirumalai-jain-temple': { lat: 12.556675, lng: 79.205946 },
  'mamandur-cave-temples': { lat: 12.75, lng: 79.6667 },
};

export interface MappableDestination {
  slug: string;
  name: string;
  category: string;
  area: string;
  description: string;
  image: string;
  imageAlt: string;
  coordinates: LatLng | null;
}

export const mapDestinations: MappableDestination[] = destinations
  .filter((d) =>
    [
      'arunachaleswarar-temple',
      'arunachala-hill',
      'ramana-ashram',
      'jawadhu-hills',
      'beemanmadavu-falls',
      'sathanur-dam',
      'parvathamalai',
      'padavedu',
      'mamandur-cave-temples',
      'thirumalai-jain-temple',
    ].includes(d.slug)
  )
  .map((d) => ({
    slug: d.slug,
    name: d.name,
    category: d.category,
    area: d.area,
    description: d.description,
    image: d.image,
    imageAlt: d.imageAlt,
    coordinates: verifiedCoordinates[d.slug] ?? null,
  }));

/** District overview used for the default/reset map view. */
export const districtCenter: LatLng & { zoom: number } = { lat: 12.4, lng: 79.05, zoom: 10 };

export function googleMapsUrl(point: LatLng): string {
  return `https://www.google.com/maps/search/?api=1&query=${point.lat},${point.lng}`;
}
