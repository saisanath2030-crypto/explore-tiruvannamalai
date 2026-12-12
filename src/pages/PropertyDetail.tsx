import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { formatPrice, propertyBySlug, properties } from '@/data/accommodations';
import PropertyCard from '@/components/stays/PropertyCard';
import Reveal from '@/components/ui/Reveal';

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const property = slug ? propertyBySlug.get(slug) : undefined;
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!property) {
    return (
      <section className="bg-sand-50 py-24">
        <div className="container-x mx-auto max-w-xl rounded-4xl bg-white p-10 text-center shadow-card ring-1 ring-forest-100">
          <h1 className="font-display text-3xl font-semibold text-forest-950">
            Property not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-forest-800/70">
            The stay you're looking for isn't in our sample listings.
          </p>
          <Link to="/hotels-food" className="btn-primary mt-6">
            <ChevronLeft className="h-4 w-4" />
            Back to all stays
          </Link>
        </div>
      </section>
    );
  }

  const similar = properties.filter((p) => p.slug !== property.slug && p.type === property.type);
  const images = [property.image, ...property.gallery.map((g) => g.src)];
  const alts = [property.imageAlt, ...property.gallery.map((g) => g.alt)];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src={property.image}
          alt={property.imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-14 pt-32 sm:pb-16 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <Link to="/hotels-food" className="text-white/70 transition-colors hover:text-white">
              Hotels & Stays
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              {property.name}
            </span>
          </nav>
          <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wide text-emerald2-200 ring-1 ring-white/20">
            {property.type} · Sample listing
          </span>
          <h1 className="mt-4 font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            {property.name}
          </h1>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-white/80">
            <MapPin className="h-4 w-4 text-emerald2-300" />
            {property.locationNote}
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
                  className="group relative h-40 overflow-hidden rounded-3xl sm:row-span-1 sm:h-full"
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
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-3xl font-semibold text-forest-950">
                        About this stay
                      </h2>
                      <p className="mt-1 text-xs font-medium uppercase tracking-widest text-forest-500">
                        {property.type}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-forest-50 px-4 py-3 text-right ring-1 ring-forest-100">
                      <p className="font-display text-2xl font-semibold text-forest-900">
                        {formatPrice(property.pricePerNight)}
                      </p>
                      <p className="text-xs text-forest-800/60">
                        per night · <span className="italic">sample price</span>
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 leading-relaxed text-forest-800/80">
                    {property.longDescription}
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-forest-950">Amenities</h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {property.amenities.map((a) => (
                      <li key={a} className="flex items-center gap-2 text-sm text-forest-800/80">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald2-50 text-emerald2-700">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal>
                <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-forest-950">Rooms</h2>
                  <ul className="mt-4 space-y-3">
                    {property.rooms.map((room) => (
                      <li
                        key={room.name}
                        className="flex items-start gap-3 rounded-2xl bg-sand-50 p-4 ring-1 ring-forest-100"
                      >
                        <BedDouble className="mt-0.5 h-5 w-5 shrink-0 text-emerald2-600" />
                        <div>
                          <p className="text-sm font-semibold text-forest-900">{room.name}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-forest-800/70">
                            {room.detail}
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
                  <h2 className="font-display text-2xl font-semibold">Price information</h2>
                  <p className="mt-4 font-display text-4xl font-semibold">
                    {formatPrice(property.pricePerNight)}
                    <span className="ml-1 font-body text-sm font-normal text-white/60">
                      / night
                    </span>
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-white/60">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    This is a sample listing with an illustrative price. Real rates, availability
                    and booking will appear once verified stays are added.
                  </p>
                  <div className="mt-6 space-y-2.5">
                    <button
                      type="button"
                      className="w-full cursor-not-allowed rounded-full bg-emerald2-500 px-5 py-3 text-sm font-semibold text-forest-950 opacity-60"
                      title="Booking is not available for sample listings"
                    >
                      Book this stay
                    </button>
                    <button
                      type="button"
                      className="w-full cursor-not-allowed rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white opacity-60 ring-1 ring-white/20"
                      title="Contact details are not available for sample listings"
                    >
                      <Phone className="mr-1.5 inline h-4 w-4" />
                      Contact property
                    </button>
                  </div>
                  <p className="mt-3 text-center text-xs text-white/50">
                    Booking and contact buttons are placeholders in sample listings.
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-forest-950">Location</h2>
                  <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-forest-800/75">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald2-600" />
                    {property.locationNote}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-forest-800/55">
                    Exact address and map location are not published for sample listings — they'll
                    be added with verified properties.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Similar stays */}
          {similar.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-3xl font-medium text-forest-950">
                More {property.type.toLowerCase()} in the district
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {similar.slice(0, 3).map((p, i) => (
                  <PropertyCard
                    key={p.id}
                    property={p}
                    index={i}
                    isFavourite={false}
                    onToggleFavourite={() => {}}
                  />
                ))}
              </div>
            </div>
          )}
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
              setLightbox((v) => ((v! - 1 + images.length) % images.length));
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
              setLightbox((v) => ((v! + 1) % images.length));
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
