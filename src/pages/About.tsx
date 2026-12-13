import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Compass,
  Heart,
  Landmark,
  Leaf,
  Mail,
  MapPin,
  Mountain,
  Recycle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
  Waypoints,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const heroImage =
  'https://images.pexels.com/photos/1076081/pexels-photo-1076081.jpeg?auto=compress&cs=tinysrgb&w=1600';

const storyImage =
  'https://images.pexels.com/photos/15495236/pexels-photo-15495236.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200';

const exploreCards = [
  {
    icon: Landmark,
    title: 'Spiritual Destinations',
    body: 'The great temple, the sacred hill, ashrams and village shrines — the district’s spiritual heart.',
    to: '/destinations',
  },
  {
    icon: Mountain,
    title: 'Nature & Hills',
    body: 'Jawadhu forests, seasonal waterfalls, reservoir sunsets and summit climbs across the Eastern Ghats.',
    to: '/destinations',
  },
  {
    icon: Sparkles,
    title: 'Heritage & Culture',
    body: 'Pallava cave shrines, Jain heritage, silk-weaving towns and a living calendar of festivals.',
    to: '/events',
  },
  {
    icon: UtensilsCrossed,
    title: 'Food & Local Experiences',
    body: 'Banana-leaf meals, dawn tiffin rooms, evening snack streets and hill-honey tea.',
    to: '/food-restaurants',
  },
  {
    icon: Heart,
    title: 'Hotels & Accommodation',
    body: 'Sample stays across every style — temples-side lodges, hill resorts and heritage homestays.',
    to: '/hotels-food',
  },
  {
    icon: Compass,
    title: 'Travel Information',
    body: 'Reaching the district, getting around, etiquette, seasons and practical know-before-you-go advice.',
    to: '/travel-guide',
  },
];

const whyPoints = [
  {
    icon: MapPin,
    title: 'District-wide discovery',
    body: 'Twelve destination guides spanning the whole district — not just the temple town.',
  },
  {
    icon: Waypoints,
    title: 'Easy navigation',
    body: 'Clear routes between guides, the interactive map, filters and a working search.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-friendly',
    body: 'Built mobile-first: fast pages, responsive grids and touch-friendly controls.',
  },
  {
    icon: Compass,
    title: 'Useful travel information',
    body: 'Seasons, transport, etiquette and tips — honest about what is verified.',
  },
  {
    icon: Landmark,
    title: 'Culture and heritage',
    body: 'Festivals, crafts and living traditions presented with context and respect.',
  },
];

