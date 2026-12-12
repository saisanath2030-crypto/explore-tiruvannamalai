import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, MapPin, Wifi } from 'lucide-react';
import type { Property } from '@/data/accommodations';
import { formatPrice } from '@/data/accommodations';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  index?: number;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
}

export default function PropertyCard({
  property,
  index = 0,
  isFavourite,
  onToggleFavourite,
}: PropertyCardProps) {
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
          src={property.image}
          alt={property.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-forest-900 backdrop-blur-sm">
          {property.type}
        </span>
        <button
          type="button"
          onClick={() => onToggleFavourite(property.id)}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${property.name} from favourites`
              : `Add ${property.name} to favourites`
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
        <span className="absolute bottom-3 left-4 inline-flex items-center rounded-full bg-forest-900/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          {formatPrice(property.pricePerNight)}
          <span className="ml-1 font-normal text-white/70">/ night · sample</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-forest-950">{property.name}</h3>
        <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-forest-600">
          <MapPin className="h-3.5 w-3.5 text-emerald2-600" />
          {property.area}
        </span>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-forest-800/70">
          {property.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {property.amenities.slice(0, 3).map((amenity) => (
            <li
              key={amenity}
              className="inline-flex items-center gap-1 rounded-full bg-sand-50 px-2.5 py-1 text-xs font-medium text-forest-700 ring-1 ring-forest-100"
            >
              <Wifi className="h-3 w-3 text-emerald2-600" />
              {amenity}
            </li>
          ))}
          {property.amenities.length > 3 && (
            <li className="rounded-full bg-sand-50 px-2.5 py-1 text-xs font-medium text-forest-800/60 ring-1 ring-forest-100">
              +{property.amenities.length - 3} more
            </li>
          )}
        </ul>
        <Link
          to={`/hotels-food/${property.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-forest-50 px-4 py-2 text-sm font-semibold text-forest-700 ring-1 ring-forest-100 transition-all duration-300 hover:bg-forest-600 hover:text-white hover:ring-forest-600"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
