import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CalendarRange,
  Compass,
  ListChecks,
  Map,
  Plus,
  Printer,
  Share2,
  Trash2,
  Users,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import TripForm from '@/components/trip/TripForm';
import AddDestinationDialog from '@/components/trip/AddDestinationDialog';
import ItineraryTimeline from '@/components/trip/ItineraryTimeline';
import { destinations } from '@/data/destinations';
import {
  buildShareText,
  deleteTrip,
  generateItinerary,
  loadSavedTrips,
  saveTrip,
  type SavedTrip,
  type TripConfig,
} from '@/data/tripPlanner';

const today = new Date().toISOString().slice(0, 10);

const defaultConfig: TripConfig = {
  startDate: today,
  days: 2,
  travellers: 2,
  interests: ['temples'],
};

export default function TripPlanner() {
  const navigate = useNavigate();
  const [config, setConfig] = useState<TripConfig>(defaultConfig);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);
  const [savedNote, setSavedNote] = useState(false);

  useEffect(() => {
    setSavedTrips(loadSavedTrips());
  }, []);

  const selected = useMemo(
    () =>
      selectedSlugs
        .map((slug) => destinations.find((d) => d.slug === slug))
        .filter((d): d is NonNullable<typeof d> => Boolean(d)),
    [selectedSlugs]
  );

  const itinerary = useMemo(() => generateItinerary(selected, config), [selected, config]);

  const move = (dayIndex: number, destIndex: number, direction: -1 | 1) => {
    const flat: string[] = [];
    for (const day of itinerary) flat.push(...day.destinations.map((d) => d.slug));
    const pos = itinerary
      .slice(0, dayIndex)
      .reduce((acc, d) => acc + d.destinations.length, 0) + destIndex;
    const swap = pos + direction;
    if (swap < 0 || swap >= flat.length) return;
    [flat[pos], flat[swap]] = [flat[swap], flat[pos]];
    setSelectedSlugs(flat);
  };

  const removeAt = (dayIndex: number, destIndex: number) => {
    const pos = itinerary
      .slice(0, dayIndex)
      .reduce((acc, d) => acc + d.destinations.length, 0) + destIndex;
    setSelectedSlugs((prev) => prev.filter((_, i) => i !== pos));
  };

  const share = async () => {
    const text = buildShareText(config, itinerary, (slug) =>
      destinations.find((d) => d.slug === slug)
    );
    if (navigator.share) {
      try {
        await navigator.share({ title: 'My Tiruvannamalai trip', text });
        return;
      } catch {
        /* dismissed */
      }
    }
    await navigator.clipboard.writeText(text);
    setSavedNote(true);
    setTimeout(() => setSavedNote(false), 2500);
  };

  const print = () => window.print();

  const onSave = () => {
    const trip: SavedTrip = {
      id: `${Date.now()}`,
      name: `Trip — ${config.days} day(s) · ${selected.length} places`,
      savedAt: new Date().toISOString(),
      config,
      destinationSlugs: selectedSlugs,
      itinerary: itinerary.map((d) => ({
        day: d.day,
        destinationSlugs: d.destinations.map((x) => x.slug),
      })),
    };
    setSavedTrips(saveTrip(trip));
    setSavedNote(true);
    setTimeout(() => setSavedNote(false), 2500);
  };

  if (!selected.length) {
    return (
      <article className="bg-sand-50">
        {/* Hero */}
        <section className="relative overflow-hidden bg-forest-950">
          <img
            src="https://images.pexels.com/photos/1076081/pexels-photo-1076081.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Forest trail in Tiruvannamalai district"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="container-x relative pb-14 pt-32 sm:pb-16 sm:pt-40">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
              <Link to="/" className="text-white/70 transition-colors hover:text-white">
                Home
              </Link>
              <ArrowRight className="h-4 w-4 text-white/50" />
              <span aria-current="page" className="font-medium text-emerald2-200">
                Plan Your Trip
              </span>
            </nav>
            <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
              Plan Your Trip
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
              Build a day-wise itinerary across the district — pick your dates, interests and the
              places you want to see.
            </p>
          </div>
        </section>

        {/* Step 1: trip details */}
        <section className="py-14 sm:py-18">
          <div className="container-x max-w-3xl">
            <Reveal>
              <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-10">
                <SectionHeading
                  label="Step 1"
                  title="Tell us about your trip"
                  description="Choose a start date, how long you are staying and who is travelling."
                />
                <div className="mt-8">
                  <TripForm config={config} onChange={setConfig} />
                </div>
              </div>
            </Reveal>

            {/* Step 2: pick destinations */}
            <Reveal delay={0.1}>
              <div className="mt-8 rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-10">
                <SectionHeading
                  label="Step 2"
                  title="Pick your destinations"
                  description="Add the places you want to visit — you can reorder or remove them later."
                />
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => setDialogOpen(true)} className="btn-primary">
                    <Plus className="h-4 w-4" />
                    Add destinations
                  </button>
                  <span className="text-sm text-forest-800/60">
                    {selected.length} selected so far
                  </span>
                </div>
              </div>
            </Reveal>

            {savedTrips.length > 0 && (
              <Reveal delay={0.15}>
                <div className="mt-8 rounded-4xl bg-forest-950 p-6 shadow-card sm:p-10">
                  <h2 className="font-display text-2xl font-semibold text-white">Saved trips</h2>
                  <ul className="mt-4 space-y-2">
                    {savedTrips.map((trip) => (
                      <li
                        key={trip.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setConfig(trip.config);
                            setSelectedSlugs(trip.destinationSlugs);
                          }}
                          className="min-w-0 flex-1 text-left text-sm font-medium text-white/90 transition-colors hover:text-emerald2-300"
                        >
                          {trip.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSavedTrips(deleteTrip(trip.id))}
                          aria-label={`Delete ${trip.name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {dialogOpen && (
          <AddDestinationDialog
            selectedSlugs={selectedSlugs}
            onAdd={(slug) => setSelectedSlugs((prev) => [...prev, slug])}
            onClose={() => setDialogOpen(false)}
          />
        )}
      </article>
    );
  }

  return (
    <article className="bg-sand-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src="https://images.pexels.com/photos/1076081/pexels-photo-1076081.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Forest trail in Tiruvannamalai district"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-12 pt-32 sm:pb-14 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ArrowRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              Plan Your Trip
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl">Your itinerary</h1>
          <div className="mt-5 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20">
              <CalendarRange className="h-4 w-4" />
              {config.days} day{config.days === 1 ? '' : 's'} · {config.travellers} traveller
              {config.travellers === 1 ? '' : 's'}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20">
              <Map className="h-4 w-4" />
              {selected.length} destination{selected.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-forest-100">
                <Users className="h-5 w-5 text-forest-600" />
                <p className="mt-3 font-display text-2xl font-semibold text-forest-950">
                  {config.travellers}
                </p>
                <p className="text-sm text-forest-800/60">traveller{config.travellers === 1 ? '' : 's'}</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-forest-100">
                <CalendarRange className="h-5 w-5 text-forest-600" />
                <p className="mt-3 font-display text-2xl font-semibold text-forest-950">
                  {config.days}
                </p>
                <p className="text-sm text-forest-800/60">day{config.days === 1 ? '' : 's'}</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-forest-100">
                <Compass className="h-5 w-5 text-forest-600" />
                <p className="mt-3 font-display text-2xl font-semibold text-forest-950">
                  {selected.length}
                </p>
                <p className="text-sm text-forest-800/60">destinations</p>
              </div>
            </div>
          </Reveal>

          {/* Itinerary */}
          <div className="mt-10">
            <SectionHeading
              label="Step 3"
              title="Your day-wise itinerary"
              description="Reorder stops with the arrows, remove places, or open any destination in Google Maps."
            />
          </div>
          <div className="mt-8">
            <ItineraryTimeline days={itinerary} onMove={move} onRemove={removeAt} />
          </div>

          {/* Actions */}
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setDialogOpen(true)} className="btn-primary">
                <Plus className="h-4 w-4" />
                Add another place
              </button>
              <button type="button" onClick={onSave} className="btn-secondary">
                <ListChecks className="h-4 w-4" />
                Save trip
              </button>
              <button type="button" onClick={share} className="btn-secondary">
                <Share2 className="h-4 w-4" />
                Share
              </button>
              <button type="button" onClick={print} className="btn-secondary">
                <Printer className="h-4 w-4" />
                Print / PDF
              </button>
              <Link to="/destinations" className="btn-ghost">
                <ArrowLeft className="h-4 w-4" />
                Browse destinations
              </Link>
            </div>
            {savedNote && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="mt-4 text-sm font-medium text-forest-700"
              >
                Saved — find it in your saved trips list.
              </motion.p>
            )}
          </Reveal>

          {savedTrips.length > 0 && (
            <Reveal delay={0.15}>
              <div className="mt-10 rounded-4xl bg-forest-950 p-6 shadow-card sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-white">Saved trips</h2>
                <ul className="mt-4 space-y-2">
                  {savedTrips.map((trip) => (
                    <li
                      key={trip.id}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setConfig(trip.config);
                          setSelectedSlugs(trip.destinationSlugs);
                        }}
                        className="min-w-0 flex-1 text-left text-sm font-medium text-white/90 transition-colors hover:text-emerald2-300"
                      >
                        {trip.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSavedTrips(deleteTrip(trip.id))}
                        aria-label={`Delete ${trip.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          <Reveal delay={0.2}>
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => navigate('/trip-planner')}
                className="text-sm font-semibold text-forest-700 transition-colors hover:text-emerald2-600"
              >
                Start a new trip
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {dialogOpen && (
        <AddDestinationDialog
          selectedSlugs={selectedSlugs}
          onAdd={(slug) => setSelectedSlugs((prev) => [...prev, slug])}
          onClose={() => setDialogOpen(false)}
        />
      )}
    </article>
  );
}
