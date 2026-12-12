import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Compass,
  Heart,
  Landmark,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const heroImage =
  'https://images.pexels.com/photos/1076081/pexels-photo-1076081.jpeg?auto=compress&cs=tinysrgb&w=1600';

const values = [
  {
    icon: ShieldCheck,
    title: 'Verified information first',
    body: 'We never publish a fee, timing, phone number or map point we cannot stand behind. Where facts are not yet confirmed, the page says so plainly instead of guessing.',
  },
  {
    icon: Landmark,
    title: 'Respect for place and tradition',
    body: 'Tiruvannamalai is a living spiritual landscape, not a backdrop. Our guides encourage the customs that keep temples, ashrams and hill shrines welcoming for everyone.',
  },
  {
    icon: Camera,
    title: 'Honest imagery',
    body: 'Photography on this site uses licensed stock imagery to illustrate the district until our own verified photo collection is ready. Listings marked "sample" are demonstrations, clearly labelled.',
  },
  {
    icon: Compass,
    title: 'Made for slow travel',
    body: 'We favour unhurried itineraries — long lunches, village loops, full-moon walks — over checklist tourism. The district rewards travellers who linger.',
  },
];

const stats = [
  { value: '12', label: 'Destination guides' },
  { value: '10', label: 'Places on the district map' },
  { value: '4', label: 'Festival features' },
  { value: '8', label: 'Sample stays, 8 sample eateries' },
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
            The Story Behind This Guide
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            A small team with a deep affection for Tiruvannamalai district, building the guide we
            wished we had on our first visit.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="section-label">
              <span className="section-label-line" />
              Why we started
            </span>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-forest-950 sm:text-5xl">
              A district that deserved better than a checklist
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-forest-800/75">
              <p>
                Most travel content about Tiruvannamalai stops at the big temple and a list of
                hotels. But the district is a whole landscape of experience: the girivalam path at
                first light, the cool forests of the Jawadhus, the evening gold on Sathanur's water,
                and lanes where silk weavers and sweet makers still run family trades.
              </p>
              <p>
                Explore Tiruvannamalai began as our own trip notes — where the falls actually run,
                which climbs deserve the effort, what a first-time visitor should know about temple
                custom. We are shaping those notes into a guide that is honest about what is
                verified and what is still being confirmed.
              </p>
              <p>
                This site is a living project. Sample listings stand in for real stays and eateries
                until we can verify them properly — and every guide page grows as we check new
                facts on the ground.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-4xl bg-sand-50 p-6 text-center ring-1 ring-forest-100"
                >
                  <p className="font-display text-5xl font-medium text-forest-700">{s.value}</p>
                  <p className="mt-1 text-sm text-forest-800/65">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-3xl bg-emerald2-50 p-5 ring-1 ring-emerald2-100">
              <MapPin className="h-8 w-8 shrink-0 text-emerald2-700" />
              <p className="text-sm leading-relaxed text-forest-800/80">
                Focused on one district, on purpose: Tiruvannamalai, Tamil Nadu — its temple town,
                hill ranges, rivers and villages.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sand-50 py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              label="What we stand for"
              title="How we decide what to publish"
              description="Four principles guide every page on this site."
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="flex h-full items-start gap-4 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-forest-100">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-600 text-white">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-forest-950">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-forest-800/70">{v.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contribute / contact */}
      <section className="bg-forest-950 py-12 sm:py-16">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              align="center"
              light
              label="Get in touch"
              title="Know the district? Help us improve the guide"
              description="Corrections, verified details, photographs and local tips all make this guide better. General contact details are being set up — for now, this page is the place to start."
            />
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
              <Heart className="h-6 w-6 text-emerald2-300" />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                Share a tip or correction
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                Spotted something out of date, or know a place we should cover? We treat local
                knowledge as the most valuable source there is.
              </p>
            </div>
            <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
              <Mail className="h-6 w-6 text-emerald2-300" />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                Contact details coming soon
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                We don't publish placeholder email addresses or phone numbers. Real contact details
                will appear here once they are set up and verified.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/destinations" className="btn-primary">
              Explore the District
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/gallery"
              className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
            >
              View the Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
