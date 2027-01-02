import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Mountain, Twitter, Youtube } from 'lucide-react';
import { footerColumns } from '@/data/navigation';

const socials = [
  { label: 'Instagram', icon: Instagram },
  { label: 'Facebook', icon: Facebook },
  { label: 'Twitter', icon: Twitter },
  { label: 'YouTube', icon: Youtube },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-forest-950 text-white/70">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5 lg:py-20">
        <div className="lg:col-span-2 lg:pr-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-600 text-white">
              <Mountain className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold text-white">
              Explore Tiruvannamalai
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{t('footer.description')}</p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-600 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.key} aria-label={t(`footer.columns.${column.key}`)}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              {t(`footer.columns.${column.key}`)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={`${column.key}-${link.key}`}>
                  <Link
                    to={link.path}
                    className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    {t(`footer.links.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {t('footer.copyright')}</p>
          <p>{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  );
}
