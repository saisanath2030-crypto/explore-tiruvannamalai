import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, MapPin, Search } from 'lucide-react';

const heroImage =
  'https://images.pexels.com/photos/26524953/pexels-photo-26524953.jpeg?auto=compress&cs=tinysrgb&w=1920';

const suggestions = [
  'Arunachaleswarar Temple',
  'Jawadhu Hills',
  'Sathanur Dam',
  'Parvathamalai',
  'Mamandur Cave Temples',
];

export default function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/destinations');
  };

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden">
      <motion.img
        src={heroImage}
        alt="Aerial view of Arunachaleswarar Temple and Tiruvannamalai at sunset"
        initial={reducedMotion ? false : { scale: 1.12 }}
        animate={reducedMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="container-x relative pb-16 pt-36 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white/25 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5" />
            Tiruvannamalai · Tamil Nadu · India
          </span>

          <h1 className="mt-6 font-display text-5xl font-medium text-white sm:text-6xl lg:text-7xl">
            <motion.span
              initial={reducedMotion ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Explore
            </motion.span>
            <motion.span
              initial={reducedMotion ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="block italic text-emerald2-200"
            >
              Tiruvannamalai
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Discover the Land of Temples, Hills and Heritage.
          </motion.p>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white/95 p-2 shadow-lifted backdrop-blur-sm"
          >
            <Search className="ml-3 h-5 w-5 shrink-0 text-forest-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              list="hero-suggestions"
              placeholder="Search temples, hills, waterfalls…"
              aria-label="Search destinations"
              className="w-full min-w-0 border-0 bg-transparent text-sm text-forest-950 placeholder:text-forest-800/40 focus:outline-none sm:text-base"
            />
            <datalist id="hero-suggestions">
              {suggestions.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
            <button type="submit" className="btn-primary shrink-0 !px-5 !py-2.5">
              Search
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <Link to="/destinations" className="btn-primary">
              Explore Destinations
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/trip-planner" className="btn-ghost-light">
              Plan Your Trip
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </motion.div>
    </section>
  );
}
