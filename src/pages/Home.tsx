import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check, Compass, Mail } from 'lucide-react';
import Hero from '@/components/home/Hero';
import CategoryGrid from '@/components/home/CategoryGrid';
import DestinationGrid from '@/components/home/DestinationGrid';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { categories } from '@/data/categories';
import { destinations } from '@/data/destinations';

const statKeys = ['girivalam', 'heritage', 'shrines', 'ranges'] as const;

const featureCards = [
  {
    id: 'nature',
    key: 'nature',
    image:
      'https://images.pexels.com/photos/35463580/pexels-photo-35463580.jpeg?auto=compress&cs=tinysrgb&w=1200',
    path: '/destinations',
  },
  {
    id: 'spiritual',
    key: 'spiritual',
    image:
      'https://images.pexels.com/photos/41531099/pexels-photo-41531099.jpeg?auto=compress&cs=tinysrgb&w=1200',
    path: '/destinations',
  },
] as const;

function Newsletter() {
  const { t } = useTranslation();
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
              {t('home.newsletter.title')}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/70 sm:text-base">
              {t('home.newsletter.body')}
            </p>
            {subscribed ? (
              <p className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-emerald2-500/15 px-5 py-3 text-sm font-medium text-emerald2-200 ring-1 ring-emerald2-400/30">
                <Check className="h-4 w-4" />
                {t('home.newsletter.subscribed')}
              </p>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('home.newsletter.emailPlaceholder')}
                  aria-label={t('home.newsletter.emailAria')}
                  className="w-full min-w-0 rounded-full border-0 bg-white/10 px-5 py-3 text-sm text-white ring-1 ring-white/20 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald2-400"
                />
                <button type="submit" className="btn-primary shrink-0">
                  {t('home.newsletter.subscribe')}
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
  const { t } = useTranslation();

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <SectionHeading
          align="center"
          label={t('home.mapPreview.label')}
          title={t('home.mapPreview.title')}
          description={t('home.mapPreview.description')}
        />
        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-4xl shadow-card ring-1 ring-forest-100">
            <div className="flex h-64 items-center justify-center bg-forest-50 sm:h-80 lg:h-96">
              <div className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  <Compass className="h-7 w-7" />
                </span>
                <p className="mt-4 font-display text-xl font-semibold text-forest-900">
                  {t('home.mapPreview.placeholderTitle')}
                </p>
                <p className="mt-1 text-sm text-forest-800/60">
                  {t('home.mapPreview.placeholderBody')}
                </p>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-white/95 to-transparent p-6">
              <Link to="/explore-map" className="btn-primary">
                {t('home.mapPreview.cta')}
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
  const { t } = useTranslation();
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
          {statKeys.map((key, i) => (
            <Reveal key={key} delay={i * 0.08} className="text-center lg:text-left">
              <p className="font-display text-3xl font-semibold text-forest-700 sm:text-4xl">
                {t(`home.stats.${key}.value`)}
              </p>
              <p className="mt-1 text-sm text-forest-800/60">{t(`home.stats.${key}.label`)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quick categories */}
      <section className="bg-sand-50 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            label={t('home.categories.label')}
            title={t('home.categories.title')}
            description={t('home.categories.description')}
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
              label={t('home.popularDestinations.label')}
              title={t('home.popularDestinations.title')}
              description={t('home.popularDestinations.description')}
            />
            <Link to="/destinations" className="btn-secondary shrink-0">
              {t('home.popularDestinations.viewAll')}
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
                  alt={t('home.discover.img1Alt')}
                  loading="lazy"
                  style={reducedMotion ? undefined : { y: editorialY }}
                  className="aspect-[4/3] w-full rounded-4xl object-cover shadow-card"
                />
                <img
                  src="https://images.pexels.com/photos/40053007/pexels-photo-40053007.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt={t('home.discover.img2Alt')}
                  loading="lazy"
                  className="absolute -bottom-8 -right-4 hidden w-52 rounded-3xl object-cover shadow-lifted ring-4 ring-sand-50 sm:block lg:w-64"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <SectionHeading
                label={t('home.discover.label')}
                title={t('home.discover.title')}
              />
              <div className="mt-5 space-y-4 text-forest-800/75 sm:text-lg">
                <p>{t('home.discover.p1')}</p>
                <p>{t('home.discover.p2')}</p>
                <p>{t('home.discover.p3')}</p>
              </div>
              <Link to="/travel-guide" className="btn-primary mt-8">
                {t('home.discover.cta')}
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
            label={t('home.featureCards.label')}
            title={t('home.featureCards.title')}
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
                    alt={t(`home.featureCards.${card.key}.imageAlt`)}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                  <span className="section-label text-emerald2-300">
                    {t(`home.featureCards.${card.key}.label`)}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-medium text-white sm:text-4xl">
                    {t(`home.featureCards.${card.key}.title`)}
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-white/70">
                    {t(`home.featureCards.${card.key}.description`)}
                  </p>
                  <Link to={card.path} className="btn-ghost-light mt-8 self-start">
                    {t(`home.featureCards.${card.key}.cta`)}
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
          alt={t('home.inspiration.imageAlt')}
          loading="lazy"
          style={reducedMotion ? undefined : { y: inspirationY }}
          className="absolute inset-0 h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-forest-950/60" />
        <div className="container-x relative">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="section-label justify-center text-emerald2-300">
                {t('home.inspiration.label')}
              </span>
              <h2 className="mt-4 font-display text-3xl font-medium text-white sm:text-5xl">
                {t('home.inspiration.quote')}
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-white/75">{t('home.inspiration.body')}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </>
  );
}
