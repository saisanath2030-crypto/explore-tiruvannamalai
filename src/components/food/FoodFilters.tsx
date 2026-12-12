import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, X } from 'lucide-react';
import type { Restaurant } from '@/data/restaurants';
import { foodAreas, foodCategories } from '@/data/restaurants';
import RestaurantCard from '@/components/food/RestaurantCard';
import { cn } from '@/lib/utils';

type SortOrder = 'featured' | 'name-asc' | 'name-desc';

interface Props {
  all: Restaurant[];
  favourites: Set<string>;
  onToggleFavourite: (id: string) => void;
}

export default function FoodFilters({ all, favourites, onToggleFavourite }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All categories');
  const [area, setArea] = useState<string>('All areas');
  const [sort, setSort] = useState<SortOrder>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = all.filter((r) => {
      const matchesName = r.name.toLowerCase().includes(q);
      const matchesFoodType =
        q === '' ||
        r.foodTypes.some((t) => t.toLowerCase().includes(q)) ||
        r.category.toLowerCase().includes(q) ||
        r.popularDishes.some((d) => d.name.toLowerCase().includes(q));
      const matchesCategory = category === 'All categories' || r.category === category;
      const matchesArea = area === 'All areas' || r.area === area;
      return (matchesName || matchesFoodType) && matchesCategory && matchesArea;
    });
    if (sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'name-desc') list.sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [all, query, category, area, sort]);

  const hasFilters = query.trim() !== '' || category !== 'All categories' || area !== 'All areas';

  const clearAll = () => {
    setQuery('');
    setCategory('All categories');
    setArea('All areas');
    setSort('featured');
  };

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
            placeholder="Search restaurants, dishes or food types…"
            aria-label="Search restaurants and food types"
            className="w-full rounded-full border-0 bg-white py-3 pl-11 pr-4 text-sm text-forest-950 shadow-soft ring-1 ring-forest-100 placeholder:text-forest-800/40 focus:outline-none focus:ring-2 focus:ring-forest-500"
          />
        </div>
        <div className="flex items-center gap-3 lg:ml-auto">
          <label htmlFor="food-sort" className="text-sm font-medium text-forest-800">
            Sort
          </label>
          <select
            id="food-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOrder)}
            className="rounded-2xl border-0 bg-white py-2.5 pl-4 pr-8 text-sm font-medium text-forest-900 shadow-soft ring-1 ring-forest-100 focus:outline-none focus:ring-2 focus:ring-forest-500"
          >
            <option value="featured">Featured</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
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
        className={cn('mt-4 grid gap-3 sm:grid-cols-2', filtersOpen ? 'grid' : 'hidden lg:grid')}
      >
        <select
          aria-label="Filter by food category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={selectClass}
        >
          <option value="All categories">All categories</option>
          {foodCategories.map((c) => (
            <option key={c} value={c}>
              {c}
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
          {foodAreas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      {/* Count + clear */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-sm text-forest-800/60" role="status">
          Showing {filtered.length} of {all.length} sample listings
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
          {filtered.map((r, i) => (
            <RestaurantCard
              key={r.id}
              restaurant={r}
              index={i}
              isFavourite={favourites.has(r.id)}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </AnimatePresence>
      </div>
      {filtered.length === 0 && (
        <div className="mt-6 rounded-3xl bg-white px-6 py-12 text-center shadow-soft ring-1 ring-forest-100">
          <p className="font-display text-xl font-semibold text-forest-950">
            Nothing matches your search
          </p>
          <p className="mt-2 text-sm text-forest-800/60">
            Try a different dish, category or area — or clear all filters.
          </p>
          <button type="button" onClick={clearAll} className="btn-primary mt-5">
            Clear all filters
          </button>
        </div>
      )}
    </>
  );
}
