export interface NavItem {
  label: string;
  path: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Explore Map', path: '/explore-map' },
  { label: 'Hotels & Food', path: '/hotels-food' },
  { label: 'Travel Guide', path: '/travel-guide' },
  { label: 'About Us', path: '/about-us' },
];

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export const footerColumns: FooterColumn[] = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', path: '/' },
      { label: 'Destinations', path: '/destinations' },
      { label: 'Explore Map', path: '/explore-map' },
      { label: 'About Us', path: '/about-us' },
    ],
  },
  {
    title: 'Popular Destinations',
    links: [
      { label: 'Arunachaleswarar Temple', path: '/destinations' },
      { label: 'Girivalam Path', path: '/destinations' },
      { label: 'Ramana Maharshi Ashram', path: '/destinations' },
      { label: 'Javadi Hills', path: '/destinations' },
      { label: 'Sathanur Dam', path: '/destinations' },
    ],
  },
  {
    title: 'Travel Information',
    links: [
      { label: 'Hotels & Food', path: '/hotels-food' },
      { label: 'Travel Guide', path: '/travel-guide' },
      { label: 'Experiences', path: '/experiences' },
    ],
  },
];

export type Language = 'en' | 'ta';

export const languages: { code: Language; native: string }[] = [
  { code: 'en', native: 'English' },
  { code: 'ta', native: 'தமிழ்' },
];

export const DEFAULT_LANGUAGE: Language = 'en';

export function getStoredLanguage(): Language {
  const stored = localStorage.getItem('et-language');
  return stored === 'ta' ? 'ta' : 'en';
}
