import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, SearchX } from 'lucide-react';
import DestinationCard from '@/components/destinations/DestinationCard';
import DestinationFilters from '@/components/destinations/DestinationFilters';
import { destinations, type DestinationArea, type DestinationCategory } from '@/data/destinations';

const heroImage =
  'https://images.pexels.com/photos/34064636/pexels-photo-34064636.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function Destinations() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<DestinationCategory>('All');
  const [area, setArea] = useState<DestinationArea>('All areas');
  const [favourites, setFavourites] = useState<Set<string>>(new Set());

  const toggleFavourite = (id: string) => {
    setFavourites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const hasActiveFilters =
    query.trim().length > 0 || category !== 'All' || area !== 'All areas';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((d) => {
      const matchesQuery = q.length === 0 || d.name.toLowerCase().includes(q);
      const matchesCategory = category === 'All' || d.category === category;
      const matchesArea = area === 'All areas' || d.area === area;
      return matchesQuery && matchesCategory && matchesArea;
    });
  }, [query, category, area]);

  const clearAll = () => {
    setQuery('');
    setCategory('All');
    setArea('All areas');
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={heroImage}
          alt="Sunrise over farmland with a small temple and tree in Tamil Nadu"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-16 pt-32 sm:pb-20 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              Destinations
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            Explore Destinations
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Discover the beauty, heritage and hidden treasures of Tiruvannamalai.
          </p>
        </div>
      </section>

      {/* Search, filters and grid */}
      <section className="bg-sand-50 py-12 sm:py-16">
        <div className="container-x">
          <DestinationFilters
            query={query}
            onQueryChange={setQuery}
            category={category}
            onCategoryChange={setCategory}
            area={area}
            onAreaChange={setArea}
            onClearAll={clearAll}
            hasActiveFilters={hasActiveFilters}
          />

          <p className="mt-8 text-sm text-forest-800/60" role="status">
            Showing {filtered.length} {filtered.length === 1 ? 'destination' : 'destinations'}
            {favourites.size > 0 && ` · ${favourites.size} favourited`}
          </p>

          {filtered.length > 0 ? (
            <motion.div
              layout
              className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((destination, i) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                    index={i}
                    isFavourite={favourites.has(destination.id)}
                    onToggleFavourite={toggleFavourite}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-6 rounded-3xl bg-white p-12 text-center shadow-soft ring-1 ring-forest-100 sm:p-16">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                <SearchX className="h-8 w-8" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold text-forest-950 sm:text-3xl">
                No destinations match your search
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-forest-800/60 sm:text-base">
                Try a different name, or loosen the category and area filters to see more of the
                district.
              </p>
              <button type="button" onClick={clearAll} className="btn-primary mt-8">
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
