import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Experience } from '@/data/experiences';

interface ExperienceCardProps {
  experience: Experience;
  index?: number;
}

export default function ExperienceCard({ experience, index = 0 }: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to="/destinations"
        className="group relative block h-72 overflow-hidden rounded-3xl shadow-soft sm:h-80"
      >
        <img
          src={experience.image}
          alt={experience.imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald2-300">
            {experience.category}
          </span>
          <div className="mt-1 flex items-end justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold text-white">{experience.title}</h3>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 transition-all duration-300 group-hover:bg-white group-hover:text-forest-900">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75 line-clamp-2">
            {experience.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
