import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Clock, Star } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import type { Attraction } from '@/data/attractions';

interface AttractionCardProps {
  attraction: Attraction;
  index?: number;
}

export default function AttractionCard({ attraction, index = 0 }: AttractionCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={attraction.image}
          alt={attraction.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" />
        <div className="absolute left-4 top-4">
          <Badge tone="light">{attraction.category}</Badge>
        </div>
        <div className="absolute bottom-3 right-4 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-forest-900">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {attraction.rating.toFixed(1)}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-forest-950">{attraction.name}</h3>
        <p className="mt-1 text-sm font-medium text-forest-600">{attraction.tagline}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-forest-800/70 line-clamp-3">
          {attraction.description}
        </p>

        <div className="mt-5 flex items-center gap-4 border-t border-forest-100 pt-4 text-xs text-forest-800/60">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-emerald2-600" />
            {attraction.bestTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-emerald2-600" />
            {attraction.duration}
          </span>
        </div>

        <Link
          to="/destinations"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 transition-colors hover:text-emerald2-600"
        >
          Explore
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}
