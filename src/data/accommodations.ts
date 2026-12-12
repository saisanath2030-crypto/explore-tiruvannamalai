/**
 * Sample accommodation listings for the Hotels & Stays page.
 * These are FICTIONAL demonstration properties with clearly-labelled
 * sample prices. No real names, contacts, addresses, ratings, or
 * availability are used; verified listings will replace these later.
 */
export const accommodationTypes = [
  'Hotels',
  'Resorts',
  'Homestays',
  'Guest Houses',
  'Budget Stays',
  'Premium Stays',
] as const;

export type AccommodationType = (typeof accommodationTypes)[number];

export const accommodationAreas = [
  'Tiruvannamalai',
  'Chengam',
  'Polur',
  'Arani',
  'Jawadhu Hills',
] as const;

export interface Property {
  id: string;
  slug: string;
  name: string;
  type: Exclude<AccommodationType, 'Hotels'> | 'Hotels';
  area: string;
  pricePerNight: number;
  description: string;
  longDescription: string;
  amenities: string[];
  rooms: { name: string; detail: string }[];
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  locationNote: string;
}

export const properties: Property[] = [
  {
    id: 'p1',
    slug: 'arunachala-grand',
    name: 'Arunachala Grand',
    type: 'Hotels',
    area: 'Tiruvannamalai',
    pricePerNight: 3500,
    description:
      'A comfortable full-service hotel a short drive from the temple, with a courtyard restaurant and quiet, airy rooms.',
    longDescription:
      'Arunachala Grand is a relaxed mid-scale hotel for travellers who want dependable comfort close to the temple town. Rooms open onto internal corridors away from the road, the in-house restaurant serves both South Indian and familiar continental dishes, and the front desk can arrange local sightseeing guidance. A good base for girivalam weekends and family visits.',
    amenities: ['Wi-Fi', 'Restaurant', 'Parking', 'Room service', 'Air conditioning', 'Hot water'],
    rooms: [
      { name: 'Standard double room', detail: 'Double bed, work desk, garden-facing windows.' },
      { name: 'Deluxe family room', detail: 'Queen bed plus twin beds, seating corner, extra storage.' },
    ],
    image:
      'https://images.pexels.com/photos/2736388/pexels-photo-2736388.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Inviting hotel room with comfortable bedding and ambient lighting',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/7821349/pexels-photo-7821349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Elegant hotel reception area with illuminated signage',
      },
      {
        src: 'https://images.pexels.com/photos/97083/pexels-photo-97083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Elegant hotel room with a cozy bed and fresh flowers',
      },
      {
        src: 'https://images.pexels.com/photos/41295214/pexels-photo-41295214.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Spacious hotel lobby with plush seating and elegant decor',
      },
    ],
    locationNote: 'A few minutes by road from the temple, in the quieter part of town.',
  },
  {
    id: 'p2',
    slug: 'hill-view-resort',
    name: 'Hill View Resort',
    type: 'Resorts',
    area: 'Jawadhu Hills',
    pricePerNight: 5200,
    description:
      'A hillside retreat above the plains with cottages among fruit trees, a small pool and misty morning views.',
    longDescription:
      'Perched on a ridge in the Jawadhu range, Hill View Resort is built for slow mornings — tea on the cottage veranda, mist lifting off the valleys, and evenings around an outdoor fire. The resort runs on local produce from neighbouring villages and can arrange guided walks on the forest roads nearby. Cool nights even in summer.',
    amenities: [
      'Wi-Fi',
      'Swimming pool',
      'Restaurant',
      'Parking',
      'Bonfire evenings',
      'Guided walks',
    ],
    rooms: [
      { name: 'Valley-view cottage', detail: 'Standalone cottage, private veranda, valley-facing sit-out.' },
      { name: 'Family cottage', detail: 'Two rooms with an internal door, shared veranda, extra beds on request.' },
    ],
    image:
      'https://images.pexels.com/photos/2259226/pexels-photo-2259226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Tropical resort pool with palm trees and blue water',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/137569/pexels-photo-137569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Poolside bar with a thatched roof at a lush resort',
      },
      {
        src: 'https://images.pexels.com/photos/34101196/pexels-photo-34101196.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Rustic cottage surrounded by lush greenery',
      },
      {
        src: 'https://images.pexels.com/photos/10739637/pexels-photo-10739637.png?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Serene resort pool surrounded by palm trees',
      },
    ],
    locationNote: 'On the ghat road in the Jawadhu Hills, above the plains near Jamunamarathur.',
  },
  {
    id: 'p3',
    slug: 'girivalam-homestay',
    name: 'Girivalam Homestay',
    type: 'Homestays',
    area: 'Tiruvannamalai',
    pricePerNight: 1800,
    description:
      'A family home with two guest rooms on the girivalam path, known for home-cooked meals and warm hosts.',
    longDescription:
      'Run by a family who have lived beside the girivalam path for generations, this homestay suits travellers who want to experience the town as residents do. Meals are cooked in the family kitchen and served on banana leaves, the host can walk you to the nearest lingam shrines on the path, and the rooftop catches a full view of the hill at sunset.',
    amenities: ['Home-cooked meals', 'Wi-Fi', 'Hot water', 'Rooftop seating', 'Local guidance'],
    rooms: [
      { name: 'Ground-floor double', detail: 'Double bed, attached bathroom, courtyard access.' },
      { name: 'Rooftop room', detail: 'Queen bed, sit-out under the stars, hill views.' },
    ],
    image:
      'https://images.pexels.com/photos/6394574/pexels-photo-6394574.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Comfortable bed in a homestay suite with green walls',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/15792555/pexels-photo-15792555.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Chic bedroom with plush pillows and a stylish headboard',
      },
      {
        src: 'https://images.pexels.com/photos/4577673/pexels-photo-4577673.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Simple comfortable bed in a bamboo-walled room',
      },
      {
        src: 'https://images.pexels.com/photos/10660270/pexels-photo-10660270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Inviting bedroom with a lamp-lit nightstand',
      },
    ],
    locationNote: 'Directly on the girivalam path, walking distance from the town centre.',
  },
  {
    id: 'p4',
    slug: 'chengam-guest-house',
    name: 'Chengam Guest House',
    type: 'Guest Houses',
    area: 'Chengam',
    pricePerNight: 1200,
    description:
      'A simple, well-kept guest house handy for the Chengam road junction, popular with road-trippers.',
    longDescription:
      'A practical stop for travellers driving the Chengam route towards Sathanur Dam and the interior belt. Clean tiled rooms, secure on-site parking, and an early-breakfast option for guests heading out at dawn. The owner lives on site and keeps the place personally well maintained.',
    amenities: ['Parking', 'Hot water', 'Early breakfast', 'Wi-Fi'],
    rooms: [
      { name: 'Single room', detail: 'Single bed, fan-cooled, shared veranda.' },
      { name: 'Double room', detail: 'Double bed, attached bathroom, road-facing window.' },
    ],
    image:
      'https://images.pexels.com/photos/33071766/pexels-photo-33071766.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Modern guest house building with cream and red facade',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/15380840/pexels-photo-15380840.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Urban guest house facades in warm tones',
      },
      {
        src: 'https://images.pexels.com/photos/10660270/pexels-photo-10660270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Simple inviting bedroom with lamp light',
      },
    ],
    locationNote: 'Near the Chengam road junction, en route to Sathanur Dam.',
  },
  {
    id: 'p5',
    slug: 'pilgrim-budget-lodge',
    name: 'Pilgrim Budget Lodge',
    type: 'Budget Stays',
    area: 'Tiruvannamalai',
    pricePerNight: 700,
    description:
      'Basic, spotless rooms minutes from the temple for pilgrims watching their budget.',
    longDescription:
      'Built for pilgrims who need little more than a clean bed and a hot bath between temple visits. Rooms are small but meticulously kept, drinking water is free, and the location makes dawn temple visits effortless. Book well ahead on full-moon and festival weekends when the town fills up.',
    amenities: ['Hot water', 'Drinking water', 'Fan-cooled rooms', 'Parking (two-wheelers)'],
    rooms: [
      { name: 'Single occupancy room', detail: 'Single bed, fan, shared veranda seating.' },
      { name: 'Double occupancy room', detail: 'Double bed, attached bathroom, clothes rack.' },
    ],
    image:
      'https://images.pexels.com/photos/4577673/pexels-photo-4577673.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Simple clean budget room with bamboo walls',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/10660270/pexels-photo-10660270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Neat simple bedroom with warm lighting',
      },
      {
        src: 'https://images.pexels.com/photos/7821349/pexels-photo-7821349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Small hotel reception desk',
      },
    ],
    locationNote: 'In the lanes behind the temple, an easy walk to the eastern gopuram.',
  },
  {
    id: 'p6',
    slug: 'lake-retreat-premium',
    name: 'Lake Retreat Premium',
    type: 'Premium Stays',
    area: 'Chengam',
    pricePerNight: 7800,
    description:
      'An upscale estate stay overlooking the Sathanur backwaters with suites, a pool and private dining.',
    longDescription:
      'The district’s flagship luxury stay: twelve suites set in landscaped grounds above the Sathanur reservoir, a small infinity pool facing the water, and a chef-driven kitchen built around local ingredients. Designed for travellers celebrating something special, or simply escaping to the quietest corner of the district.',
    amenities: [
      'Wi-Fi',
      'Swimming pool',
      'Restaurant',
      'Room service',
      'Air conditioning',
      'Parking',
      'Private dining',
      'Airport transfer on request',
    ],
    rooms: [
      { name: 'Reservoir-view suite', detail: 'King bed, private balcony facing the water, lounge chair.' },
      { name: 'Garden suite', detail: 'King bed, ground-floor terrace opening to the lawns.' },
    ],
    image:
      'https://images.pexels.com/photos/39686955/pexels-photo-39686955.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Luxurious hotel bedroom with arranged towel art',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/14011664/pexels-photo-14011664.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Hotel foyer with grand staircase and chandelier',
      },
      {
        src: 'https://images.pexels.com/photos/9400976/pexels-photo-9400976.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Aerial view of a luxury resort with pools and greenery',
      },
      {
        src: 'https://images.pexels.com/photos/97083/pexels-photo-97083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Elegant room with a cozy bed and fresh flowers',
      },
    ],
    locationNote: 'On the Chengam side of the Sathanur reservoir, private approach road.',
  },
  {
    id: 'p7',
    slug: 'polur-travellers-inn',
    name: 'Polur Travellers Inn',
    type: 'Budget Stays',
    area: 'Polur',
    pricePerNight: 900,
    description:
      'A no-nonsense lodge for travellers exploring the Polur side — Thirumalai hill and the eastern roads.',
    longDescription:
      'A straightforward lodge that keeps its rates low and its rooms dry and clean. Popular with bikers and small groups using Polur as a base for the Thirumalai Jain temple climb and the Padavedu countryside loop. Hot water runs all day and the staff can point you to the local tea stalls worth stopping at.',
    amenities: ['Hot water', 'Parking', 'Wi-Fi', 'Travel guidance'],
    rooms: [
      { name: 'Twin room', detail: 'Two single beds, fan-cooled, attached bathroom.' },
      { name: 'Double room', detail: 'Double bed, rear-facing window away from the road.' },
    ],
    image:
      'https://images.pexels.com/photos/30177910/pexels-photo-30177910.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Street-level view of a town hotel entrance',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/10660270/pexels-photo-10660270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Simple tidy bedroom',
      },
      {
        src: 'https://images.pexels.com/photos/15380840/pexels-photo-15380840.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Town lodge building in warm tones',
      },
    ],
    locationNote: 'In Polur town, a convenient base for Thirumalai and the eastern belt.',
  },
  {
    id: 'p8',
    slug: 'arani-heritage-villa',
    name: 'Arani Heritage Villa',
    type: 'Homestays',
    area: 'Arani',
    pricePerNight: 2600,
    description:
      'A restored family mansion in silk-weaving country, with courtyard rooms and period furniture.',
    longDescription:
      'Arani built its name on silk, and this homestay occupies a restored merchant mansion from that era — pillared courtyards, teak columns and rooms that breathe naturally in the afternoon heat. The hosts serve traditional meals, and weavers in the neighbourhood lanes will show you their looms if you ask politely.',
    amenities: ['Home-cooked meals', 'Courtyard seating', 'Wi-Fi', 'Hot water', 'Heritage setting'],
    rooms: [
      { name: 'Courtyard room', detail: 'Queen bed, openings onto the pillared courtyard, natural cooling.' },
      { name: 'Column hall suite', detail: 'King bed in the old column hall, reading corner, courtyard views.' },
    ],
    image:
      'https://images.pexels.com/photos/38514319/pexels-photo-38514319.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Idyllic heritage cottage with a lush garden',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/38514321/pexels-photo-38514321.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Heritage-style residence nestled in greenery',
      },
      {
        src: 'https://images.pexels.com/photos/15792555/pexels-photo-15792555.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Bedroom with plush pillows and classic decor',
      },
      {
        src: 'https://images.pexels.com/photos/14036253/pexels-photo-14036253.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Elegant interior hall with stylish decor',
      },
    ],
    locationNote: 'In the older quarter of Arani, among the silk-weaving lanes.',
  },
];

export const propertyBySlug = new Map(properties.map((p) => [p.slug, p]));

export function formatPrice(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}
