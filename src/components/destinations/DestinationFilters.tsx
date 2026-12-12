import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search, X } from 'lucide-react';
import { useState } from 'react';
import {
  destinationAreas,
  destinationCategories,
  type DestinationArea,
  type DestinationCategory,
} from '@/data/destinations';
import { cn } from '@/lib/utils';

interface DestinationFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  category: DestinationCategory;
  onCategoryChange: (value: DestinationCategory) => void;
  area: DestinationArea;
  onAreaChange: (value: DestinationArea) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
}

const dropdownClass =
  'absolute right-0 top-full z-30 mt-2 w-56 overflow-hidden rounded-2xl bg-white py-1.5 shadow-lifted ring-1 ring-forest-100';

export default function DestinationFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  area,
  onAreaChange,
  onClearAll,
  hasActiveFilters,
}: DestinationFiltersProps) {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [areaOpen, setAreaOpen] = useState(false);

  const toggleCategory = () => {
    setCategoryOpen((v) => !v);
    setAreaOpen(false);
  };
  const toggleArea = () => {
    setAreaOpen((v) => !v);
    setCategoryOpen(false);
  };

  const pickCategory = (value: DestinationCategory) => {
    onCategoryChange(value);
    setCategoryOpen(false);
  };
  const pickArea = (value: DestinationArea) => {
    onAreaChange(value);
    setAreaOpen(false);
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full max-w-md">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by destination name…"
          aria-label="Search destinations by name"
          className="w-full rounded-full border-0 bg-white py-3 pl-11 pr-4 text-sm text-forest-950 shadow-soft ring-1 ring-forest-100 placeholder:text-forest-800/40 focus:outline-none focus:ring-2 focus:ring-forest-500"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <button
            type="button"
            onClick={toggleCategory}
            aria-haspopup="listbox"
            aria-expanded={categoryOpen}
            className={cn(
              'flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium shadow-soft ring-1 transition-colors hover:bg-forest-50',
              category !== 'All'
                ? 'text-forest-900 ring-forest-400'
                : 'text-forest-800/70 ring-forest-100'
            )}
          >
            {category}
            <ChevronDown
              className={cn('h-3.5 w-3.5 transition-transform duration-200', categoryOpen && 'rotate-180')}
            />
          </button>
          <AnimatePresence>
            {categoryOpen && (
              <motion.ul
                role="listbox"
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className={dropdownClass}
              >
                {(['All', ...destinationCategories] as DestinationCategory[]).map((c) => (
                  <li key={c} role="option" aria-selected={c === category}>
                    <button
                      type="button"
                      onClick={() => pickCategory(c)}
                      className={cn(
                        'flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-forest-50',
                        c === category
                          ? 'font-semibold text-forest-800'
                          : 'font-normal text-forest-800/70'
                      )}
                    >
                      {c}
                      {c === category && <span className="h-2 w-2 rounded-full bg-emerald2-500" />}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={toggleArea}
            aria-haspopup="listbox"
            aria-expanded={areaOpen}
            className={cn(
              'flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium shadow-soft ring-1 transition-colors hover:bg-forest-50',
              area !== 'All areas'
                ? 'text-forest-900 ring-forest-400'
                : 'text-forest-800/70 ring-forest-100'
            )}
          >
            {area}
            <ChevronDown
              className={cn('h-3.5 w-3.5 transition-transform duration-200', areaOpen && 'rotate-180')}
            />
          </button>
          <AnimatePresence>
            {areaOpen && (
              <motion.ul
                role="listbox"
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className={dropdownClass}
              >
                {(['All areas', ...destinationAreas] as DestinationArea[]).map((a) => (
                  <li key={a} role="option" aria-selected={a === area}>
                    <button
                      type="button"
                      onClick={() => pickArea(a)}
                      className={cn(
                        'flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-forest-50',
                        a === area
                          ? 'font-semibold text-forest-800'
                          : 'font-normal text-forest-800/70'
                      )}
                    >
                      {a}
                      {a === area && <span className="h-2 w-2 rounded-full bg-emerald2-500" />}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {hasActiveFilters && (
            <motion.button
              type="button"
              onClick={onClearAll}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-100"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
