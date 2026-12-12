import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Check, Compass, Mail } from 'lucide-react';
import Hero from '@/components/home/Hero';
import CategoryGrid from '@/components/home/CategoryGrid';
import DestinationGrid from '@/components/home/DestinationGrid';
import EventGrid from '@/components/home/EventGrid';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { categories } from '@/data/categories';
import { destinations } from '@/data/destinations';
import { events } from '@/data/events';

const stats = [
  { value: '14 km', label: 'Sacred hill circumambulation path' },
  { value: '1,000+', label: 'Years of living temple heritage' },
  { value: '8', label: 'Shrines along the girivalam route' },
  { value: '2', label: 'Hill ranges to explore' },
];

const featureCards = [
  {
    id: 'nature',
    label: 'Nature & Hills',
    title: 'Breathe in the hills and forests',
    description:
      'From the quiet viewpoints of the Jawadhu range to monsoon waterfalls and reservoir sunsets, the district rewards travellers who slow down and head outdoors.',
    image:
      'https://images.pexels.com/photos/35463580/pexels-photo-35463580.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'A waterfall in dense green forest',
    path: '/destinations',
  },
  {
    id: 'spiritual',
    label: 'Temples & Spirituality',
    title: 'Walk a landscape of faith',
    description:
      'A millennium of devotion lives in these stones — temple towers, cave shrines, ashrams and the full-moon walk around the sacred hill itself.',
    image:
      'https://images.pexels.com/photos/41531099/pexels-photo-41531099.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Temple gopuram under a clear sky',
    path: '/destinations',
  },
];

