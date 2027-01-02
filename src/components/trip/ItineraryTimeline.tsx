import { ArrowDown, ArrowUp, ExternalLink, Trash2 } from 'lucide-react';
import {
  formatDateLabel,
  googleMapsUrlFor,
  type ItineraryDay,
} from '@/data/tripPlanner';

interface ItineraryTimelineProps {
  days: ItineraryDay[];
  onMove: (dayIndex: number, destIndex: number, direction: -1 | 1) => void;
  onRemove: (dayIndex: number, destIndex: number) => void;
}

export default function ItineraryTimeline({ days, onMove, onRemove }: ItineraryTimelineProps) {
  return (
    <div className="space-y-6">
      {days.map((day, dayIndex) => (
        <div
          key={day.day}
          className="overflow-hidden rounded-4xl bg-white shadow-soft ring-1 ring-forest-100"
        >
          <div className="flex items-center justify-between bg-forest-950 px-6 py-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">Day {day.day}</h3>
              {day.date && (
                <p className="text-xs font-medium text-emerald2-300">{formatDateLabel(day.date)}</p>
              )}
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 ring-1 ring-white/20">
              {day.destinations.length} stop{day.destinations.length === 1 ? '' : 's'}
            </span>
          </div>

          <ul className="divide-y divide-forest-50">
            {day.destinations.map((d, destIndex) => (
              <li key={d.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
                <img
                  src={d.image}
                  alt={d.imageAlt}
                  loading="lazy"
                  className="h-20 w-full shrink-0 rounded-2xl object-cover sm:h-16 sm:w-24"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-display text-base font-semibold text-forest-950">{d.name}</h4>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-forest-800/65">
                    {d.description}
                  </p>
                  <a
                    href={googleMapsUrlFor(d)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-forest-700 transition-colors hover:text-emerald2-600"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Open in Google Maps
                  </a>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onMove(dayIndex, destIndex, -1)}
                    disabled={dayIndex === 0 && destIndex === 0}
                    aria-label={`Move ${d.name} earlier`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-forest-700 transition-colors hover:bg-forest-50 disabled:opacity-25"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onMove(dayIndex, destIndex, 1)}
                    disabled={dayIndex === days.length - 1 && destIndex === day.destinations.length - 1}
                    aria-label={`Move ${d.name} later`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-forest-700 transition-colors hover:bg-forest-50 disabled:opacity-25"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(dayIndex, destIndex)}
                    aria-label={`Remove ${d.name} from itinerary`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-red-500 transition-colors hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
