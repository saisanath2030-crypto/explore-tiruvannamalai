import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bus,
  Car,
  Check,
  ChevronDown,
  Clock,
  Compass,
  CarFront,
  Footprints,
  Landmark,
  MapPin,
  Mountain,
  Plane,
  Recycle,
  ShieldCheck,
  Sun,
  Train,
  Users,
  Wallet,
  Waypoints,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { mapDestinations, googleMapsUrl } from '@/data/mapLocations';
import { cn } from '@/lib/utils';

const heroImage =
  'https://images.pexels.com/photos/26524727/pexels-photo-26524727.jpeg?auto=compress&cs=tinysrgb&w=1600';

/* ---------------- Data ---------------- */

const reach = [
  {
    icon: Bus,
    image:
      'https://images.pexels.com/photos/29578174/pexels-photo-29578174.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Vibrant Indian buses parked on a city street',
    title: 'By bus',
    body: 'The district is served by frequent government and private bus services linking Tiruvannamalai town with Chennai, Bengaluru, Vellore and surrounding district towns. The central bus stand is a short distance from the temple.',
  },
  {
    icon: Train,
    image:
      'https://images.pexels.com/photos/29528961/pexels-photo-29528961.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'An Indian Railways passenger train passing through countryside',
    title: 'By train',
    body: 'Tiruvannamalai has its own railway station with connections across the region, and stations at Arani and Polur serve the eastern belt. Check current timetables closer to your travel date.',
  },
  {
    icon: Car,
    image:
      'https://images.pexels.com/photos/13380581/pexels-photo-13380581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A car navigating a winding road through green hills',
    title: 'By road',
    body: 'National and state highways make the district an easy drive from Chennai and Bengaluru. Roads into the Jawadhu Hills wind through forest country — unhurried driving rewards you here.',
  },
  {
    icon: Plane,
    image:
      'https://images.pexels.com/photos/16108899/pexels-photo-16108899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Airliners taxiing on a sunny airport runway',
    title: 'By air',
    body: 'The district has no airport of its own. Travellers typically fly into a major nearby city and continue by road or rail — confirm current airport options and transfer choices when planning.',
  },
];

const localTransport = [
  {
    icon: Bus,
    title: 'Local buses',
    body: 'Town and mofussil buses connect the temple town with Polur, Arani, Chengam and Vandavasi at low cost. Services thin out towards evening and into the interior — plan return legs in advance.',
  },
  {
    icon: CarFront,
    title: 'Auto-rickshaws',
    body: 'Autos are the easiest way around town, especially between the bus stand, temple and girivalam road. Agree the fare or insist on the meter before setting off — it is a normal local practice.',
  },
  {
    icon: Car,
    title: 'Taxis and cabs',
    body: 'Taxi stands and app-based cabs serve the town; full-day hires are the practical option for Sathanur, Padavedu or a Jawadhu circuit, where public transport is sparse.',
  },
  {
    icon: Mountain,
    title: 'Private vehicles',
    body: 'A car or bike gives the most freedom for countryside loops and hill roads. Fuel up before leaving highway towns, and note mobile coverage fades in the hill interior.',
  },
  {
    icon: Footprints,
    title: 'Walking and cycling',
    body: 'The temple town is compact and the girivalam path is made for walking. Early mornings suit both walks and cycle runs through the countryside loops.',
  },
];

