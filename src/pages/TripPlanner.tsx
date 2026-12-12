import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarDays,
  ChevronRight,
  Copy,
  Check,
  RotateCcw,
  MapPin,
  Share2,
  Trash2,
  Layers,
  Compass,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import TripForm from '@/components/trip/TripForm';
import ItineraryTimeline from '@/components/trip/ItineraryTimeline';
import AddDestinationDialog from '@/components/trip/AddDestinationDialog';
import { destinationCategories } from '@/data/destinations';
import { googleMapsUrl, mapDestinations } from '@/data/mapLocations';
import {
  destinationBySlug,
  defaultTripConfig,
  deleteSavedTrip,
  generateItinerary,
  loadSavedTrips,
  buildShareText,
  saveTrip,
  tripInterests,
  travelStyles,
  type SavedTrip,
  type TripConfig,
} from '@/data/tripPlanner';
import { cn } from '@/lib/utils';

const heroImage =
  'https://images.pexels.com/photos/26524953/pexels-photo-26524953.jpeg?auto=compress&cs=tinysrgb&w=1600';

interface DayGroup {
  day: number;
  points: { slug: string; name: string; lat: number; lng: number; category: string }[];
}

export default function TripPlanner() {
  const [config, setConfig] = useState<TripConfig>(defaultTripConfig);
  const [stops, setStops] = useState<string[]>([]);
  const [variant, setVariant] = useState(0);
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);
  const [saveConfirmed, setSaveConfirmed] = useState(false);
  const [shareState, setShareState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    setSavedTrips(loadSavedTrips());
  }, []);

  const createTrip = () => {
    setGenerating(true);
    window.setTimeout(() => {
      setStops(generateItinerary(config, variant));
      setGenerated(true);
      setGenerating(false);
      window.scrollTo({ top: 560, behavior: 'smooth' });
    }, 700);
  };

  const regenerate = () => {
    const nextVariant = variant + 1;
    setVariant(nextVariant);
    setGenerating(true);
    window.setTimeout(() => {
      setStops(generateItinerary(config, nextVariant));
      setGenerating(false);
    }, 700);
  };

  const handleSave = () => {
    setSavedTrips(saveTrip(config, stops));
    setSaveConfirmed(true);
    window.setTimeout(() => setSaveConfirmed(false), 2500);
  };

  const handleShare = async () => {
    const text = buildShareText(config, stops);
    try {
      if (navigator.share) {
        await navigator.share({ title: 'My Tiruvannamalai trip plan', text });
        setShareState('idle');
        return;
      }
      await navigator.clipboard.writeText(text);
      setShareState('copied');
    } catch {
      setShareState('failed');
    }
    window.setTimeout(() => setShareState('idle'), 2500);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildShareText(config, stops));
      setShareState('copied');
    } catch {
      setShareState('failed');
    }
    window.setTimeout(() => setShareState('idle'), 2500);
  };

  const summary = {
    duration: `${config.days} ${config.days === 1 ? 'day' : 'days'}`,
    destinations: stops.length,
    interests: config.interestIds
      .map((id) => tripInterests.find((i) => i.id === id)?.label)
      .filter(Boolean)
      .join(', '),
    style: travelStyles.find((s) => s.id === config.styleId)?.label ?? '',
    start: config.startLocation,
  };

  const mapGroups: DayGroup[] = useMemo(() => {
    return Array.from({ length: config.days }, (_, day) => ({
      day: day + 1,
      points: stops
        .slice(day * 3, day * 3 + 3)
        .map((slug) => {
          const m = mapDestinations.find((d) => d.slug === slug);
          return m?.coordinates
            ? { slug: m.slug, name: m.name, ...m.coordinates, category: m.category }
            : null;
        })
        .filter((p): p is DayGroup['points'][number] => p !== null),
    }));
  }, [config.days, stops]);

  const pinnedCount = mapGroups.reduce((n, g) => n + g.points.length, 0);

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src={heroImage}
          alt="Sunset over the hills around Tiruvannamalai"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-14 pt-32 sm:pb-16 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              Trip Planner
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            Plan Your Tiruvannamalai Trip
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Create your own journey through temples, hills, nature and heritage.
          </p>
        </div>
      </section>

      <section className="bg-sand-50 py-10 sm:py-14">
        <div className="container-x">
          <Reveal>
            <TripForm config={config} onChange={setConfig} onCreate={createTrip} generating={generating} />
          </Reveal>

          {/* Itinerary */}
          <AnimatePresence>
            {generated && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="mt-12"
              >
                {/* Summary */}
                <div className="rounded-4xl bg-forest-900 p-6 text-white shadow-card sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-3xl font-medium">Your trip at a glance</h2>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={regenerate}
                        disabled={generating}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/20 transition-colors hover:bg-white/20 disabled:opacity-50"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Regenerate
                      </button>
                      <button
                        type="button"
                        onClick={handleSave}
                        className="inline-flex items-center gap-1.5 rounded-full bg-emerald2-500 px-4 py-2 text-sm font-semibold text-forest-950 transition-colors hover:bg-emerald2-400"
                      >
                        {saveConfirmed ? <Check className="h-3.5 w-3.5" /> : null}
                        {saveConfirmed ? 'Saved' : 'Save trip'}
                      </button>
                      <button
                        type="button"
                        onClick={handleShare}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/20 transition-colors hover:bg-white/20"
                      >
                        {shareState === 'copied' ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Share2 className="h-3.5 w-3.5" />
                        )}
                        {shareState === 'copied' ? 'Copied to clipboard' : 'Share'}
                      </button>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { icon: CalendarDays, label: 'Duration', value: summary.duration },
                      { icon: Layers, label: 'Destinations', value: String(summary.destinations) },
                      { icon: Compass, label: 'Interests', value: summary.interests || 'Open to anything' },
                      { icon: MapPin, label: 'Starting from', value: summary.start },
                    ].map((item) => (
                      <div key={item.label} className="rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
                        <item.icon className="h-5 w-5 text-emerald2-300" />
                        <p className="mt-2 text-xs uppercase tracking-widest text-white/50">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-medium leading-snug text-white">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-white/60">
                    {summary.style && `Travel style: ${summary.style}. `}
                    Sequence suggestions are illustrative — timings and travel durations between
                    stops are not yet verified, so plan generously.
                  </p>
                </div>

                {/* Timeline */}
                <div className="mt-8 grid gap-8 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <div className={cn('rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-8', generating && 'opacity-50 transition-opacity')}>
                      <ItineraryTimeline days={config.days} stops={stops} onChange={setStops} />
                      <AddDestinationDialog
                        stops={stops}
                        onAdd={(slug) => setStops([...stops, slug])}
                      />
                    </div>
                  </div>

                  {/* Map preview */}
                  <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-8 lg:col-span-1">
                    <h3 className="font-display text-2xl font-semibold text-forest-950">
                      Map preview
                    </h3>
                    {pinnedCount > 0 ? (
                      <div className="mt-4 space-y-5">
                        {mapGroups.map(
                          (group) =>
                            group.points.length > 0 && (
                              <div key={group.day}>
                                <p className="text-xs font-semibold uppercase tracking-widest text-forest-600">
                                  Day {group.day}
                                </p>
                                <ul className="mt-2 space-y-2">
                                  {group.points.map((p) => (
                                    <li
                                      key={p.slug}
                                      className="flex items-center justify-between gap-2 rounded-2xl bg-sand-50 px-3 py-2.5 ring-1 ring-forest-100"
                                    >
                                      <Link
                                        to={`/destinations/${p.slug}`}
                                        className="min-w-0 flex-1 truncate text-sm font-medium text-forest-900 hover:text-forest-600"
                                      >
                                        {p.name}
                                      </Link>
                                      <a
                                        href={googleMapsUrl(p)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Open ${p.name} in Google Maps`}
                                        className="shrink-0 text-xs font-semibold text-emerald2-700 underline"
                                      >
                                        Map
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )
                        )}
                        <p className="text-xs leading-relaxed text-forest-800/60">
                          {stops.length - pinnedCount} of your{' '}
                          {stops.length} stops don't have verified map points yet — only confirmed
                          locations are listed here. Distances and routes are not shown because
                          exact travel routes are not verified.
                        </p>
                      </div>
                    ) : (
                      <p className="mt-4 rounded-2xl bg-sand-50 px-4 py-5 text-sm leading-relaxed text-forest-800/60 ring-1 ring-forest-100">
                        None of your current stops have verified map coordinates yet, so there is
                        nothing to pin. Their detail pages are always one tap away in the timeline.
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Saved trips */}
          {savedTrips.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-3xl font-medium text-forest-950">Saved trips</h2>
              <p className="mt-2 text-sm text-forest-800/60">
                Stored on this device only — nothing leaves your browser.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {savedTrips.map((trip) => (
                  <div
                    key={trip.id}
                    className="flex flex-col rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest-100"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-lg font-semibold text-forest-950">
                          {trip.config.days} {trip.config.days === 1 ? 'day' : 'days'} from{' '}
                          {trip.config.startLocation}
                        </p>
                        <p className="mt-0.5 text-xs text-forest-800/60">
                          {trip.stops.length} destinations ·{' '}
                          {new Date(trip.savedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSavedTrips(deleteSavedTrip(trip.id))}
                        aria-label="Delete saved trip"
                        className="rounded-full bg-rose-50 p-2 text-rose-500 ring-1 ring-rose-100 transition-colors hover:bg-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <ul className="mt-3 space-y-1 text-sm text-forest-800/80">
                      {trip.stops.slice(0, 4).map((slug) => (
                        <li key={slug} className="truncate">
                          · {destinationBySlug.get(slug)?.name ?? slug}
                        </li>
                      ))}
                      {trip.stops.length > 4 && (
                        <li className="text-xs text-forest-800/50">
                          + {trip.stops.length - 4} more
                        </li>
                      )}
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        setConfig(trip.config);
                        setStops(trip.stops);
                        setGenerated(true);
                        window.scrollTo({ top: 560, behavior: 'smooth' });
                      }}
                      className="btn-secondary mt-4 self-start"
                    >
                      Load this trip
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Copy fallback */}
          {generated && (
            <div className="mt-10 flex flex-col items-start gap-3 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest-100 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-forest-800/70">
                Want a plain-text version of your plan to paste anywhere?
              </p>
              <div className="flex items-center gap-2">
                <button type="button" onClick={handleCopy} className="btn-secondary">
                  {shareState === 'copied' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {shareState === 'copied' ? 'Copied' : 'Copy itinerary'}
                </button>
                {shareState === 'failed' && (
                  <span className="text-xs text-rose-600">Copying isn't available here.</span>
                )}
              </div>
            </div>
          )}

          <Reveal>
            <SectionHeading
              align="center"
              label="Explore more"
              title="Every stop has its own story"
              description="Open any destination in your itinerary for photos, history, visitor tips and nearby places."
            />
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {destinationCategories.map((c) => (
                <Link
                  key={c}
                  to={`/destinations`}
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-forest-800 ring-1 ring-forest-100 transition-colors hover:bg-forest-50"
                >
                  {c}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
