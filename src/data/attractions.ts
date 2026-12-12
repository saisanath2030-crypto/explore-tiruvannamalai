export interface Attraction {
  id: string;
  name: string;
  category: 'temple' | 'nature' | 'spiritual' | 'heritage';
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  bestTime: string;
  duration: string;
  rating: number;
}

export const attractions: Attraction[] = [
  {
    id: 'arunachaleswarar-temple',
    name: 'Arunachaleswarar Temple',
    category: 'temple',
    tagline: 'The heart of the sacred town',
    description:
      'One of the largest temple complexes in India, spread over 25 acres with towering gopurams, thousand-pillared halls and the sacred tank. Home to the Annamalaiyar deity, it anchors every visit to Tiruvannamalai.',
    image:
      'https://images.pexels.com/photos/7915949/pexels-photo-7915949.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Architectural view of Arunachaleswarar Temple in Tiruvannamalai',
    bestTime: 'Oct – Mar',
    duration: '2–3 hrs',
    rating: 4.9,
  },
  {
    id: 'girivalam-path',
    name: 'Girivalam Circumambulation',
    category: 'spiritual',
    tagline: 'A 14 km walk around the holy hill',
    description:
      'Every full moon, tens of thousands of pilgrims walk the barefoot path circling Arunachala hill, passing eight lingams. The walk can be done any day, but full-moon nights are unforgettable.',
    image:
      'https://images.pexels.com/photos/1076081/pexels-photo-1076081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Pilgrims walking on a forest path around the hill',
    bestTime: 'Full moon nights',
    duration: '4–6 hrs',
    rating: 4.8,
  },
  {
    id: 'ramana-ashram',
    name: 'Ramana Maharshi Ashram',
    category: 'spiritual',
    tagline: 'Stillness at the foot of the hill',
    description:
      'The seat of Bhagavan Sri Ramana Maharshi’s teachings, with daily Vedas chanting, a serene meditation hall and a peaceful bookshop. Open to seekers of every faith, free of charge.',
    image:
      'https://images.pexels.com/photos/15495236/pexels-photo-15495236.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'People meditating at a spiritual ashram',
    bestTime: 'Early morning',
    duration: '1–2 hrs',
    rating: 4.9,
  },
  {
    id: 'skandashram-virupaksha-cave',
    name: 'Skandashram & Virupaksha Cave',
    category: 'heritage',
    tagline: 'Meditation caves on the hillside',
    description:
      'A short forest trek leads to the caves where Ramana Maharshi lived for years, with sweeping views over the town. A quiet, shaded half-day outing for pilgrims and hikers alike.',
    image:
      'https://images.pexels.com/photos/37262484/pexels-photo-37262484.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A meditation cave entrance on a rocky hillside',
    bestTime: 'Nov – Feb',
    duration: 'Half day',
    rating: 4.7,
  },
  {
    id: 'paruthiyur-falls',
    name: 'Kanchi Mahan Waterfalls',
    category: 'nature',
    tagline: 'Seasonal cascades in the Javadi hills',
    description:
      'Hidden among the Javadi Hills north of town, these falls swell during the northeast monsoon. Forest roads and village trails make the drive half the experience.',
    image:
      'https://images.pexels.com/photos/35463580/pexels-photo-35463580.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A waterfall cascading through dense green forest',
    bestTime: 'Sep – Dec',
    duration: 'Day trip',
    rating: 4.5,
  },
  {
    id: 'javadi-hills',
    name: 'Javadi Hills',
    category: 'nature',
    tagline: 'Tribal villages and misty viewpoints',
    description:
      'Jamunamarathur, Amirthi forest and Beemanadha waterfalls dot this forested range. Expect cool air, jackfruit orchards, tribal heritage and viewpoints over the plains.',
    image:
      'https://images.pexels.com/photos/35737175/pexels-photo-35737175.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Green mountains and forest in the Western Ghats',
    bestTime: 'Throughout the year',
    duration: 'Full day',
    rating: 4.6,
  },
  {
    id: 'amirthi-zoological-park',
    name: 'Amirthi Forest & Zoo',
    category: 'nature',
    tagline: 'A family day in the forest',
    description:
      'At the edge of the Javadis, Amirthi offers a small zoological park, a seasonal stream and easy shaded trails — the most family-friendly nature outing in the district.',
    image:
      'https://images.pexels.com/photos/33889675/pexels-photo-33889675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Cascading waterfalls surrounded by lush greenery',
    bestTime: 'Oct – Feb',
    duration: '3–4 hrs',
    rating: 4.3,
  },
  {
    id: 'sathanur-dam',
    name: 'Sathanur Dam',
    category: 'nature',
    tagline: 'A picnic spot by the Thenpennai',
    description:
      'A broad reservoir ringed by hills, with a landscaped park, crocodile farm and boating. Popular at sunset with local families and weekend travellers from Chennai.',
    image:
      'https://images.pexels.com/photos/16768843/pexels-photo-16768843.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Tranquil waters below a waterfall in the hills',
    bestTime: 'Aug – Jan',
    duration: '2–3 hrs',
    rating: 4.4,
  },
];
