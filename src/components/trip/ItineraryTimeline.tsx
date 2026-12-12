import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUp, ChevronRight, X } from 'lucide-react';
import { destinationBySlug, slotLabel } from '@/data/tripPlanner';
import { cn } from '@/lib/utils';

interface Props {
  days: number;
  stops: string[];
  onChange: (stops: string[]) => void;
}

export default function ItineraryTimeline({ days, stops, onChange }: Props) {
  const perDay = 3;

  const remove = (index: number) => onChange(stops.filter((_, i) => i !== index));
  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= stops.length) return;
    const next = [...stops];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div className="space-y-8">
      {Array.from({ length: days }, (_, day) => {
        const dayStops = stops.slice(day * perDay, day * perDay + perDay);
        const dayNumber = day + 1;
        return (
          <div key={dayNumber}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-600 font-display text-lg font-semibold text-white shadow-soft">
                {dayNumber}
              </span>
              <h3 className="font-display text-2xl font-semibold text-forest-950">
                Day {dayNumber}
              </h3>
              <span className="hidden h-px flex-1 bg-forest-100 sm:block" />
            </div>

            <div className="relative mt-4 space-y-4 pl-5 sm:pl-8">
              <span
                aria-hidden
                className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-forest-100 sm:left-[19px]"
              />
              <AnimatePresence initial={false}>
                {dayStops.map((slug, i) => {
                  const d = destinationBySlug.get(slug);
                  if (!d) return null;
                  const absoluteIndex = day * perDay + i;
                  return (
                    <motion.div
                      key={slug}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="relative"
                    >
                      <span
                        aria-hidden
                        className="absolute -left-5 top-6 h-2.5 w-2.5 rounded-full bg-emerald2-500 ring-4 ring-sand-50 sm:-left-8"
                      />
                      <div className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-forest-100 sm:flex-row sm:items-center sm:p-5">
                        <img
                          src={d.image}
                          alt={d.imageAlt}
                          loading="lazy"
                          className="h-36 w-full rounded-2xl object-cover sm:h-20 sm:w-28"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold uppercase tracking-widest text-emerald2-600">
                            {slotLabel(i)}
                          </p>
                          <Link
                            to={`/destinations/${d.slug}`}
                            className="group mt-0.5 flex items-center gap-1 font-display text-lg font-semibold text-forest-950 hover:text-forest-700"
                          >
                            {d.name}
                            <ChevronRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                          </Link>
                          <p className="mt-1 text-sm leading-relaxed text-forest-800/70">
                            {d.description}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5 self-start sm:self-center">
                          <button
                            type="button"
                            onClick={() => move(absoluteIndex, -1)}
                            disabled={absoluteIndex === 0}
                            aria-label={`Move ${d.name} earlier`}
                            className="rounded-full bg-sand-50 p-2 text-forest-700 ring-1 ring-forest-100 transition-colors hover:bg-forest-50 disabled:opacity-30"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => move(absoluteIndex, 1)}
                            disabled={absoluteIndex === stops.length - 1}
                            aria-label={`Move ${d.name} later`}
                            className="rounded-full bg-sand-50 p-2 text-forest-700 ring-1 ring-forest-100 transition-colors hover:bg-forest-50 disabled:opacity-30"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(absoluteIndex)}
                            aria-label={`Remove ${d.name} from itinerary`}
                            className={cn(
                              'rounded-full bg-rose-50 p-2 text-rose-500 ring-1 ring-rose-100',
                              'transition-colors hover:bg-rose-100'
                            )}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {dayStops.length === 0 && (
                <p className="rounded-2xl bg-sand-50 px-4 py-5 text-sm text-forest-800/60 ring-1 ring-forest-100">
                  No stops planned for this day yet — add one below.
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
