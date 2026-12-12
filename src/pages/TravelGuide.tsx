import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bus,
  Car,
  Clock,
  Footprints,
  Landmark,
  Leaf,
  Lightbulb,
  Moon,
  Mountain,
  ShieldCheck,
  Sun,
  Train,
  Wallet,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { destinations } from '@/data/destinations';
import { cn } from '@/lib/utils';

const heroImage =
  'https://images.pexels.com/photos/26524727/pexels-photo-26524727.jpeg?auto=compress&cs=tinysrgb&w=1600';

const seasons = [
  {
    icon: Sun,
    title: 'Winter months',
    body: 'The most comfortable season for walking the girivalam path, climbing hills and spending full days outdoors. Mornings and evenings are pleasant; carry a light layer for hill areas.',
    tag: 'Best overall',
  },
  {
    icon: Leaf,
    title: 'After the monsoon',
    body: 'The district turns its greenest, waterfalls and reservoirs fill, and the Jawadhu forests come alive. Some forest tracks stay slippery and streams run high.',
    tag: 'Best for nature',
  },
  {
    icon: Clock,
    title: 'Summer',
    body: 'Days run hot, especially on exposed hill climbs and granite sites. Plan early-morning outings, long lunches and temple visits in the cooler hours.',
    tag: 'Plan around the heat',
  },
  {
    icon: Moon,
    title: 'Full-moon nights',
    body: 'Girivalam nights transform the town — the 14 km path fills with pilgrims, lamps and stalls. Atmospheric, but rooms book out well in advance.',
    tag: 'Book stays early',
  },
] as const;

const gettingAround = [
  {
    icon: Car,
    title: 'By road',
    body: 'The district is well connected by national and state highways, with frequent bus services from Chennai, Bengaluru and nearby towns. A car gives the most freedom for countryside loops like Padavedu.',
  },
  {
    icon: Train,
    title: 'By rail',
    body: 'Tiruvannamalai has a railway station on the district network with connections to major junctions in the region. Check current timetables when planning — schedules change.',
  },
  {
    icon: Bus,
    title: 'Local buses',
    body: 'Town buses and autos cover the temple town, and long-distance buses link Polur, Arani, Chengam and Vandavasi. Frequencies thin out in the evenings and to interior spots.',
  },
  {
    icon: Footprints,
    title: 'On foot',
    body: 'The temple town itself is compact and walkable, and the girivalam path is designed to be walked. Keep footwear easy to remove for temple entries along the way.',
  },
] as const;

const etiquette = [
  'Dress modestly — covered shoulders and knees are the safe default at every temple.',
  'Remove footwear where indicated; stalls outside shrines keep them for a small charge.',
  'Photography is often restricted inside inner shrines. Look for signage, or ask.',
  'Keep your voice low in meditation halls and ashram spaces; phones on silent.',
  'At hill and forest shrines, stay on marked paths and carry back what you carry in.',
  'Ask before photographing people, village homes or rituals up close.',
];

const practicalTips = destinations
  .flatMap((d) => d.travelTips.slice(0, 1).map((tip) => ({ tip, name: d.name, slug: d.slug })))
  .slice(0, 6);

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
            Know Before You Go
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Practical guidance for a smooth, respectful and memorable visit to Tiruvannamalai
            district.
          </p>
        </div>
      </section>

      {/* Seasons */}
      <section className="bg-sand-50 py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="When to visit"
              title="Every season has its own district"
              description="There is no single best time — it depends on what you are coming for. Here is how the year shapes up."
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {seasons.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-600 text-white">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="mt-4 w-fit rounded-full bg-emerald2-50 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-emerald2-800">
                    {s.tag}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-forest-950">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-800/70">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Getting there & around */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Getting there & around"
              title="Reaching the district, and moving within it"
              description="Road, rail and local transport — plus the most underrated option here: walking."
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {gettingAround.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.06}>
                <div className="flex h-full items-start gap-4 rounded-3xl bg-sand-50 p-6 ring-1 ring-forest-100">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald2-600 text-white">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-forest-950">{g.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-forest-800/70">{g.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-6 rounded-3xl bg-emerald2-50 p-5 text-sm leading-relaxed text-forest-800/80 ring-1 ring-emerald2-100">
              Timetables, frequencies and fares change often, so we don't publish specific schedules
              or prices. Confirm current connections and rates from official sources when you
              finalise your plan.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Etiquette */}
      <section className="bg-forest-950 py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              light
              label="Temple etiquette"
              title="A few customs worth knowing"
              description="These small courtesies open doors — and smiles — across every shrine, ashram and village temple in the district."
            />
          </Reveal>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
            {etiquette.map((rule, i) => (
              <Reveal key={rule} delay={i * 0.05}>
                <li className="flex h-full items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-emerald2-300" />
                  <span className="text-sm leading-relaxed text-white/85">{rule}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Tips from destinations */}
      <section className="bg-sand-50 py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="From our destination guides"
              title="One practical tip per place"
              description="The single most useful thing to know for each major stop, straight from its guide page."
            />
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {practicalTips.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 0.06}>
                <Link
                  to={`/destinations/${t.slug}`}
                  className="group flex h-full items-start gap-3 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                    <Lightbulb className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-forest-950 group-hover:text-forest-700">
                      {t.name}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-forest-800/70">
                      {t.tip}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Safety + closing */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-4xl bg-white p-7 shadow-card ring-1 ring-forest-100 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-600 text-white">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-forest-950">
                Safety & comfort
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-forest-800/75">
                <li className="flex gap-2">
                  <Mountain className="mt-0.5 h-4 w-4 shrink-0 text-emerald2-600" />
                  Hill climbs and forest trails need sturdy footwear, water and daylight hours —
                  save night walks for guided or well-lit routes.
                </li>
                <li className="flex gap-2">
                  <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-emerald2-600" />
                  Carry cash for village tea stalls, footwear stands and interior stops where card
                  payment is not accepted.
                </li>
                <li className="flex gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald2-600" />
                  Mobile coverage fades in the Jawadhu interior. Tell someone your route before
                  remote drives or treks.
                </li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className={cn('flex h-full flex-col justify-between rounded-4xl bg-forest-950 p-7 text-white sm:p-8')}>
              <div>
                <h2 className="font-display text-2xl font-semibold">Ready to explore?</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Twelve destinations, four festivals and an interactive district map — all waiting
                  in the rest of the guide.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/destinations" className="btn-primary">
                  Browse Destinations
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/explore-map"
                  className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
                >
                  Open the Map
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
