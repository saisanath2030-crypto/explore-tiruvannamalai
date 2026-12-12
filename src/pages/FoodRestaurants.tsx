import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CakeSlice,
  Coffee,
  CookingPot,
  Drumstick,
  IceCreamCone,
  Salad,
  Soup,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import FoodFilters from '@/components/food/FoodFilters';
import { foodCultureNotes, restaurants, type FoodCategory } from '@/data/restaurants';
import { cn } from '@/lib/utils';

const heroImage =
  'https://images.pexels.com/photos/20422138/pexels-photo-20422138.jpeg?auto=compress&cs=tinysrgb&w=1600';

const featureImage =
  'https://images.pexels.com/photos/11638817/pexels-photo-11638817.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400';

const categoryMeta: Record<FoodCategory, { icon: typeof Soup; blurb: string }> = {
  'Traditional Tamil Meals': { icon: Soup, blurb: 'Rice, sambar, poriyal and everything on a leaf.' },
  'Vegetarian Food': { icon: Salad, blurb: 'Pure-veg halls with thalis and gentle gravies.' },
  'South Indian Breakfast': { icon: CookingPot, blurb: 'Dosa, idli, vada and strong filter coffee.' },
  'Non-Vegetarian Food': { icon: Drumstick, blurb: 'Pepper chicken, fish curries and biryani.' },
  'Street Food': { icon: IceCreamCone, blurb: 'Evening snack stalls around the temple streets.' },
  'Cafes and Snacks': { icon: Coffee, blurb: 'Small cafés, hill honey tea and quick bites.' },
  'Local Specialities': { icon: CakeSlice, blurb: 'Sweets, savouries and festival boxes.' },
};

export default function FoodRestaurants() {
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
          alt="Masala dosa with chutneys and sambar"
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
              Food & Restaurants
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            Taste Tiruvannamalai
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Discover local flavours, traditional Tamil food and memorable dining experiences.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-forest-100 bg-white py-10">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {(Object.keys(categoryMeta) as FoodCategory[]).map((c, i) => {
              const meta = categoryMeta[c];
              const count = restaurants.filter((r) => r.category === c).length;
              return (
                <Reveal key={c} delay={i * 0.04}>
                  <a
                    href="#listings"
                    className="group flex h-full flex-col items-center rounded-3xl bg-sand-50 p-4 text-center ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:bg-forest-50 hover:shadow-soft"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-600 text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                      <meta.icon className="h-5 w-5" />
                    </span>
                    <span className="mt-2.5 text-xs font-semibold leading-snug text-forest-950">
                      {c}
                    </span>
                    <span className="mt-1 text-[0.7rem] text-forest-800/55">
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
      <section id="listings" className="scroll-mt-24 bg-sand-50 py-10 sm:py-14">
        <div className="container-x">
          <Reveal>
            <div className="mb-8 flex flex-col items-start gap-3 rounded-3xl bg-emerald2-50 p-5 ring-1 ring-emerald2-100 sm:flex-row sm:items-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald2-600 text-white">
                <UtensilsCrossed className="h-5 w-5" />
              </span>
              <p className="text-sm leading-relaxed text-forest-800/80">
                <span className="font-semibold text-forest-900">
                  These are sample listings for demonstration.
                </span>{' '}
                Names, prices and photos are illustrative until real restaurants are verified — no
                actual addresses, phone numbers, ratings or opening hours are shown.
              </p>
            </div>
          </Reveal>

          <FoodFilters
            all={restaurants}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
          />
        </div>
      </section>

      {/* Editorial: Tamil food culture */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="relative overflow-hidden rounded-4xl shadow-card">
                <img
                  src={featureImage}
                  alt="A traditional meal served on a banana leaf"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent" />
                <p className="absolute bottom-5 left-6 font-display text-2xl font-medium text-white">
                  The banana leaf is the plate
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="section-label">
                <span className="section-label-line" />
                Local food culture
              </span>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-forest-950 sm:text-5xl">
                A district that eats by tradition
              </h2>
              <p className="mt-4 leading-relaxed text-forest-800/75">
                Food in Tiruvannamalai follows the rhythm of the temple and the seasons — tiffin at
                dawn after darshan, a full rice meal at noon, snack stalls as the evening cools, and
                a strangely festive dining scene at midnight on full-moon days.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {foodCultureNotes.map((note) => (
                  <div
                    key={note.title}
                    className="rounded-3xl bg-sand-50 p-5 ring-1 ring-forest-100 transition-colors hover:bg-forest-50"
                  >
                    <h3 className="font-display text-lg font-semibold text-forest-950">
                      {note.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-forest-800/70">{note.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-forest-950 py-14">
        <div className="container-x text-center">
          <SectionHeading
            align="center"
            label="Keep exploring"
            title="Plan your food trail with your trip"
            description="Building a day-by-day plan? Add a long lunch at a traditional mess, an evening snack run, and a hill café stop where the route allows."
            light
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/trip-planner" className={cn('btn-primary')}>
              Open the Trip Planner
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/destinations"
              className="btn-ghost-light"
            >
              <Star className="h-4 w-4" />
              Browse Destinations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
