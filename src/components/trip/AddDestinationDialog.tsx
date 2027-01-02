import { useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { destinations } from '@/data/destinations';

interface AddDestinationDialogProps {
  selectedSlugs: string[];
  onAdd: (slug: string) => void;
  onClose: () => void;
}

export default function AddDestinationDialog({
  selectedSlugs,
  onAdd,
  onClose,
}: AddDestinationDialogProps) {
  const [query, setQuery] = useState('');
  const selected = new Set(selectedSlugs);

  const results = destinations.filter(
    (d) =>
      !selected.has(d.slug) &&
      (d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.area.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-forest-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-lg overflow-hidden rounded-t-4xl bg-white shadow-lifted sm:rounded-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-forest-100 p-5">
          <h3 className="font-display text-xl font-semibold text-forest-950">Add a destination</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full text-forest-700 transition-colors hover:bg-forest-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-forest-100 p-5 pb-4">
          <div className="flex items-center gap-2 rounded-full bg-sand-50 px-4 py-2.5 ring-1 ring-forest-100">
            <Search className="h-4 w-4 shrink-0 text-forest-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or area…"
              aria-label="Search destinations"
              className="w-full border-0 bg-transparent text-sm text-forest-950 placeholder:text-forest-800/40 focus:outline-none"
            />
          </div>
        </div>

        <div className="max-h-80 overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="p-6 text-center text-sm text-forest-800/60">No matching destinations.</p>
          ) : (
            <ul className="space-y-1">
              {results.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onAdd(d.slug);
                      onClose();
                    }}
                    className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-forest-50"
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
                      <span className="block text-xs text-forest-800/60">
                        {d.area} · {d.category}
                      </span>
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-600 text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {selected.size > 0 && (
          <p className="border-t border-forest-100 bg-sand-50 p-4 text-center text-xs text-forest-800/60">
            <Check className="mr-1 inline h-3.5 w-3.5 text-emerald2-600" />
            {selected.size} destination{selected.size === 1 ? '' : 's'} already in your trip
          </p>
        )}
      </div>
    </div>
  );
}
