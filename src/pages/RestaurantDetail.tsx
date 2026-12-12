import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Info,
  MapPin,
  Phone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { foodCategories, restaurantBySlug, restaurants } from '@/data/restaurants';
import RestaurantCard from '@/components/food/RestaurantCard';
import Reveal from '@/components/ui/Reveal';

export default function RestaurantDetail() {
  const { slug } = useParams<{ slug: string }>();
  const restaurant = slug ? restaurantBySlug.get(slug) : undefined;
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!restaurant) {
    return (
      <section className="bg-sand-50 py-24">
        <div className="container-x mx-auto max-w-xl rounded-4xl bg-white p-10 text-center shadow-card ring-1 ring-forest-100">
          <h1 className="font-display text-3xl font-semibold text-forest-950">
            Restaurant not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-forest-800/70">
            This listing isn't in our sample collection.
          </p>
          <Link to="/hotels-food" className="btn-primary mt-6">
            <ChevronLeft className="h-4 w-4" />
            Back to Food & Restaurants
          </Link>
        </div>
      </section>
    );
  }

  const similar = restaurants.filter(
    (r) => r.slug !== restaurant.slug && r.category === restaurant.category
  );
  const images = [restaurant.image, ...restaurant.gallery.map((g) => g.src)];
  const alts = [restaurant.imageAlt, ...restaurant.gallery.map((g) => g.alt)];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src={restaurant.image}
          alt={restaurant.imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-14 pt-32 sm:pb-16 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <Link to="/hotels-food" className="text-white/70 transition-colors hover:text-white">
              Food & Restaurants
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              {restaurant.name}
            </span>
          </nav>
          <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wide text-emerald2-200 ring-1 ring-white/20">
            {restaurant.category} · Sample listing
          </span>
          <h1 className="mt-4 font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            {restaurant.name}
          </h1>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-white/80">
            <MapPin className="h-4 w-4 text-emerald2-300" />
            {restaurant.area} · {restaurant.priceLabel}
          </p>
        </div>
      </section>

      <section className="bg-sand-50 py-10 sm:py-14">
        <div className="container-x">
          {/* Gallery */}
          <Reveal>
            <div className="grid gap-3 sm:grid-cols-4 sm:grid-rows-2">
              <button
                type="button"
                onClick={() => setLightbox(0)}
                className="group relative col-span-2 row-span-2 h-64 overflow-hidden rounded-3xl sm:h-96"
                aria-label="Open photo gallery"
              >
                <img
                  src={images[0]}
                  alt={alts[0]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              {images.slice(1, 5).map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightbox(i + 1)}
                  className="group relative h-40 overflow-hidden rounded-3xl sm:h-full"
                  aria-label={`Open photo ${i + 2}`}
                >
                  <img
                    src={src}
                    alt={alts[i + 1]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Main column */}
            <div className="space-y-8 lg:col-span-2">
              <Reveal>
                <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-8">
                  <h2 className="font-display text-3xl font-semibold text-forest-950">
                    About this place
                  </h2>
                  <p className="mt-4 leading-relaxed text-forest-800/80">
                    {restaurant.longDescription}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {restaurant.foodTypes.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-emerald2-50 px-3 py-1.5 text-xs font-semibold text-emerald2-800 ring-1 ring-emerald2-100"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal>
                <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-forest-950">
                    Popular dishes
                  </h2>
                  <p className="mt-1 text-xs text-forest-800/55">
                    Sample menu highlights — illustrative only.
                  </p>
                  <ul className="mt-4 space-y-3">
                    {restaurant.popularDishes.map((dish) => (
                      <li
                        key={dish.name}
                        className="flex items-start gap-3 rounded-2xl bg-sand-50 p-4 ring-1 ring-forest-100"
                      >
                        <UtensilsCrossed className="mt-0.5 h-5 w-5 shrink-0 text-emerald2-600" />
                        <div>
                          <p className="text-sm font-semibold text-forest-900">{dish.name}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-forest-800/70">
                            {dish.note}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Reveal>
                <div className="rounded-4xl bg-forest-900 p-6 text-white shadow-card sm:p-8">
                  <h2 className="font-display text-2xl font-semibold">Visit information</h2>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/50">
                        Price range
                      </dt>
                      <dd className="mt-1 font-medium text-white">
                        {restaurant.priceLabel} <span className="text-white/50">· sample</span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/50">Area</dt>
                      <dd className="mt-1 font-medium text-white">{restaurant.area}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/50">Location</dt>
                      <dd className="mt-1 font-medium leading-relaxed text-white">
                        {restaurant.locationNote}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/50">Contact</dt>
                      <dd className="mt-1 font-medium text-white/70">
                        Contact details not available yet — added with verified listings.
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-6 space-y-2.5">
                    <button
                      type="button"
                      className="w-full cursor-not-allowed rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white opacity-60 ring-1 ring-white/20"
                      title="Contact details are not available for sample listings"
                    >
                      <Phone className="mr-1.5 inline h-4 w-4" />
                      Call the restaurant
                    </button>
                    {restaurant.mapUrl ? (
                      <a
                        href={restaurant.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald2-500 px-5 py-3 text-sm font-semibold text-forest-950 transition-colors hover:bg-emerald2-400"
                      >
                        Open in Google Maps
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <p className="flex items-start gap-2 rounded-2xl bg-white/5 p-3 text-xs leading-relaxed text-white/60">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        A map link will appear here once the exact location is verified.
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Similar */}
          {similar.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-3xl font-medium text-forest-950">
                More {restaurant.category.toLowerCase()}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {similar.slice(0, 3).map((r, i) => (
                  <RestaurantCard
                    key={r.id}
                    restaurant={r}
                    index={i}
                    isFavourite={false}
                    onToggleFavourite={() => {}}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Category links */}
          <div className="mt-14">
            <h2 className="font-display text-2xl font-medium text-forest-950">
              Browse other food categories
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {foodCategories.map((c) => (
                <Link
                  key={c}
                  to="/hotels-food"
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-forest-800 ring-1 ring-forest-100 transition-colors hover:bg-forest-50"
                >
                  {c}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[900] flex items-center justify-center bg-forest-950/95 p-4"
          onClick={() => setLightbox(null)}
          role="presentation"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((v) => (v! - 1 + images.length) % images.length);
            }}
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <motion.figure
            key={lightbox}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl"
          >
            <img
              src={images[lightbox]}
              alt={alts[lightbox]}
              className="max-h-[75vh] w-full rounded-3xl object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white/70">
              {alts[lightbox]} · {lightbox + 1} of {images.length}
            </figcaption>
          </motion.figure>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((v) => (v! + 1) % images.length);
            }}
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </>
  );
}
