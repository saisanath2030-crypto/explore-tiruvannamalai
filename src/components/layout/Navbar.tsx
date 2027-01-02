import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown, Globe, Menu, Mountain, X } from 'lucide-react';
import { navItems } from '@/data/navigation';
import i18n, { STORAGE_KEY, type AppLanguage } from '@/i18n';
import { cn } from '@/lib/utils';

const languages: { code: AppLanguage; native: string }[] = [
  { code: 'en', native: 'English' },
  { code: 'ta', native: 'தமிழ்' },
];

function LanguageSelector({ solid }: { solid: boolean }) {
  const { t } = useTranslation();
  const [language, setLanguage] = useState<AppLanguage>(i18n.language as AppLanguage);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLanguage(getStoredLanguage());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const current = languages.find((l) => l.code === language) ?? languages[0];

  const select = (code: AppLanguage) => {
    setLanguage(code);
    setOpen(false);
    void i18n.changeLanguage(code);
    localStorage.setItem(STORAGE_KEY, code);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.labels.selectLanguage')}
        className={cn(
          'flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors',
          solid
            ? 'text-forest-800/80 hover:bg-forest-50 hover:text-forest-900'
            : 'text-white/85 hover:bg-white/10 hover:text-white'
        )}
      >
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{current.native}</span>
        <ChevronDown
          className={cn('h-3.5 w-3.5 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-2xl bg-white py-1.5 shadow-lifted ring-1 ring-forest-100"
          >
            {languages.map((l) => (
              <li key={l.code} role="option" aria-selected={l.code === language}>
                <button
                  type="button"
                  onClick={() => select(l.code)}
                  className={cn(
                    'flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-forest-50',
                    l.code === language
                      ? 'font-semibold text-forest-800'
                      : 'font-normal text-forest-800/70'
                  )}
                >
                  {l.native}
                  {l.code === language && <Check className="h-4 w-4 text-emerald2-600" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === '/';
  const solid = scrolled || !onHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        solid ? 'bg-white/95 shadow-soft backdrop-blur-md' : 'bg-transparent'
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-3 sm:h-20">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full transition-colors',
              solid ? 'bg-forest-600 text-white' : 'bg-white/15 text-white ring-1 ring-white/30'
            )}
          >
            <Mountain className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={cn(
                'font-display text-lg font-semibold tracking-wide sm:text-xl',
                solid ? 'text-forest-900' : 'text-white'
              )}
            >
              {t('nav.brand')}
            </span>
            <span
              className={cn(
                'text-[0.6rem] uppercase tracking-[0.25em] sm:text-[0.65rem]',
                solid ? 'text-forest-600' : 'text-white/70'
              )}
            >
              {t('nav.brandSub')}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'}>
              {({ isActive }) => (
                <span
                  className={cn(
                    'relative block rounded-full px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? solid
                        ? 'text-forest-900'
                        : 'text-white'
                      : solid
                        ? 'text-forest-800/70 hover:text-forest-900'
                        : 'text-white/80 hover:text-white'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      className={cn(
                        'absolute inset-0 rounded-full',
                        solid ? 'bg-forest-100' : 'bg-white/15 ring-1 ring-white/25'
                      )}
                    />
                  )}
                  <span className="relative">{t(`nav.items.${item.key}`)}</span>
                </span>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <LanguageSelector solid={solid} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t('common.buttons.closeMenu') : t('common.buttons.openMenu')}
            aria-expanded={open}
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full transition-colors xl:hidden',
              solid ? 'text-forest-900 hover:bg-forest-50' : 'text-white hover:bg-white/10'
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 top-16 z-40 bg-forest-950/40 backdrop-blur-sm sm:top-20 xl:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-50 overflow-hidden bg-white shadow-card xl:hidden"
            >
              <motion.ul
                initial="closed"
                animate="open"
                variants={{
                  open: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
                }}
                className="container-x flex flex-col gap-1 pb-6 pt-3"
              >
                {navItems.map((item) => (
                  <motion.li
                    key={item.path}
                    variants={{
                      closed: { opacity: 0, x: -16 },
                      open: { opacity: 1, x: 0, transition: { duration: 0.25 } },
                    }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        cn(
                          'block rounded-2xl px-4 py-3 text-base font-medium transition-colors',
                          isActive
                            ? 'bg-forest-100 text-forest-800'
                            : 'text-forest-800/75 hover:bg-forest-50'
                        )
                      }
                    >
                      {t(`nav.items.${item.key}`)}
                    </NavLink>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
