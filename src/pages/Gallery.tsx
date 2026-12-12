import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Camera, X } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Lightbox from '@/components/destinations/Lightbox';
import { destinations } from '@/data/destinations';
import { cn } from '@/lib/utils';

const heroImage =
  'https://images.pexels.com/photos/33315925/pexels-photo-33315925.jpeg?auto=compress&cs=tinysrgb&w=1600';

interface GalleryPhoto {
  src: string;
  alt: string;
  category: string;
  destinationName: string;
  slug: string;
}

function buildPhotos(): GalleryPhoto[] {
  const photos: GalleryPhoto[] = [];
  for (const d of destinations) {
    photos.push({
      src: d.image,
      alt: d.imageAlt,
      category: d.category,
      destinationName: d.name,
      slug: d.slug,
    });
    for (const g of d.gallery) {
      photos.push({ src: g.src, alt: g.alt, category: d.category, destinationName: d.name, slug: d.slug });
    }
  }
  const seen = new Set<string>();
  return photos.filter((p) => (seen.has(p.src) ? false : (seen.add(p.src), true)));
}

export default function Gallery() {
  const photos = useMemo(buildPhotos, []);
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(photos.map((p) => p.category)))],
    [photos]
  );
  const [category, setCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === 'All' ? photos : photos.filter((p) => p.category === category)),
    [photos, category]
  );

  const visible = filtered.slice(0, 24);
  const hasMore = filtered.length > visible.length;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src={heroImage}
          alt="Misty green mountains at sunrise"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-14 pt-32 sm:pb-16 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ArrowRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              Gallery
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            The District in Pictures
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Temple towers, the sacred hill, monsoon waterfalls and everyday moments — a visual
            journey through Tiruvannamalai.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-sand-50 py-10 sm:py-14">
        <div className="container-x">
          {/* Category pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
                  category === c
                    ? 'bg-forest-600 text-white shadow-soft'
                    : 'bg-white text-forest-800/70 ring-1 ring-forest-100 hover:bg-forest-50 hover:text-forest-900'
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-forest-800/60" role="status">
            Showing {visible.length} of {filtered.length} photographs
            {category !== 'All' && <> in {category}</>}
          </p>

          {/* Masonry-ish grid */}
          <motion.div layout className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            <AnimatePresence>
              {visible.map((p, i) => (
                <motion.figure
                  key={p.src}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
                  className="group relative mb-4 break-inside-avoid overflow-hidden rounded-3xl shadow-soft ring-1 ring-forest-100"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    className="block w-full cursor-zoom-in"
                    aria-label={`View photo: ${p.alt}`}
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          {p.destinationName}
                        </span>
                        <span className="block text-xs text-white/70">{p.category}</span>
                      </span>
                      <Camera className="h-4 w-4 shrink-0 text-white/80" />
                    </span>
                  </button>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>

          {visible.length === 0 && (
            <div className="mt-6 rounded-3xl bg-white px-6 py-12 text-center shadow-soft ring-1 ring-forest-100">
              <p className="font-display text-xl font-semibold text-forest-950">
                No photographs in this category yet
              </p>
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="btn-primary mt-5"
              >
                <X className="h-4 w-4" />
                Show all photos
              </button>
            </div>
          )}

          {hasMore && (
            <div className="mt-8 text-center">
              <p className="text-sm text-forest-800/60">
                More photographs from every destination live on their guide pages.
              </p>
              <Link to="/destinations" className="btn-secondary mt-4">
                Explore all destinations
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Closing */}
      <section className="bg-white py-12">
        <div className="container-x">
          <SectionHeading
            align="center"
            label="Seen something you like?"
            title="Every photograph belongs to a place"
            description="Open any destination's guide for its full story, galleries, visitor tips and nearby stops."
          />
          <div className="mt-6 flex justify-center">
            <Link to="/destinations" className="btn-primary">
              Start exploring
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Lightbox
        images={visible.map((p) => ({ src: p.src, alt: p.alt }))}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
