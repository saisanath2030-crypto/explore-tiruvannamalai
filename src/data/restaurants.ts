/**
 * Sample restaurant listings for the Food & Restaurants page.
 * FICTIONAL demonstration venues with clearly-labelled sample price
 * ranges. No real names, addresses, phone numbers, ratings, or opening
 * hours are used; verified listings will replace these later.
 */
export const foodCategories = [
  'Traditional Tamil Meals',
  'Vegetarian Food',
  'South Indian Breakfast',
  'Non-Vegetarian Food',
  'Street Food',
  'Cafes and Snacks',
  'Local Specialities',
] as const;

export type FoodCategory = (typeof foodCategories)[number];

export const foodAreas = ['Tiruvannamalai', 'Chengam', 'Polur', 'Arani', 'Vandavasi'] as const;

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  category: FoodCategory;
  area: string;
  priceRange: '₹' | '₹₹' | '₹₹₹';
  priceLabel: string;
  description: string;
  longDescription: string;
  popularDishes: { name: string; note: string }[];
  foodTypes: string[];
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  locationNote: string;
  mapUrl: string | null;
}

export const restaurants: Restaurant[] = [
  {
    id: 'r1',
    slug: 'annapoorna-mess',
    name: 'Annapoorna Mess',
    category: 'Traditional Tamil Meals',
    area: 'Tiruvannamalai',
    priceRange: '₹',
    priceLabel: '₹ · Budget-friendly',
    description:
      'A no-frills mess serving unlimited rice meals on banana leaves, beloved by locals and pilgrims alike.',
    longDescription:
      'Annapoorna Mess is the kind of place where the day is measured by meals: the afternoon service runs from a steaming mound of rice through sambar, kuzhambu, poriyal, kootu, rasam, buttermilk and appalam, all ladled around you until you raise a hand to stop. Simple, fast and deeply satisfying — the way a Tamil mess lunch should be.',
    popularDishes: [
      { name: 'Full meals on banana leaf', note: 'The classic unlimited lunch service.' },
      { name: 'Sambar rice', note: 'Comfort in a bowl, with a spoon of ghee.' },
      { name: 'Curd rice', note: 'The cooling finish every meal deserves.' },
    ],
    foodTypes: ['Rice plates', 'Vegetarian', 'Banana leaf meals'],
    image:
      'https://images.pexels.com/photos/35008222/pexels-photo-35008222.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Traditional vegetarian thali with rice, dal and vegetables',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/11638817/pexels-photo-11638817.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Rice and curry served on a banana leaf in traditional style',
      },
      {
        src: 'https://images.pexels.com/photos/5775684/pexels-photo-5775684.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A traditional Indian thali with several dishes',
      },
      {
        src: 'https://images.pexels.com/photos/34507153/pexels-photo-34507153.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Crispy papad served with chutney',
      },
    ],
    locationNote: 'Sample listing — exact address not published.',
    mapUrl: null,
  },
  {
    id: 'r2',
    slug: 'gopuram-veg-hall',
    name: 'Gopuram Veg Hall',
    category: 'Vegetarian Food',
    area: 'Tiruvannamalai',
    priceRange: '₹₹',
    priceLabel: '₹₹ · Moderate',
    description:
      'A spacious pure-vegetarian dining hall close to the temple, covering everything from tiffin to full meals.',
    longDescription:
      'Gopuram Veg Hall keeps a broad menu that spans morning tiffin, midday meals and evening snacks, all strictly vegetarian and cooked in clean, well-lit dining halls. Families arriving from temple visits fill the long tables, and the kitchen turns out plates steadily from dawn to late evening.',
    popularDishes: [
      { name: 'South Indian thali', note: 'A full vegetarian spread with sweets.' },
      { name: 'Paneer butter masala', note: 'Rich and mild, with rotis or rice.' },
      { name: 'Mixed veg kootu', note: 'Seasonal vegetables in a gentle gravy.' },
    ],
    foodTypes: ['Pure vegetarian', 'Thali', 'North and South Indian'],
    image:
      'https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Indian thali with bread, curry and rice on a wooden table',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Spacious restaurant with wooden tables and diners',
      },
      {
        src: 'https://images.pexels.com/photos/8818657/pexels-photo-8818657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Vibrant thali served during a festive occasion',
      },
      {
        src: 'https://images.pexels.com/photos/3822749/pexels-photo-3822749.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Cozy dining room with ambient lighting',
      },
    ],
    locationNote: 'Sample listing — exact address not published.',
    mapUrl: null,
  },
  {
    id: 'r3',
    slug: 'morning-tiffin-room',
    name: 'Morning Tiffin Room',
    category: 'South Indian Breakfast',
    area: 'Tiruvannamalai',
    priceRange: '₹',
    priceLabel: '₹ · Budget-friendly',
    description:
      'A dawn-to-noon tiffin house where the dosas are crisp, the vadas hot and the filter coffee strong.',
    longDescription:
      'The Morning Tiffin Room opens before sunrise to catch temple-goers on their way back from early darshan. The griddle never stops: ghee roast dosas, onion uttapams, idli in steaming trays and vadas fried to order. Filter coffee comes out in steel tumblers, frothed the old way between tumbler and dabarah.',
    popularDishes: [
      { name: 'Ghee roast dosa', note: 'Crisp edges, potato filling, three chutneys.' },
      { name: 'Idli and vada', note: 'The timeless pairing with sambar and coconut chutney.' },
      { name: 'Filter coffee', note: 'Strong, sweet, served in a steel tumbler.' },
    ],
    foodTypes: ['Tiffin', 'Dosa', 'Idli', 'Filter coffee'],
    image:
      'https://images.pexels.com/photos/20422138/pexels-photo-20422138.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Masala dosa with chutneys and sambar seen from above',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/20422129/pexels-photo-20422129.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Crispy dosa with coconut chutney and sambar',
      },
      {
        src: 'https://images.pexels.com/photos/20643647/pexels-photo-20643647.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Coffee being poured into cups on a wooden table',
      },
      {
        src: 'https://images.pexels.com/photos/20422123/pexels-photo-20422123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Traditional South Indian dosa meal with chutneys',
      },
    ],
    locationNote: 'Sample listing — exact address not published.',
    mapUrl: null,
  },
  {
    id: 'r4',
    slug: 'thenpennai-nonveg-kitchen',
    name: 'Thenpennai Non-Veg Kitchen',
    category: 'Non-Vegetarian Food',
    area: 'Chengam',
    priceRange: '₹₹',
    priceLabel: '₹₹ · Moderate',
    description:
      'A lively family kitchen known for pepper chicken, country-style gravies and Sunday-special biryani.',
    longDescription:
      'Named for the river that flows past Chengam, this kitchen cooks the district’s homier side of non-vegetarian food — pepper-heavy chettinad-style gravies, fish from local tanks, and a biryani that draws families on weekends. Seating is simple, the portions are generous, and the food comes out fast.',
    popularDishes: [
      { name: 'Pepper chicken', note: 'Dry, fiery and full of crushed black pepper.' },
      { name: 'Chicken biryani', note: 'Weekend special, served with raita and gravy.' },
      { name: 'Fish curry', note: 'Tamarind-sharp, with rice.' },
    ],
    foodTypes: ['Non-vegetarian', 'Biryani', 'Chettinad-style gravies'],
    image:
      'https://images.pexels.com/photos/9609869/pexels-photo-9609869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Savoury biryani with aromatic spices and rich curry',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/9609860/pexels-photo-9609860.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Chicken biryani with curry and raita',
      },
      {
        src: 'https://images.pexels.com/photos/4439740/pexels-photo-4439740.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Rice and meat served in an iron pan',
      },
      {
        src: 'https://images.pexels.com/photos/35267280/pexels-photo-35267280.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Traditional meal with biryani, curry and sides',
      },
    ],
    locationNote: 'Sample listing — exact address not published.',
    mapUrl: null,
  },
  {
    id: 'r5',
    slug: 'temple-street-chats',
    name: 'Temple Street Chats',
    category: 'Street Food',
    area: 'Tiruvannamalai',
    priceRange: '₹',
    priceLabel: '₹ · Budget-friendly',
    description:
      'An evening street-food stretch near the temple where snack stalls light up as the day cools.',
    longDescription:
      'As the heat fades, the lanes around the temple fill with snack stalls — puffs emerging from ovens, bondas dropped into oil, fruit salted with chilli powder, and carts grinding fresh chutneys. Temple Street Chats is our sample name for this collective evening ritual; there is no single door to walk through, just a lane worth walking slowly.',
    popularDishes: [
      { name: 'Vegetable puffs', note: 'Flaky bakery puffs, best straight from the oven.' },
      { name: 'Bajji and bonda', note: 'Golden-fried fritters for the evening cool.' },
      { name: 'Sundal', note: 'Warm boiled legumes tossed with coconut and chilli.' },
    ],
    foodTypes: ['Evening snacks', 'Bakery items', 'Fritters'],
    image:
      'https://images.pexels.com/photos/40867610/pexels-photo-40867610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Crispy snacks served in newspaper cones at a street market',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/39872740/pexels-photo-39872740.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Fried snacks on a street vendor’s display',
      },
      {
        src: 'https://images.pexels.com/photos/5321638/pexels-photo-5321638.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Vendor serving traditional snacks at a busy market',
      },
      {
        src: 'https://images.pexels.com/photos/37068875/pexels-photo-37068875.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Fresh samosas displayed at a food stall',
      },
    ],
    locationNote:
      'Sample listing — the evening snack stretch around the temple streets; no exact address.',
    mapUrl: null,
  },
  {
    id: 'r6',
    slug: 'hillside-cafe',
    name: 'Hillside Café',
    category: 'Cafes and Snacks',
    area: 'Jawadhu Hills',
    priceRange: '₹₹',
    priceLabel: '₹₹ · Moderate',
    description:
      'A small café on the ghat road with hill-honey tea, sandwiches and a view over the valleys.',
    longDescription:
      'Halfway up the ghat road, Hillside Café is where travellers stop for a breather and stay for the view. The menu is short — sandwiches, maggi, cakes and tea brewed with honey from hillside keepers — but the terrace seats facing the valley are the real attraction, especially when the mist rolls in below your feet.',
    popularDishes: [
      { name: 'Hill honey tea', note: 'Black tea sweetened with Jawadhu honey.' },
      { name: 'Vegetable sandwich', note: 'Simple, fresh, perfect with the view.' },
      { name: 'Banana fritters', note: 'Made with small hill bananas when available.' },
    ],
    foodTypes: ['Café', 'Snacks', 'Tea and coffee'],
    image:
      'https://images.pexels.com/photos/9316203/pexels-photo-9316203.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Vibrant café interior with colourful chairs and ambient light',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/34451330/pexels-photo-34451330.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Warm breakfast with tea and cookies',
      },
      {
        src: 'https://images.pexels.com/photos/33104714/pexels-photo-33104714.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Chai served in traditional clay cups',
      },
      {
        src: 'https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Bright café dining space',
      },
    ],
    locationNote: 'Sample listing — on the Jawadhu ghat road; exact address not published.',
    mapUrl: null,
  },
  {
    id: 'r7',
    slug: 'silk-city-sweets',
    name: 'Silk City Sweets and Bakes',
    category: 'Local Specialities',
    area: 'Arani',
    priceRange: '₹₹',
    priceLabel: '₹₹ · Moderate',
    description:
      'A sweets shop in silk-weaving country famed for its ghee sweets, savouries and festival boxes.',
    longDescription:
      'Arani’s weavers have kept the town’s sweet shops busy for generations, and Silk City Sweets carries that tradition with ghee-heavy mysore pak, adhirasam pressed fresh for festivals, and a steady line of savouries packed for travellers. The shop also does a brisk trade in festival boxes during Deepavali and Pongal.',
    popularDishes: [
      { name: 'Mysore pak', note: 'Ghee-rich squares that dissolve on the tongue.' },
      { name: 'Adhirasam', note: 'The festival classic — jaggery, rice flour, patience.' },
      { name: 'Mixture and murukku', note: 'Crunchy savouries packed by the quarter-kilo.' },
    ],
    foodTypes: ['Sweets', 'Savouries', 'Festival boxes'],
    image:
      'https://images.pexels.com/photos/12865864/pexels-photo-12865864.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A bowl of crunchy traditional snacks on a wooden surface',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/9452278/pexels-photo-9452278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Tea served with traditional snacks and a flower',
      },
      {
        src: 'https://images.pexels.com/photos/39872740/pexels-photo-39872740.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A variety of traditional snacks on display',
      },
      {
        src: 'https://images.pexels.com/photos/34507153/pexels-photo-34507153.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Crispy papad and chutney at a casual table',
      },
    ],
    locationNote: 'Sample listing — in Arani town; exact address not published.',
    mapUrl: null,
  },
  {
    id: 'r8',
    slug: 'girivalam-night-kitchen',
    name: 'Girivalam Night Kitchen',
    category: 'Traditional Tamil Meals',
    area: 'Tiruvannamalai',
    priceRange: '₹',
    priceLabel: '₹ · Budget-friendly',
    description:
      'A late-night eatery that feeds the full-moon crowds walking the girivalam path till dawn.',
    longDescription:
      'On full-moon nights the girivalam path becomes a 14-kilometre dining room, and places like the sample Girivalam Night Kitchen keep their stoves lit till sunrise — pongal in vast urulis, khichdi with brinjal gothsu, and endless glasses of tea for tired walkers. On ordinary nights it runs a simple rice-and-gravy menu till late.',
    popularDishes: [
      { name: 'Ven pongal', note: 'Ghee-laden, with cashews and pepper.' },
      { name: 'Khichdi and gothsu', note: 'The midnight pairing of the girivalam route.' },
      { name: 'Late-night tea', note: 'Served hot by the glass, all night long.' },
    ],
    foodTypes: ['Late-night food', 'Pongal', 'Vegetarian'],
    image:
      'https://images.pexels.com/photos/21575651/pexels-photo-21575651.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Vendor serving chai in clay cups at an outdoor market',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/15221855/pexels-photo-15221855.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Cook making traditional food at a street stall',
      },
      {
        src: 'https://images.pexels.com/photos/11638817/pexels-photo-11638817.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Rice and curry on a banana leaf',
      },
      {
        src: 'https://images.pexels.com/photos/33104714/pexels-photo-33104714.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Clay cups of warm chai',
      },
    ],
    locationNote: 'Sample listing — along the girivalam path; exact address not published.',
    mapUrl: null,
  },
];

export const restaurantBySlug = new Map(restaurants.map((r) => [r.slug, r]));

/** Editorial section: traditional food culture notes (general, non-commercial). */
export const foodCultureNotes = [
  {
    title: 'Meals on a banana leaf',
    body: 'A proper Tamil meal arrives on a banana leaf — rice in the centre, and a clockwise procession of sambar, kuzhambu, poriyal, kootu, rasam and buttermilk around it. Eating with your hand is not just accepted, it is the point.',
  },
  {
    title: 'Tiffin is a meal of its own',
    body: 'In Tamil Nadu, "tiffin" means the light meals between breakfast and dinner: dosa, idli, vada, pongal, uppuma. Each town guards its own griddle masters, and Tiruvannamalai is no exception.',
  },
  {
    title: 'Filter coffee, tumbler and dabarah',
    body: 'South Indian filter coffee is brewed strong in a metal filter, sweetened generously, and frothed by pouring between a tumbler and its wide-lipped saucer. It is a ritual before it is a drink.',
  },
  {
    title: 'Full moon, full stomach',
    body: 'On girivalam nights the entire route becomes open-air dining: pongal at midnight, tea at 3 a.m., and stalls selling everything from roasted gram to hot bondas till sunrise.',
  },
];
