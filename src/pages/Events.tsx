import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Moon, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { events } from '@/data/events';

const heroImage =
  'https://images.pexels.com/photos/36608992/pexels-photo-36608992.jpeg?auto=compress&cs=tinysrgb&w=1600';

const tips = [
  {
    icon: Moon,
    title: 'Full moon nights are the busiest',
    description:
      'Girivalam draws the largest crowds on Pournami. If you prefer a quieter walk, the path can be circled on any day.',
  },
  {
    icon: CalendarDays,
    title: 'Lunar dates shift every year',
    description:
      'Most festivals follow the Tamil lunar calendar, so exact dates change annually — confirm with local sources before booking travel.',
  },
  {
    icon: Sparkles,
    title: 'Come early, stay patient',
    description:
      'Processions and deepam ceremonies fill the town over several days. Early mornings offer the calmest, most photogenic hours.',
  },
];

export default function Events() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={heroImage}
          alt="Night festival procession with crowds and lights"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-x relative pb-16 pt-32 sm:pb-20 sm:pt-40">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm">
            <Link to="/" className="text-white/70 transition-colors hover:text-white">
              Home
            </Link>
            <span className="text-white/50">/</span>
            <span aria-current="page" className="font-medium text-emerald2-200">
              Events
            </span>
          </nav>
          <h1 className="font-display text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
            Events &amp; Festivals
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">
            The district celebrates all year — beacons on the hill, full-moon walks and temple cars
            rolling through town.
          </p>
        </div>
      </section>

      {/* Festival cards */}
      <section className="bg-sand-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            label="Festival Calendar"
            title="Celebrations worth planning around"
            description="Dates for lunar-calendar festivals vary from year to year — treat these as seasonal guides and confirm before travelling."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {events.map((event, i) => (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted sm:flex-row"
              >
                <div className="relative h-48 overflow-hidden sm:h-auto sm:w-2/5 sm:shrink-0">
                  <img
                    src={event.image}
                    alt={event.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald2-700">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {event.dateLabel}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-forest-950">
                    {event.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-800/70">
                    {event.description}
                  </p>
                  <Link
                    to="/destinations"
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-forest-700 transition-colors hover:text-emerald2-600"
                  >
                    Where it happens
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Planning tips */}
      <section className="bg-forest-950 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            light
            align="center"
            label="Good to Know"
            title="Making the most of a festival visit"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {tips.map((tip, i) => (
              <Reveal key={tip.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 backdrop-blur-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-600 text-white">
                    <tip.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">{tip.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{tip.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-12 text-center">
              <Link to="/trip-planner" className="btn-primary">
                Plan a festival trip
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