const travelInfo = [
  {
    icon: Sun,
    title: 'Best time to visit',
    body: 'Winter months bring the most comfortable walking and sightseeing weather; the post-monsoon weeks turn the district green and fill the falls. Summer favours early-morning plans only.',
    tag: 'Seasons',
  },
  {
    icon: Clock,
    title: 'Weather guidance',
    body: 'Days can be hot and the sun sharp at temple sites and hilltops — hats, water and sunscreen are essentials. Hill areas cool down noticeably in the evenings.',
    tag: 'Seasons',
  },
  {
    icon: Users,
    title: 'Family travel',
    body: 'Sathanur Dam park, temple courtyards and homestays make easy family days. Save steep climbs and forest treks for older children; carry snacks for the interior drives.',
    tag: 'Travel styles',
  },
  {
    icon: Compass,
    title: 'Solo travel',
    body: 'The town is used to independent travellers, and quiet sites like the cave temples and Thirumalai suit solo wandering. Share trek plans with your stay before remote walks.',
    tag: 'Travel styles',
  },
  {
    icon: Landmark,
    title: 'Spiritual tourism',
    body: 'Time your visit around full-moon girivalam or festival seasons for the district at its most intense. Modest dress and quiet conduct open every shrine and ashram.',
    tag: 'Travel styles',
  },
  {
    icon: Mountain,
    title: 'Nature and hill travel',
    body: 'Jawadhu mornings, Parvathamalai summits and reservoir sunsets reward early starts. Forest tracks need a vehicle with clearance and daylight hours.',
    tag: 'Travel styles',
  },
  {
    icon: Recycle,
    title: 'Responsible tourism',
    body: 'Carry back what you carry in, refuse single-use plastic where you can, and choose village vendors over packaged stops — your spend stays in the district.',
    tag: 'Responsibility',
  },
];

const travelTips = [
  { icon: Compass, title: 'Plan your journey', body: 'Group nearby destinations into single days — the district is bigger than it looks, and hill drives are slower than maps suggest.' },
  { icon: Landmark, title: 'Respect local customs', body: 'Dress modestly, remove footwear where indicated, and ask before photographing rituals or village life.' },
  { icon: Recycle, title: 'Keep the environment clean', body: 'Waterfalls, reservoirs and hill paths stay beautiful only if visitors carry their waste back out with them.' },
  { icon: ShieldCheck, title: 'Follow visitor guidelines', body: 'Dam areas, forest trails and temple sanctums each have their own rules — posted signs and caretakers know best.' },
  { icon: Check, title: 'Check local conditions', body: 'Waterfalls run seasonal, hill tracks close after heavy rain, and festival crowds change everything. Ask locally a day ahead.' },
  { icon: Wallet, title: 'Carry the essentials', body: 'Cash for small vendors, drinking water, sturdy footwear, a hat, and a torch for pre-dawn climbs or late girivalam walks.' },
];

const faqs = [
  {
    q: 'How do I reach Tiruvannamalai?',
    a: 'Most visitors arrive by bus or train, with good highway connections from Chennai and Bengaluru for those driving. The district has no airport — travellers typically fly into a major nearby city and continue by road or rail. We do not publish specific timetables or fares, as they change frequently; confirm current schedules when booking.',
  },
  {
    q: 'What are the most popular areas to visit?',
    a: 'The temple town anchors every visit — Arunachaleswarar Temple, the girivalam path and the ashrams. Beyond it, the Jawadhu Hills for cool forests, Sathanur Dam for evening waters, Thirumalai Jain temple and Mamandur caves for heritage, and Parvathamalai for the district’s most rewarding climb. All twelve destinations have their own guide pages.',
  },
  {
    q: 'How many days should I plan?',
    a: 'Two days comfortably cover the temple town and one or two excursions. Add a third for the hill circuit — Jawadhu, Parvathamalai or a Sathanur–Kuppanatham loop — since drives into the interior are unhurried rather than fast.',
  },
  {
    q: 'How do I get around locally?',
    a: 'Autos and cabs cover the town itself. For destinations further out, local buses run between the bigger towns but thin out in the evenings, so a hired taxi or private vehicle is the practical choice for countryside and hill circuits.',
  },
  {
    q: 'Is it a good destination for families?',
    a: 'Yes — the dam park, temple courtyards and homestays suit family trips well. Save the steep treks (like Parvathamalai) and remote forest drives for groups with older children, and plan around the midday heat.',
  },
  {
    q: 'What about nature and hill travel?',
    a: 'The Jawadhu Hills, Beemanmadavu Falls and the district’s reservoirs are the highlights, best soon after the monsoon. Carry water and cash, keep to marked paths, and check locally that streams and falls are running before you set out.',
  },
];

/* ---------------- Section components ---------------- */