function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <section className="bg-sand-50 py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-4xl bg-forest-950 px-6 py-12 text-center shadow-lifted sm:px-12 sm:py-16">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-600 text-white">
              <Mail className="h-5 w-5" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-medium text-white sm:text-4xl">
              Postcards from the sacred hill
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/70 sm:text-base">
              Seasonal travel ideas, festival reminders and hidden corners of the district — a short
              letter, a few times a year.
            </p>
            {subscribed ? (
              <p className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-emerald2-500/15 px-5 py-3 text-sm font-medium text-emerald2-200 ring-1 ring-emerald2-400/30">
                <Check className="h-4 w-4" />
                You're on the list. See you at the next full moon.
              </p>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="w-full min-w-0 rounded-full border-0 bg-white/10 px-5 py-3 text-sm text-white ring-1 ring-white/20 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald2-400"
                />
                <button type="submit" className="btn-primary shrink-0">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MapPreview() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <SectionHeading
          align="center"
          label="District Map"
          title="See the whole district at a glance"
          description="Temples, hills, waterfalls and food stops plotted on one map — so you can plan routes before you arrive."
        />
        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-4xl shadow-card ring-1 ring-forest-100">
            <div className="flex h-64 items-center justify-center bg-forest-50 sm:h-80 lg:h-96">
              <div className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  <Compass className="h-7 w-7" />
                </span>
                <p className="mt-4 font-display text-xl font-semibold text-forest-900">
                  Interactive map coming soon
                </p>
                <p className="mt-1 text-sm text-forest-800/60">
                  A district-wide map with every stop will live here.
                </p>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-white/95 to-transparent p-6">
              <Link to="/explore-map" className="btn-primary">
                Explore District Map
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const inspirationY = useTransform(scrollY, [0, 1200], [0, reducedMotion ? 0 : 80]);
  const editorialY = useTransform(scrollY, [0, 1600], [0, reducedMotion ? 0 : -60]);

  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="border-b border-forest-100 bg-white">
        <div className="container-x grid grid-cols-2 gap-8 py-12 sm:py-14 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="text-center lg:text-left">
              <p className="font-display text-3xl font-semibold text-forest-700 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-forest-800/60">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quick categories */}
      <section className="bg-sand-50 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            label="Browse by Interest"
            title="What kind of traveller are you?"
            description="Eight ways into the district — pick a mood and start exploring."
          />
          <div className="mt-12">
            <CategoryGrid categories={categories} />
          </div>
        </div>
      </section>

      {/* Popular destinations */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              label="Popular Destinations"
              title="The places travellers come for"
              description="A first visit to the district usually begins with these six."
            />
            <Link to="/destinations" className="btn-secondary shrink-0">
              View all destinations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12">
            <DestinationGrid destinations={destinations} />
          </div>
        </div>
      </section>

      {/* Discover the district — editorial */}
      <section className="overflow-hidden bg-sand-50 py-20 sm:py-24">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative">
                <motion.img
                  src="https://images.pexels.com/photos/26524727/pexels-photo-26524727.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Tiruvannamalai town surrounded by lush greenery"
                  loading="lazy"
                  style={reducedMotion ? undefined : { y: editorialY }}
                  className="aspect-[4/3] w-full rounded-4xl object-cover shadow-card"
                />
                <img
                  src="https://images.pexels.com/photos/40053007/pexels-photo-40053007.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt="Two hikers on a rocky mountain path"
                  loading="lazy"
                  className="absolute -bottom-8 -right-4 hidden w-52 rounded-3xl object-cover shadow-lifted ring-4 ring-sand-50 sm:block lg:w-64"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <SectionHeading
                label="Discover the District"
                title="One district, many journeys"
              />
              <div className="mt-5 space-y-4 text-forest-800/75 sm:text-lg">
                <p>
                  Tiruvannamalai is far more than its famous temple town. In a single day you can
                  stand beneath a thousand-year-old gopuram at dawn, walk forest trails to a hilltop
                  cave by noon, and watch the sun slip behind a reservoir by evening.
                </p>
                <p>
                  To the north, the Jawadhu Hills rise into tribal villages, jackfruit orchards and
                  viewpoints above the clouds. To the east lie rock-cut cave shrines and countryside
                  temples. Around it all, paddy fields, village ponds and quiet roads made for slow
                  travel.
                </p>
                <p>
                  Whether you come as a pilgrim, a trekker, a photographer or a family on a weekend
                  out, the district holds a journey shaped to you.
                </p>
              </div>
              <Link to="/travel-guide" className="btn-primary mt-8">
                Read the Travel Guide
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Nature & spirituality feature sections */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x space-y-8 lg:space-y-12">
          <SectionHeading
            align="center"
            label="Two Worlds, One District"
            title="Nature and spirituality, side by side"
          />
          {featureCards.map((card, i) => (
            <Reveal key={card.id}>
              <div
                className={`grid overflow-hidden rounded-4xl bg-forest-950 shadow-card lg:grid-cols-2 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="group relative min-h-64 overflow-hidden sm:min-h-80 lg:min-h-[26rem]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                  <span className="section-label text-emerald2-300">{card.label}</span>
                  <h3 className="mt-3 font-display text-3xl font-medium text-white sm:text-4xl">
                    {card.title}
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-white/70">{card.description}</p>
                  <Link to={card.path} className="btn-ghost-light mt-8 self-start">
                    Start exploring
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Map preview */}
      <MapPreview />

      {/* Travel inspiration */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <motion.img
          src="https://images.pexels.com/photos/3987104/pexels-photo-3987104.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="A lone traveller on a long open road under a vast sky"
          loading="lazy"
          style={reducedMotion ? undefined : { y: inspirationY }}
          className="absolute inset-0 h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-forest-950/60" />
        <div className="container-x relative">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="section-label justify-center text-emerald2-300">
                Travel Inspiration
              </span>
              <h2 className="mt-4 font-display text-3xl font-medium text-white sm:text-5xl">
                "The mountain is said to still the mind that walks around it."
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-white/75">
                Some journeys are measured in kilometres. This one is measured in silences — a road,
                a hill and whatever you carry with you.
              </p>
              <Link to="/gallery" className="btn-primary mt-9">
                View the Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Events & festivals */}
      <section className="bg-sand-50 py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              label="Events & Festivals"
              title="Time your visit with a celebration"
              description="Dates for lunar-calendar festivals vary year to year — always confirm before travelling."
            />
            <Link to="/events" className="btn-secondary shrink-0">
              All events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12">
            <EventGrid events={events} />
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </>
  );
}
