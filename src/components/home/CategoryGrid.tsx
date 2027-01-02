import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/data/categories';

interface CategoryGridProps {
  categories: Category[];
}

const nameKeys: Record<string, string> = {
  temples: 'categories.temples',
  'hills-nature': 'categories.hillsNature',
  waterfalls: 'categories.waterfalls',
  'dams-lakes': 'categories.damsLakes',
  historical: 'categories.historical',
  wildlife: 'categories.wildlife',
  adventure: 'categories.adventure',
  'hidden-places': 'categories.hiddenPlaces',
};

export default function CategoryGrid({ categories }: CategoryGridProps) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
      {categories.map((category, i) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{
            duration: 0.5,
            delay: (i % 4) * 0.07,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Link
            to={category.path}
            className="group relative block h-40 overflow-hidden rounded-3xl shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted sm:h-52"
          >
            <img
              src={category.image}
              alt={t(nameKeys[category.id] ?? 'categories.temples')}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                {t(nameKeys[category.id] ?? 'categories.temples')}
              </h3>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald2-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                {t('common.buttons.explore')}
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
