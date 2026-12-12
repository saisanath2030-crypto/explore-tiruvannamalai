import { useEffect, useMemo, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import { Crosshair } from 'lucide-react';
import { markerIcon } from './categoryStyles';
import { districtCenter, googleMapsUrl, mapDestinations } from '@/data/mapLocations';
import 'leaflet/dist/leaflet.css';

function Flyer({ target }: { target: { lat: number; lng: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 12), { duration: 0.8 });
  }, [target, map]);
  return null;
}

function ResetController() {
  const map = useMap();
  useEffect(() => {
    const control = document.getElementById('map-reset-btn');
    control?.addEventListener('click', () => {
      map.flyTo([districtCenter.lat, districtCenter.lng], districtCenter.zoom, { duration: 0.8 });
    });
  }, [map]);
  return null;
}

function ZoomTracker({ onZoom }: { onZoom: (z: number) => void }) {
  const map = useMapEvents({
    zoomend: () => onZoom(map.getZoom()),
  });
  return null;
}

export default function DistrictMap({
  filter,
  onSelect,
  selectedSlug,
}: {
  filter: { query: string; category: string };
  onSelect: (slug: string) => void;
  selectedSlug: string | null;
}) {
  const [, setTick] = useState(0);
  const filtered = useMemo(
    () =>
      mapDestinations.filter((d) => {
        const q = filter.query.trim().toLowerCase();
        const matchesQuery = q === '' || d.name.toLowerCase().includes(q);
        const matchesCategory = filter.category === 'All' || d.category === filter.category;
        return matchesQuery && matchesCategory;
      }),
    [filter]
  );

  const marked = filtered.filter((d) => d.coordinates !== null);

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[districtCenter.lat, districtCenter.lng]}
        zoom={districtCenter.zoom}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {marked.map((d) => (
          <Marker
            key={d.slug}
            position={[d.coordinates!.lat, d.coordinates!.lng]}
            icon={markerIcon(d.category)}
            eventHandlers={{ click: () => onSelect(d.slug) }}
          >
            <Popup>
              <div className="w-56">
                <p className="font-semibold text-forest-900">{d.name}</p>
                <p className="mt-1 text-xs text-gray-600">{d.category} · {d.area}</p>
                <a
                  href={googleMapsUrl(d.coordinates!)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-semibold text-emerald-700 underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
        <Flyer target={selectedSlug ? (marked.find((d) => d.slug === selectedSlug)?.coordinates ?? null) : null} />
        <ResetController />
        <ZoomTracker onZoom={() => setTick((t) => t + 1)} />
      </MapContainer>

      <button
        type="button"
        id="map-reset-btn"
        className="absolute right-3 top-3 z-[500] flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-forest-800 shadow-lifted ring-1 ring-forest-100 transition-colors hover:bg-forest-50"
      >
        <Crosshair className="h-4 w-4" />
        Reset view
      </button>

      {marked.length === 0 && (
        <div className="pointer-events-none absolute inset-x-0 top-3 z-[500] mx-auto w-fit rounded-full bg-white/95 px-4 py-2 text-xs font-medium text-forest-800 shadow-lifted">
          No mapped destinations match this filter.
        </div>
      )}
    </div>
  );
}
