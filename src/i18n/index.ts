import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enCommon from './en/common';
import enNav from './en/nav';
import enFooter from './en/footer';
import enHome from './en/home';
import enTaxonomy from './en/taxonomy';
import enDestinations from './en/destinations';
import enExploreMap from './en/exploreMap';
import enStays from './en/stays';
import enPages from './en/pages';
import enNotFound from './en/notFound';

import taCommon from './ta/common';
import taNav from './ta/nav';
import taFooter from './ta/footer';
import taHome from './ta/home';
import taTaxonomy from './ta/taxonomy';
import taDestinations from './ta/destinations';
import taExploreMap from './ta/exploreMap';
import taStays from './ta/stays';
import taPages from './ta/pages';
import taNotFound from './ta/notFound';

export const STORAGE_KEY = 'et-language';

export const en = {
  ...enCommon,
  ...enNav,
  ...enFooter,
  ...enHome,
  ...enTaxonomy,
  ...enDestinations,
  ...enExploreMap,
  ...enStays,
  ...enPages,
  ...enNotFound,
};

export const ta = {
  ...taCommon,
  ...taNav,
  ...taFooter,
  ...taHome,
  ...taTaxonomy,
  ...taDestinations,
  ...taExploreMap,
  ...taStays,
  ...taPages,
  ...taNotFound,
};

export type AppLanguage = 'en' | 'ta';

export function getStoredLanguage(): AppLanguage {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'ta' ? 'ta' : 'en';
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ta: { translation: ta },
  },
  lng: getStoredLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnObjects: true,
});

export default i18n;
