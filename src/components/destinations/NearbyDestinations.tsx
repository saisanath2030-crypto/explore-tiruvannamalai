import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Destination } from '@/data/destinations';

interface NearbyDestinationsProps {
  destinations: Destination[];
}

export default function NearbyDestinations({ destinations }: NearbyDestinationsProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((destination, i) => (
        <motion.div
          key={destination.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to={`/destinations/${destination.slug}`}
            className="group flex h-full items-center gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted"
          >
            <img
              src={destination.image}
              alt={destination.imageAlt}
              loading="lazy"
              className="h-20 w-20 shrink-0 rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="min-w-0">
              <h3 className="truncate font-display text-lg font-semibold text-forest-950">
                {destination.name}
              </h3>
              <span className="mt-0.5 flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-forest-600">
                <MapPin className="h-3 w-3 text-emerald2-600" />
                {destination.area}
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-forest-700">
                View details
                <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
