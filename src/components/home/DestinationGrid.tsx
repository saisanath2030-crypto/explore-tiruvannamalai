import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Compass } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { categoryLabel } from '@/lib/labels';
import type { Destination } from '@/data/destinations';

interface DestinationGridProps {
  destinations: Destination[];
}

export default function DestinationGrid({ destinations }: DestinationGridProps) {
  const { t } = useTranslation();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((destination, i) => (
        <motion.article
          key={destination.id}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted"
        >
          <div className="relative h-60 overflow-hidden">
            <img
              src={destination.image}
              alt={destination.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute left-4 top-4">
              <Badge tone="light">{categoryLabel(destination.category, t)}</Badge>
            </div>
          </div>

          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-2xl font-semibold text-forest-950">
              {destination.name}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-800/70">
              {destination.description}
            </p>
            <Link
              to="/destinations"
              className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-forest-50 px-4 py-2 text-sm font-semibold text-forest-700 ring-1 ring-forest-100 transition-all duration-300 hover:bg-forest-600 hover:text-white hover:ring-forest-600"
            >
              <Compass className="h-4 w-4" />
              {t('common.buttons.explore')}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