const responsiblePoints = [
  {
    icon: Landmark,
    title: 'Respect temples and traditions',
    body: 'Dress modestly, follow queue systems, keep noise low in sanctums, and ask before photographing rituals.',
  },
  {
    icon: Recycle,
    title: 'Keep natural places clean',
    body: 'Waterfalls, reservoirs and hill paths stay beautiful only when visitors carry their waste back out.',
  },
  {
    icon: Leaf,
    title: 'Protect wildlife and nature',
    body: 'Stay on marked forest trails, keep distance from wildlife, and avoid loudspeakers and litter in forest areas.',
  },
  {
    icon: Heart,
    title: 'Support local communities',
    body: 'Choose village tea stalls, local guides and craft sellers — visitor spending that stays in the district.',
  },
  {
    icon: ShieldCheck,
    title: 'Travel responsibly',
    body: 'Check conditions before remote drives, respect safety signs around dams and climbs, and share trek plans.',
  },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-950">
        <img
          src={heroImage}
          alt="Walkers on a forest path at golden hour"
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
              About Us
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            About Explore Tiruvannamalai
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            Discover the stories, culture, spirituality and natural beauty of Tiruvannamalai.
          </p>
        </div>
      </section>

      {/* Our story */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="section-label">
              <span className="section-label-line" />
              Our story
            </span>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-forest-950 sm:text-5xl">
              A district that deserved better than a checklist
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-forest-800/75">
              <p>
                Explore Tiruvannamalai is a travel guide built around one idea: the district is far
                more than its famous temple town. Beyond the gopurams lie hill forests, hidden
                waterfalls, cave shrines, silk-weaving streets and reservoir sunsets that most
                itineraries never mention.
              </p>
              <p>
                This platform was created to change that — to give travellers a single, honest
                guide to the entire district. Every destination gets its own page with photos,
                context and practical guidance; festivals, food culture and travel logistics get
                sections of their own.
              </p>
              <p>
                We hold ourselves to a simple rule: never publish a fact we cannot stand behind.
                Where details are still being verified — a fee, a timing, a map point — the page
                says so plainly instead of guessing. The guide grows as verification continues.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-4xl shadow-card">
              <img
                src={storyImage}
                alt="Visitors meditating at an ashram hall"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-6 pt-16">
                <p className="font-display text-xl font-medium text-white">
                  Made for travellers who like to linger
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-sand-50 py-12 sm:py-16">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-4xl bg-white p-7 shadow-card ring-1 ring-forest-100 sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-600 text-white">
                <Compass className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold text-forest-950">
                Our Mission
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-forest-800/75">
                {[
                  'Promote tourism across the whole of Tiruvannamalai district, not just its famous centre.',
                  'Help visitors discover lesser-known destinations alongside the landmarks.',
                  'Showcase Tamil culture and heritage with context and respect.',
                  'Make travel information easy to explore, with clear guides and honest labelling.',
                  'Support awareness of local tourism and the small businesses that serve it.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald2-100 text-emerald2-800">
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-4xl bg-forest-950 p-7 text-white sm:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald2-500 text-forest-950">
                <Sparkles className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold">Our Vision</h2>
              <p className="mt-5 leading-relaxed text-white/80">
                We imagine Tiruvannamalai as one of Tamil Nadu’s most discoverable and
                visitor-friendly districts — where a first-time traveller can plan a confident,
                respectful journey entirely from reliable, well-organised information.
              </p>
              <p className="mt-4 leading-relaxed text-white/80">
                And we believe that growth in visitors should protect what makes the district
                special: its living traditions, its quiet hills and its village economies. A
                destination loved well is a destination that lasts.
              </p>
              <Link
                to="/travel-guide"
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-6 py-3 pt-3 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
              >
                Read the travel guide
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What you can explore */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              label="Start anywhere"
              title="What you can explore"
              description="Six doors into the district — each leading to a fully built section of this guide."
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {exploreCards.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 0.06}>
                <Link
                  to={c.to}
                  className="group flex h-full flex-col rounded-3xl bg-sand-50 p-6 ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:bg-forest-50 hover:shadow-card"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-600 text-white transition-transform duration-300 group-hover:scale-110">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-forest-950">
                    {c.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-800/70">{c.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700">
                    Explore
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why this guide */}
      <section className="bg-sand-50 py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              label="Why Explore Tiruvannamalai"
              title="Built to be genuinely useful"
              description="What sets this guide apart from a search results page."
            />
          </Reveal>
          <div className="mx-auto mt-8 max-w-4xl space-y-3">
            {whyPoints.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.05}>
                <div className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:translate-x-1 hover:shadow-card">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald2-600 text-white">
                    <w.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-forest-950">{w.title}</h3>
                  <p className="ml-auto hidden max-w-sm text-right text-sm leading-relaxed text-forest-800/65 sm:block">
                    {w.body}
                  </p>
                  <p className="sr-only sm:hidden">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Responsible tourism */}
      <section className="bg-forest-950 py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              light
              label="Responsible tourism"
              title="Travel that gives back"
              description="Five habits that keep the district welcoming, clean and whole — for the communities who call it home and the travellers who come after you."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {responsiblePoints.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 0.05}>
                <div className="h-full rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10">
                  <r.icon className="h-6 w-6 text-emerald2-300" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{r.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.15}>
              <div className="flex h-full flex-col justify-center rounded-3xl bg-emerald2-500/10 p-6 ring-1 ring-emerald2-300/30">
                <Camera className="h-6 w-6 text-emerald2-300" />
                <p className="mt-3 font-display text-lg font-semibold text-white">
                  Photograph with care
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  Ask before photographing people, homes and rituals — most say yes, and the asking
                  builds the memory.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact note + CTA */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              label="Your Journey Starts Here"
              title="The district is waiting"
              description="Start with the destination guides or trace your own route on the interactive district map."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/destinations" className="btn-primary px-8 py-4 text-base">
                Explore Destinations
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/explore-map" className="btn-secondary px-8 py-4 text-base">
                <MapPin className="h-5 w-5" />
                View District Map
              </Link>
            </div>
            <p className="mx-auto mt-10 flex max-w-md items-start justify-center gap-2 text-center text-xs leading-relaxed text-forest-800/55">
              <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              General contact details are being set up and will appear here once verified — we
              don't publish placeholder addresses.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
