import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, X } from 'lucide-react';
import type { Property } from '@/data/accommodations';
import { accommodationAreas, accommodationTypes, formatPrice } from '@/data/accommodations';
import PropertyCard from '@/components/stays/PropertyCard';
import { cn } from '@/lib/utils';

export type PriceBand = 'All prices' | 'Under ₹1,500' | '₹1,500 – ₹4,000' | 'Above ₹4,000';

const priceBands: PriceBand[] = [
  'All prices',
  'Under ₹1,500',
  '₹1,500 – ₹4,000',
  'Above ₹4,000',
];

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

interface Props {
  all: Property[];
  favourites: Set<string>;
  onToggleFavourite: (id: string) => void;
}

function matchesBand(price: number, band: PriceBand): boolean {
  switch (band) {
    case 'Under ₹1,500':
      return price < 1500;
    case '₹1,500 – ₹4,000':
      return price >= 1500 && price <= 4000;
    case 'Above ₹4,000':
      return price > 4000;
    default:
      return true;
  }
}

export default function StayFilters({ all, favourites, onToggleFavourite }: Props) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<string>('All types');
  const [area, setArea] = useState<string>('All areas');
  const [band, setBand] = useState<PriceBand>('All prices');
  const [sort, setSort] = useState<SortOrder>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = all.filter((p) => {
      const matchesQuery = q === '' || p.name.toLowerCase().includes(q);
      const matchesType = type === 'All types' || p.type === type;
      const matchesArea = area === 'All areas' || p.area === area;
      return matchesQuery && matchesType && matchesArea && matchesBand(p.pricePerNight, band);
    });
    if (sort === 'price-asc') list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sort === 'price-desc') list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    return list;
  }, [all, query, type, area, band, sort]);

  const hasFilters =
    query.trim() !== '' || type !== 'All types' || area !== 'All areas' || band !== 'All prices';

  const clearAll = () => {
    setQuery('');
    setType('All types');
    setArea('All areas');
    setBand('All prices');
    setSort('featured');
  };

  const cheapest = filtered.length
    ? formatPrice(Math.min(...filtered.map((p) => p.pricePerNight)))
    : null;

  const selectClass =
    'w-full rounded-2xl border-0 bg-sand-50 px-4 py-3 text-sm font-medium text-forest-900 ring-1 ring-forest-100 focus:outline-none focus:ring-2 focus:ring-forest-500';

  return (
    <>
      {/* Search row */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by property name…"
            aria-label="Search properties by name"
            className="w-full rounded-full border-0 bg-white py-3 pl-11 pr-4 text-sm text-forest-950 shadow-soft ring-1 ring-forest-100 placeholder:text-forest-800/40 focus:outline-none focus:ring-2 focus:ring-forest-500"
          />
        </div>
        <div className="flex items-center gap-3 lg:ml-auto">
          <label htmlFor="stay-sort" className="text-sm font-medium text-forest-800">
            Sort
          </label>
          <select
            id="stay-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOrder)}
            className="rounded-2xl border-0 bg-white py-2.5 pl-4 pr-8 text-sm font-medium text-forest-900 shadow-soft ring-1 ring-forest-100 focus:outline-none focus:ring-2 focus:ring-forest-500"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-forest-800 shadow-soft ring-1 ring-forest-100 lg:hidden"
          >
            Filters
            <ChevronDown
              className={cn('h-4 w-4 transition-transform', filtersOpen && 'rotate-180')}
            />
          </button>
        </div>
      </div>

      {/* Filter dropdowns */}
      <div
        className={cn(
          'mt-4 grid gap-3 sm:grid-cols-3',
          filtersOpen ? 'grid' : 'hidden lg:grid'
        )}
      >
        <select
          aria-label="Filter by accommodation type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className={selectClass}
        >
          <option value="All types">All types</option>
          {accommodationTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className={selectClass}
        >
          <option value="All areas">All areas</option>
          {accommodationAreas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by price range"
          value={band}
          onChange={(e) => setBand(e.target.value as PriceBand)}
          className={selectClass}
        >
          {priceBands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Count + clear */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-sm text-forest-800/60" role="status">
          Showing {filtered.length} of {all.length} sample listings
          {cheapest && filtered.length > 0 && <> · from {cheapest} / night</>}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-100"
          >
            <X className="h-3.5 w-3.5" />
            Clear all filters
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <PropertyCard
              key={p.id}
              property={p}
              index={i}
              isFavourite={favourites.has(p.id)}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </AnimatePresence>
      </div>
      {filtered.length === 0 && (
        <div className="mt-6 rounded-3xl bg-white px-6 py-12 text-center shadow-soft ring-1 ring-forest-100">
          <p className="font-display text-xl font-semibold text-forest-950">
            No stays match your filters
          </p>
          <p className="mt-2 text-sm text-forest-800/60">
            Try a different name, area, or price range — or clear all filters.
          </p>
          <button type="button" onClick={clearAll} className="btn-primary mt-5">
            Clear all filters
          </button>
        </div>
      )}
    </>
  );
}
