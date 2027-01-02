import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Destination } from '@/data/destinations';

interface NearbyDestinationsProps {
  destinations: Destination[];
}

export default function NearbyDestinations({ destinations }: NearbyDestinationsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((destination, i) => (
        <motion.div
          key={destination.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to={`/destinations/${destination.slug}`}
            className="group flex h-full items-center gap-3.5 rounded-2xl bg-white p-3.5 shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
          >
            <img
              src={destination.image}
              alt={destination.imageAlt}
              loading="lazy"
              className="h-16 w-16 shrink-0 rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-display text-base font-semibold text-forest-950">
                {destination.name}
              </h3>
              <span className="mt-0.5 flex items-center gap-1 text-xs font-medium text-forest-600">
                <MapPin className="h-3 w-3 text-emerald2-600" />
                {destination.area}
              </span>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-700 transition-colors duration-300 group-hover:bg-forest-600 group-hover:text-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
