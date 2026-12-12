import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, MapPin } from 'lucide-react';
import type { Destination } from '@/data/destinations';
import { cn } from '@/lib/utils';

interface DestinationCardProps {
  destination: Destination;
  index?: number;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
}

export default function DestinationCard({
  destination,
  index = 0,
  isFavourite,
  onToggleFavourite,
}: DestinationCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-forest-900 backdrop-blur-sm">
          {destination.category}
        </span>
        <button
          type="button"
          onClick={() => onToggleFavourite(destination.id)}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${destination.name} from favourites`
              : `Add ${destination.name} to favourites`
          }
          className={cn(
            'absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-300 active:scale-90',
            isFavourite
              ? 'bg-rose-500 text-white shadow-card'
              : 'bg-white/90 text-forest-800 hover:bg-white'
          )}
        >
          <Heart className={cn('h-4 w-4', isFavourite && 'fill-current')} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-forest-950">{destination.name}</h3>
        <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-forest-600">
          <MapPin className="h-3.5 w-3.5 text-emerald2-600" />
          {destination.area}
        </span>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-forest-800/70">
          {destination.description}
        </p>
        <Link
          to={`/destinations/${destination.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-forest-50 px-4 py-2 text-sm font-semibold text-forest-700 ring-1 ring-forest-100 transition-all duration-300 hover:bg-forest-600 hover:text-white hover:ring-forest-600"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
