import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronRight, MapPin, Search, X } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import DistrictMap from '@/components/map/DistrictMap';
import { CATEGORY_STYLES } from '@/components/map/categoryStyles';
import { mapDestinations } from '@/data/mapLocations';
import { destinationCategories } from '@/data/destinations';
import { cn } from '@/lib/utils';

const heroImage =
  'https://images.pexels.com/photos/26524727/pexels-photo-26524727.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function ExploreMap() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [listOpen, setListOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mapDestinations.filter((d) => {
      const matchesQuery = q === '' || d.name.toLowerCase().includes(q);
      const matchesCategory = category === 'All' || d.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  const selected = filtered.find((d) => d.slug === selectedSlug) ?? null;
  const hasFilters = query.trim() !== '' || category !== 'All';

  const pickCategory = (value: string) => {
    setCategory(value);
    setSelectedSlug(null);
  };

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src={heroImage}
          alt="Aerial view of Tiruvannamalai surrounded by greenery"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-14 pt-32 sm:pb-16 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              Explore Map
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            Explore the District Map
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Discover destinations and places across Tiruvannamalai district.
          </p>
        </div>
      </section>

      {/* Map + sidebar */}
      <section className="bg-sand-50 py-10 sm:py-14">
        <div className="container-x">
          {/* Controls */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations…"
                aria-label="Search destinations on the map"
                className="w-full rounded-full border-0 bg-white py-3 pl-11 pr-4 text-sm text-forest-950 shadow-soft ring-1 ring-forest-100 placeholder:text-forest-800/40 focus:outline-none focus:ring-2 focus:ring-forest-500"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['All', ...destinationCategories] as string[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => pickCategory(c)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
                    category === c
                      ? 'bg-forest-600 text-white shadow-soft'
                      : 'bg-white text-forest-800/70 ring-1 ring-forest-100 hover:bg-forest-50 hover:text-forest-900'
                  )}
                >
                  {c}
                </button>
              ))}
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                    setSelectedSlug(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-100"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear filters
                </button>
              )}
            </div>
          </div>

          <p className="mt-5 text-sm text-forest-800/60" role="status">
            Showing {filtered.length} of {mapDestinations.length} destinations
            {selected && ' · selected on map below'}
          </p>

          {/* Selected destination card */}
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mt-6 flex flex-col gap-5 rounded-3xl bg-white p-5 shadow-card ring-1 ring-forest-100 sm:flex-row sm:items-center sm:p-6"
              >
                <img
                  src={selected.image}
                  alt={selected.imageAlt}
                  className="h-40 w-full rounded-2xl object-cover sm:h-24 sm:w-36"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl font-semibold text-forest-950">
                    {selected.name}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-forest-600">
                    <MapPin className="h-3.5 w-3.5 text-emerald2-600" />
                    {selected.category} · {selected.area}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-forest-800/70">
                    {selected.description}
                  </p>
                </div>
                <Link
                  to={`/destinations/${selected.slug}`}
                  className="btn-primary shrink-0 self-start sm:self-center"
                >
                  View Details
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Map + list layout */}
          <Reveal delay={0.1}>
            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              <div className="relative h-[26rem] overflow-hidden rounded-4xl shadow-card ring-1 ring-forest-100 sm:h-[30rem] lg:col-span-2 lg:h-[34rem]">
                <DistrictMap
                  filter={{ query, category }}
                  onSelect={setSelectedSlug}
                  selectedSlug={selectedSlug}
                />
              </div>

              {/* Sidebar list (desktop) / collapsible (mobile) */}
              <div>
                <button
                  type="button"
                  onClick={() => setListOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-2xl bg-white px-5 py-4 text-left shadow-soft ring-1 ring-forest-100 lg:hidden"
                >
                  <span className="text-sm font-semibold text-forest-900">
                    Destination list ({filtered.length})
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-forest-700 transition-transform duration-200',
                      listOpen && 'rotate-180'
                    )}
                  />
                </button>

                <div
                  className={cn(
                    'mt-3 max-h-80 space-y-2.5 overflow-y-auto rounded-3xl bg-white p-4 shadow-soft ring-1 ring-forest-100 lg:mt-0 lg:max-h-[34rem] lg:block',
                    listOpen ? 'block' : 'hidden lg:block'
                  )}
                >
                  {filtered.map((d) => (
                    <button
                      key={d.slug}
                      type="button"
                      onClick={() => setSelectedSlug(d.slug)}
                      className={cn(
                        'group flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors',
                        selectedSlug === d.slug
                          ? 'bg-forest-100 ring-1 ring-forest-300'
                          : 'hover:bg-forest-50'
                      )}
                    >
                      <img
                        src={d.image}
                        alt={d.imageAlt}
                        loading="lazy"
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-forest-950">
                          {d.name}
                        </span>
                        <span className="mt-0.5 flex items-center gap-1 text-xs text-forest-600">
                          <span
                            className={cn(
                              'h-2 w-2 shrink-0 rounded-full',
                              (CATEGORY_STYLES[d.category] ?? CATEGORY_STYLES['Temples']).bg
                            )}
                          />
                          {d.category} · {d.area}
                        </span>
                        {!d.coordinates && (
                          <span className="mt-0.5 block text-[0.7rem] italic text-forest-800/50">
                            Map point not available yet
                          </span>
                        )}
                      </span>
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <p className="px-3 py-6 text-center text-sm text-forest-800/60">
                      No destinations match your filters.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <SectionHeading
            align="center"
            label="Note"
            title="Only verified points are pinned"
            description="Destinations appear in the list even before their exact map coordinates are confirmed — nothing is pinned on a guess. New markers are added as locations are verified."
          />
        </div>
      </section>
    </>
  );
}
