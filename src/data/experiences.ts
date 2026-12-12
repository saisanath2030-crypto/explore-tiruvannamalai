export interface Experience {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: string;
}

export const experiences: Experience[] = [
  {
    id: 'karthigai-deepam',
    title: 'Karthigai Deepam',
    description:
      'The great festival of the beacon, when a mountain of ghee-fire is lit atop Arunachala, visible for miles.',
    image:
      'https://images.pexels.com/photos/36608992/pexels-photo-36608992.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Night festival procession with crowds',
    category: 'Festival',
  },
  {
    id: 'full-moon-girivalam',
    title: 'Full Moon Girivalam',
    description:
      'Join a river of pilgrims circling the hill under lamplight and stars — the district’s signature experience.',
    image:
      'https://images.pexels.com/photos/28914413/pexels-photo-28914413.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A boy at a vibrant night festival in Tamil Nadu',
    category: 'Ritual',
  },
  {
    id: 'temple-cuisine',
    title: 'Temple Town Cuisine',
    description:
      'Crisp dosas on banana-leaf plates, filter coffee, sweet pongal from temple stalls and street-side millet snacks.',
    image:
      'https://images.pexels.com/photos/32448263/pexels-photo-32448263.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A street vendor preparing traditional South Indian food',
    category: 'Food',
  },
  {
    id: 'hill-treks',
    title: 'Hill Treks & Caves',
    description:
      'Climb through thorn forest to Skandashram, Virupaksha Cave and the summit shrines above the town.',
    image:
      'https://images.pexels.com/photos/6872544/pexels-photo-6872544.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Hikers on a rocky hill trail under cloudy skies',
    category: 'Adventure',
  },
  {
    id: 'village-life',
    title: 'Village & Farm Life',
    description:
      'Paddy fields, bullock carts and jackfruit orchards — slow afternoons in the villages around the hill.',
    image:
      'https://images.pexels.com/photos/8967790/pexels-photo-8967790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Aerial view of green paddy fields in Tamil Nadu',
    category: 'Culture',
  },
  {
    id: 'heritage-stays',
    title: 'Heritage Stays',
    description:
      'Courtyard guesthouses, ashram cottages and hill-view resorts that keep the town’s unhurried rhythm.',
    image:
      'https://images.pexels.com/photos/33743364/pexels-photo-33743364.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Serene traditional courtyard of a heritage hotel',
    category: 'Stay',
  },
];
