import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <section className="bg-sand-50">
      <div className="container-x flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest-100 text-forest-700">
          <Compass className="h-8 w-8" />
        </span>
        <h1 className="mt-6 font-display text-5xl font-semibold text-forest-950 sm:text-6xl">
          {t('notFound.title')}
        </h1>
        <p className="mt-4 max-w-md text-forest-800/70">{t('notFound.body')}</p>
        <Link to="/" className="btn-primary mt-8">
          {t('notFound.cta')}
        </Link>
      </div>
    </section>
  );
}