export default function TravelGuide() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src={heroImage}
          alt="Aerial view of Tiruvannamalai surrounded by greenery"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-14 pt-32 sm:pb-16 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <ArrowRight className="h-4 w-4 text-white/50" />
            <span aria-current="page" className="font-medium text-emerald2-200">
              Travel Guide
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            Your Complete Travel Guide
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Everything you need to explore Tiruvannamalai with confidence.
          </p>
        </div>
      </section>

      <HowToReach />
      <LocalTransport />
      <TravelInformation />
      <LocationExplorer />
      <TravelTips />
      <Faq />
    </>
  );
}

function HowToReach() {
  return (
    <section className="bg-sand-50 py-12 sm:py-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            label="Getting here"
            title="How to reach Tiruvannamalai"
            description="Four ways to arrive — and none of the details we can't verify. Confirm current timetables and fares from official sources when you book."
          />
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {reach.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={r.image}
                    alt={r.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/90 text-forest-800 shadow-soft backdrop-blur-sm">
                    <r.icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-semibold text-forest-950">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-800/70">{r.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocalTransport() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            label="Getting around"
            title="Local transportation"
            description="From shared buses to unhurried walks — how to move within the district once you've arrived."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {localTransport.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.05}>
              <div className="flex h-full items-start gap-4 rounded-3xl bg-sand-50 p-5 ring-1 ring-forest-100 transition-colors duration-300 hover:bg-forest-50">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald2-600 text-white">
                  <t.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-forest-950">{t.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-forest-800/70">{t.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-6 rounded-3xl bg-emerald2-50 p-5 text-sm leading-relaxed text-forest-800/80 ring-1 ring-emerald2-100">
            Fares, route numbers and schedules change often, so none are published here — agree
            autos and cab rates before you ride, and confirm bus timings at the stand on the day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function TravelInformation() {
  const groups = Array.from(new Set(travelInfo.map((t) => t.tag)));
  return (
    <section className="bg-forest-950 py-12 sm:py-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            align="center"
            light
            label="Good to know"
            title="Travel information by traveller and season"
            description="The same district reads differently depending on when you come and who you come with."
          />
        </Reveal>
        <div className="mt-10 space-y-10">
          {groups.map((group) => (
            <div key={group}>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald2-300">
                {group}
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {travelInfo
                  .filter((t) => t.tag === group)
                  .map((t, i) => (
                    <Reveal key={t.title} delay={i * 0.05}>
                      <div className="flex h-full flex-col rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10">
                        <t.icon className="h-6 w-6 text-emerald2-300" />
                        <h3 className="mt-3 font-display text-lg font-semibold text-white">
                          {t.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/70">{t.body}</p>
                      </div>
                    </Reveal>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationExplorer() {
  const [selected, setSelected] = useState<string[]>([]);
  const destinationsList = useMemo(
    () => mapDestinations.map((m) => ({ ...m, slugKey: m.slug })),
    []
  );

  const toggle = (slug: string) => {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug].slice(0, 4)
    );
  };

  const chosen = selected
    .map((slug) => mapDestinations.find((m) => m.slug === slug))
    .filter((d): d is NonNullable<typeof d> => !!d);
  const mapped = chosen.filter((d) => d.coordinates);
  const unmapped = chosen.filter((d) => !d.coordinates);

  return (
    <section className="bg-sand-50 py-12 sm:py-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            label="Distance & location explorer"
            title="Pick destinations, see what we can verify"
            description="Select up to four places to compare. Map links and locations appear only where coordinates are verified — we never publish estimated distances or guessed routes."
          />
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-5">
          {/* Selection list */}
          <Reveal className="lg:col-span-2">
            <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-600">
                Choose destinations
              </p>
              <div className="mt-4 max-h-96 space-y-2 overflow-y-auto pr-1">
                {destinationsList.map((d) => {
                  const active = selected.includes(d.slug);
                  return (
                    <button
                      key={d.slug}
                      type="button"
                      onClick={() => toggle(d.slug)}
                      aria-pressed={active}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-2xl p-2.5 text-left ring-1 transition-all duration-200',
                        active
                          ? 'bg-forest-50 ring-forest-300'
                          : 'bg-sand-50 ring-forest-100 hover:bg-forest-50'
                      )}
                    >
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-sm font-semibold ${
                            active ? 'text-forest-900' : 'text-forest-950'
                          }`}
                        >
                          {d.name}
                        </span>
                        <span className="block text-xs text-forest-600">
                          {d.category} · {d.area}
                        </span>
                      </span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          active ? 'bg-forest-600 text-white' : 'bg-sand-100 text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
              {selected.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  className="mt-4 text-sm font-medium text-rose-600 underline"
                >
                  Clear selection
                </button>
              )}
            </div>
          </Reveal>

          {/* Result panel */}
          <Reveal delay={0.08} className="lg:col-span-3">
            <div className="rounded-4xl bg-white p-6 shadow-card ring-1 ring-forest-100 sm:p-7">
              {chosen.length === 0 ? (
                <div className="flex h-full min-h-56 flex-col items-center justify-center text-center">
                  <Waypoints className="h-10 w-10 text-forest-300" />
                  <p className="mt-3 font-display text-xl font-semibold text-forest-950">
                    Nothing selected yet
                  </p>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-forest-800/60">
                    Pick destinations on the left to see their verified location information side
                    by side.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {mapped.map((d) => (
                    <div
                      key={d.slug}
                      className="flex flex-col gap-3 rounded-3xl bg-sand-50 p-4 ring-1 ring-forest-100 sm:flex-row sm:items-center"
                    >
                      <img
                        src={d.image}
                        alt={d.imageAlt}
                        loading="lazy"
                        className="h-20 w-full rounded-2xl object-cover sm:w-28"
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/destinations/${d.slug}`}
                          className="font-display text-lg font-semibold text-forest-950 hover:text-forest-700"
                        >
                          {d.name}
                        </Link>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-forest-600">
                          <MapPin className="h-3 w-3 text-emerald2-600" />
                          {d.area}
                        </p>
                      </div>
                      <a
                        href={googleMapsUrl(d.coordinates!)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary shrink-0 self-start text-sm sm:self-center"
                      >
                        Open map
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                  {unmapped.map((d) => (
                    <div
                      key={d.slug}
                      className="flex flex-col gap-3 rounded-3xl bg-sand-50 p-4 ring-1 ring-forest-100 sm:flex-row sm:items-center"
                    >
                      <img
                        src={d.image}
                        alt={d.imageAlt}
                        loading="lazy"
                        className="h-20 w-full rounded-2xl object-cover sm:w-28"
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/destinations/${d.slug}`}
                          className="font-display text-lg font-semibold text-forest-950 hover:text-forest-700"
                        >
                          {d.name}
                        </Link>
                        <p className="mt-1 text-xs italic text-forest-800/55">
                          Map point not available yet — location details await verification.
                        </p>
                      </div>
                      <Link
                        to={`/destinations/${d.slug}`}
                        className="btn-secondary shrink-0 self-start text-sm sm:self-center"
                      >
                        View guide
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  ))}
                  <p className="text-xs leading-relaxed text-forest-800/60">
                    Distances between destinations and travel times are not shown because verified
                    route data is not available. Open each map link to compare locations yourself.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TravelTips() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            label="Travel tips"
            title="Six habits of a happy traveller"
            description="Learned the long way across many trips through the district."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {travelTips.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.05}>
              <div className="flex h-full items-start gap-4 rounded-3xl bg-sand-50 p-5 ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-600 text-white">
                  <t.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-forest-950">{t.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-forest-800/70">{t.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-sand-50 py-12 sm:py-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            align="center"
            label="FAQ"
            title="Frequently asked questions"
            description="Short, honest answers — without invented schedules or figures."
          />
        </Reveal>
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div
                  className={cn(
                    'overflow-hidden rounded-3xl bg-white ring-1 transition-shadow duration-300',
                    isOpen ? 'shadow-card ring-forest-200' : 'shadow-soft ring-forest-100'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-forest-950">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-forest-600 transition-transform duration-300',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-forest-800/75">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
