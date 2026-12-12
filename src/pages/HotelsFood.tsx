import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, Building2, Home, Hotel, Star, Tent, Wallet, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import StayFilters from '@/components/stays/StayFilters';
import { properties, type AccommodationType } from '@/data/accommodations';
import { cn } from '@/lib/utils';

const heroImage =
  'https://images.pexels.com/photos/2736388/pexels-photo-2736388.jpeg?auto=compress&cs=tinysrgb&w=1600';

const typeMeta: Record<
  AccommodationType,
  { icon: typeof Hotel; blurb: string }
> = {
  Hotels: { icon: Hotel, blurb: 'Full-service comfort with restaurants and room service.' },
  Resorts: { icon: Tent, blurb: 'Hillside and waterside retreats built for slow days.' },
  Homestays: { icon: Home, blurb: 'Family homes with home-cooked meals and local warmth.' },
  'Guest Houses': { icon: Building2, blurb: 'Simple, well-kept rooms for practical travellers.' },
  'Budget Stays': { icon: Wallet, blurb: 'Clean and affordable, close to the action.' },
  'Premium Stays': { icon: Star, blurb: 'Upscale suites, pools and private dining.' },
};

export default function HotelsFood() {
  const [favourites, setFavourites] = useState<Set<string>>(new Set());

  const toggleFavourite = (id: string) => {
    setFavourites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src={heroImage}
          alt="Comfortable hotel room with warm ambient lighting"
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
              Hotels & Stays
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            Find Your Perfect Stay
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Discover comfortable places to stay across Tiruvannamalai district.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-forest-100 bg-white py-10">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {(Object.keys(typeMeta) as AccommodationType[]).map((t, i) => {
              const meta = typeMeta[t];
              const count = properties.filter((p) => p.type === t).length;
              return (
                <Reveal key={t} delay={i * 0.05}>
                  <a
                    href="#stays"
                    className="group flex h-full flex-col items-center rounded-3xl bg-sand-50 p-5 text-center ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:bg-forest-50 hover:shadow-soft"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-600 text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                      <meta.icon className="h-5 w-5" />
                    </span>
                    <span className="mt-3 text-sm font-semibold text-forest-950">{t}</span>
                    <span className="mt-1 text-xs text-forest-800/55">
                      {count} sample {count === 1 ? 'listing' : 'listings'}
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Listings */}
      <section id="stays" className="scroll-mt-24 bg-sand-50 py-10 sm:py-14">
        <div className="container-x">
          <Reveal>
            <div className="mb-8 flex flex-col items-start gap-3 rounded-3xl bg-emerald2-50 p-5 ring-1 ring-emerald2-100 sm:flex-row sm:items-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald2-600 text-white">
                <BedDouble className="h-5 w-5" />
              </span>
              <p className="text-sm leading-relaxed text-forest-800/80">
                <span className="font-semibold text-forest-900">
                  These are sample listings for demonstration.
                </span>{' '}
                Names, prices and photos are illustrative until verified properties are collected —
                no real contact details or availability are shown.
              </p>
            </div>
          </Reveal>

          <StayFilters
            all={properties}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
          />
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container-x">
          <SectionHeading
            align="center"
            label="Planning ahead"
            title="Pair your stay with your itinerary"
            description="Use the Trip Planner to build your days first, then choose a stay that fits your route — temple town for girivalam, the hills for cool mornings, or Chengam for the dams."
          />
          <div className="mt-6 flex justify-center">
            <Link
              to="/trip-planner"
              className={cn('btn-primary')}
            >
              Open the Trip Planner
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
