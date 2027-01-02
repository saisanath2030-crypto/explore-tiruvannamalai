export interface NavItem {
  key: 'home' | 'destinations' | 'exploreMap' | 'tripPlanner' | 'hotelsFood' | 'travelGuide' | 'aboutUs';
  path: string;
}

export const navItems: NavItem[] = [
  { key: 'home', path: '/' },
  { key: 'destinations', path: '/destinations' },
  { key: 'exploreMap', path: '/explore-map' },
  { key: 'tripPlanner', path: '/trip-planner' },
  { key: 'hotelsFood', path: '/hotels-food' },
  { key: 'travelGuide', path: '/travel-guide' },
  { key: 'aboutUs', path: '/about-us' },
];

export type Language = 'en' | 'ta';

export const DEFAULT_LANGUAGE: Language = 'en';

export interface FooterLink {
  key:
    | 'home'
    | 'destinations'
    | 'exploreMap'
    | 'aboutUs'
    | 'arunachaleswararTemple'
    | 'girivalamPath'
    | 'ramanaAshram'
    | 'jawadhuHills'
    | 'sathanurDam'
    | 'hotelsFood'
    | 'travelGuide'
    | 'experiences';
  path: string;
}

export interface FooterColumn {
  key: 'quickLinks' | 'popularDestinations' | 'travelInformation';
  links: FooterLink[];
}

export const footerColumns: FooterColumn[] = [
  {
    key: 'quickLinks',
    links: [
      { key: 'home', path: '/' },
      { key: 'destinations', path: '/destinations' },
      { key: 'exploreMap', path: '/explore-map' },
      { key: 'aboutUs', path: '/about-us' },
    ],
  },
  {
    key: 'popularDestinations',
    links: [
      { key: 'arunachaleswararTemple', path: '/destinations' },
      { key: 'girivalamPath', path: '/destinations' },
      { key: 'ramanaAshram', path: '/destinations' },
      { key: 'jawadhuHills', path: '/destinations' },
      { key: 'sathanurDam', path: '/destinations' },
    ],
  },
  {
    key: 'travelInformation',
    links: [
      { key: 'hotelsFood', path: '/hotels-food' },
      { key: 'travelGuide', path: '/travel-guide' },
      { key: 'experiences', path: '/destinations' },
    ],
  },
];
