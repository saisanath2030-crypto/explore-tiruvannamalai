import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Compass, Heart, MapPin, Share2, Sparkles, Star } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import DestinationGallery from '@/components/destinations/DestinationGallery';
import VisitorInfo from '@/components/destinations/VisitorInfo';
import NearbyDestinations from '@/components/destinations/NearbyDestinations';
import { destinations } from '@/data/destinations';
import { googleMapsUrl, mapDestinations } from '@/data/mapLocations';
import { useReducedMotion } from 'framer-motion';

export default function DestinationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const destination = destinations.find((d) => d.slug === slug);
  const [favourite, setFavourite] = useState(false);
  const [shareState, setShareState] = useState<'idle' | 'done' | 'unsupported'>('idle');
  const reducedMotion = useReducedMotion();

  const nearby = useMemo(() => {
    if (!destination) return [];
    const sameArea = destinations.filter(
      (d) => d.id !== destination.id && d.area === destination.area
    );
    const sameCategory = destinations.filter(
      (d) => d.id !== destination.id && d.category === destination.category
    );
    const combined = [...sameArea, ...sameCategory];
    const seen = new Set<string>();
    return combined.filter((d) => (seen.has(d.id) ? false : (seen.add(d.id), true))).slice(0, 3);
  }, [destination]);

  const coordinate = useMemo(
    () =>
      destination
        ? (mapDestinations.find((m) => m.slug === destination.slug)?.coordinates ?? null)
        : null,
    [destination]
  );

  if (!destination) {
    return (
      <section className="bg-sand-50">
        <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest-100 text-forest-700">
            <Compass className="h-8 w-8" />
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold text-forest-950 sm:text-5xl">
            Destination not found
          </h1>
          <p className="mt-3 max-w-md text-forest-800/70">
            This destination may not be in our guide yet. Explore the full list instead.
          </p>
          <Link to="/destinations" className="btn-primary mt-8">
            Back to Destinations
          </Link>
        </div>
      </section>
    );
  }

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: destination.name, text: destination.intro, url });
        setShareState('done');
      } catch {
        setShareState('idle');
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setShareState('done');
    } else {
      setShareState('unsupported');
    }
    setTimeout(() => setShareState('idle'), 2500);
  };

  return (
    <article className="bg-sand-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <motion.img
          src={destination.image}
          alt={destination.imageAlt}
          initial={reducedMotion ? false : { scale: 1.08 }}
          animate={reducedMotion ? undefined : { scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-950/45 to-forest-950/85" />
        <div className="container-x relative pb-14 pt-28 sm:pb-16 sm:pt-36 lg:pt-44">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <Link to="/destinations" className="text-white/70 transition-colors hover:text-white">
              Destinations
            </Link>
            <ChevronRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              {destination.name}
            </span>
          </nav>
          <h1 className="max-w-3xl font-display text-3xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
            {destination.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/25 backdrop-blur-sm">
              <MapPin className="h-4 w-4" />
              {destination.area} · {destination.category}
            </span>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base sm:text-lg">
            {destination.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setFavourite((v) => !v)}
              aria-pressed={favourite}
              className="btn-ghost-light"
            >
              {favourite ? (
                <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
              ) : (
                <Heart className="h-4 w-4" />
              )}
              {favourite ? 'Saved to favourites' : 'Add to favourites'}
            </button>
            <button type="button" onClick={share} className="btn-ghost-light">
              <Share2 className="h-4 w-4" />
              Share
            </button>
          </div>
          {shareState === 'done' && (
            <p role="status" className="mt-3 text-sm font-medium text-emerald2-200">
              Link copied or shared — pass it along.
            </p>
          )}
          {shareState === 'unsupported' && (
            <p role="status" className="mt-3 text-sm text-white/70">
              Sharing isn’t supported in this browser — copy the address bar link instead.
            </p>
          )}
        </div>
      </section>
      {/* Gallery */}
      <DestinationGallery destination={destination} />

      {/* About */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-3">
              <SectionHeading label="About" title={`Why ${destination.name} matters`} />
              <div className="mt-8 space-y-8">
                {destination.sections.map((section, i) => (
                  <Reveal key={section.title} delay={i * 0.05}>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-forest-950">
                        {section.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-forest-800/75">{section.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <Reveal>
                <div className="rounded-4xl bg-forest-950 p-8 shadow-card sm:p-10">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald2-300">
                    <Star className="h-4 w-4" />
                    Highlights
                  </span>
                  <ul className="mt-5 space-y-3.5">
                    {destination.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-white/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald2-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald2-300">
                    <Sparkles className="h-4 w-4" />
                    Things to experience
                  </span>
                  <ul className="mt-5 space-y-3.5">
                    {destination.experiences.map((experience) => (
                      <li key={experience} className="flex gap-3 text-sm leading-relaxed text-white/80">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald2-400" />
                        {experience}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Visitor information */}
      <section className="bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            label="Visitor Information"
            title="Know before you go"
            description="Verified details only — anything not yet confirmed is marked rather than guessed."
          />
          <div className="mt-10">
            <VisitorInfo destination={destination} />
          </div>
        </div>
      </section>

      {/* Map & location */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            align="center"
            label="Map & Location"
            title="Finding your way there"
          />
          <Reveal delay={0.1}>
            {coordinate ? (
              <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-4xl shadow-card ring-1 ring-forest-100">
                <iframe
                  title={`Map of ${destination.name}`}
                  src={`https://www.google.com/maps?q=${coordinate.lat},${coordinate.lng}&z=14&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0 sm:h-80"
                />
                <div className="flex justify-center p-5">
                  <a
                    href={googleMapsUrl(coordinate)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Open in Google Maps
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center rounded-4xl bg-sand-50 p-8 text-center ring-1 ring-forest-100 sm:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  <MapPin className="h-5 w-5" />
                </span>
                <p className="mt-4 font-display text-lg font-semibold text-forest-900">
                  Map point not verified yet
                </p>
                <p className="mt-1 text-sm text-forest-800/60">
                  A verified map pin for this destination will appear here when confirmed.
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Nearby destinations */}
      {nearby.length > 0 && (
        <section className="bg-sand-50 py-14 sm:py-18">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                label="Nearby"
                title="More to see close by"
                description="Other destinations in the same area or of the same kind."
              />
              <Link to="/destinations" className="btn-secondary shrink-0">
                All destinations
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8">
              <NearbyDestinations destinations={nearby} />
            </div>
          </div>
        </section>
      )}

      {/* Travel tips */}
      <section className="bg-forest-950 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            light
            align="center"
            label="Travel Tips"
            title="A few things worth knowing"
          />
          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {destination.travelTips.map((tip, i) => (
              <Reveal key={tip} delay={i * 0.06}>
                <div className="flex gap-4 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-600 text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="leading-relaxed text-white/80">{tip}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-10 text-center">
              <Link to="/destinations" className="btn-primary">
                Explore more destinations
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Back */}
      <section className="bg-sand-50 py-10">
        <div className="container-x">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 transition-colors hover:text-emerald2-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all destinations
          </Link>
        </div>
      </section>
    </article>
  );
}
