import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays } from 'lucide-react';
import type { EventItem } from '@/data/events';

interface EventGridProps {
  events: EventItem[];
}

export default function EventGrid({ events }: EventGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {events.map((event, i) => (
        <motion.article
          key={event.id}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted"
        >
          <div className="relative h-44 overflow-hidden">
            <img
              src={event.image}
              alt={event.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald2-700">
              <CalendarDays className="h-3.5 w-3.5" />
              {event.dateLabel}
            </span>
            <h3 className="mt-2 font-display text-xl font-semibold text-forest-950">{event.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-800/70">
              {event.description}
            </p>
            <Link
              to="/events"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 transition-colors hover:text-emerald2-600"
            >
              Details
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
