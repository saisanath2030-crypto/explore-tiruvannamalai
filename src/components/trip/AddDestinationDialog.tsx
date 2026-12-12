import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ListPlus, X } from 'lucide-react';
import { destinations } from '@/data/destinations';
import { cn } from '@/lib/utils';

interface Props {
  stops: string[];
  onAdd: (slug: string) => void;
}

export default function AddDestinationDialog({ stops, onAdd }: Props) {
  const [open, setOpen] = useState(false);

  const available = useMemo(
    () => destinations.filter((d) => !stops.includes(d.slug)),
    [stops]
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-secondary mt-6"
      >
        <ListPlus className="h-4 w-4" />
        Add a destination
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[900] flex items-end justify-center bg-forest-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={() => setOpen(false)}
            role="presentation"
          >
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              role="dialog"
              aria-modal="true"
              aria-label="Add a destination to your itinerary"
              className="flex max-h-[80vh] w-full max-w-lg flex-col overflow-hidden rounded-t-4xl bg-white shadow-lifted sm:rounded-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-forest-100 px-6 py-4">
                <h3 className="font-display text-xl font-semibold text-forest-950">
                  Add a destination
                </h3>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="rounded-full bg-sand-50 p-2 text-forest-700 ring-1 ring-forest-100 transition-colors hover:bg-forest-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-2.5 overflow-y-auto p-5 sm:grid-cols-2">
                {available.map((d) => (
                  <button
                    key={d.slug}
                    type="button"
                    onClick={() => {
                      onAdd(d.slug);
                      setOpen(false);
                    }}
                    className="flex items-center gap-3 rounded-2xl p-2.5 text-left ring-1 ring-forest-100 transition-colors hover:bg-forest-50"
                  >
                    <img
                      src={d.image}
                      alt={d.imageAlt}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-forest-950">
                        {d.name}
                      </span>
                      <span className={cn('block text-xs text-forest-600')}>{d.area}</span>
                    </span>
                  </button>
                ))}
                {available.length === 0 && (
                  <p className="col-span-full px-3 py-6 text-center text-sm text-forest-800/60">
                    Every destination is already in your itinerary.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
