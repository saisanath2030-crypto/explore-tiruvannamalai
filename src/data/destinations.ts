export const destinationCategories = [
  'Temples',
  'Hills & Mountains',
  'Waterfalls',
  'Dams & Lakes',
  'Historical Places',
  'Nature & Wildlife',
  'Adventure',
] as const;

export type DestinationCategory = (typeof destinationCategories)[number] | 'All';

export const destinationAreas = [
  'Tiruvannamalai',
  'Polur',
  'Chengam',
  'Arani',
  'Vandavasi',
  'Cheyyar',
  'Chetpet',
  'Other areas',
] as const;

export type DestinationArea = (typeof destinationAreas)[number] | 'All areas';

export interface DestinationDetailSection {
  title: string;
  body: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  category: Exclude<DestinationCategory, 'All'>;
  area: Exclude<DestinationArea, 'All areas'>;
  description: string;
  intro: string;
  sections: DestinationDetailSection[];
  highlights: string[];
  experiences: string[];
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  visitorInfo: {
    location: string;
    howToReach: string;
    bestTime: string;
    entryFee: string;
    openingHours: string;
    guidelines: string;
  };
  mapUrl: string | null;
  travelTips: string[];
}

const NOT_AVAILABLE = 'Information not available yet';

const galleryCorridor = [
  {
    src: 'https://images.pexels.com/photos/35279373/pexels-photo-35279373.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Stone carvings lining a historic temple corridor in Tamil Nadu',
  },
  {
    src: 'https://images.pexels.com/photos/37678479/pexels-photo-37678479.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Intricately designed temple corridor with Dravidian architecture',
  },
  {
    src: 'https://images.pexels.com/photos/32547442/pexels-photo-32547442.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Ancient stone pillars with detailed carvings in a temple corridor',
  },
];

const galleryHills = [
  {
    src: 'https://images.pexels.com/photos/33315925/pexels-photo-33315925.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Misty green mountains at sunrise',
  },
  {
    src: 'https://images.pexels.com/photos/27582045/pexels-photo-27582045.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Mountain views wrapped in mist and clouds',
  },
  {
    src: 'https://images.pexels.com/photos/16130589/pexels-photo-16130589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Golden sunrise over misty mountain ridges',
  },
];

export const destinations: Destination[] = [
  {
    id: 'd1',
    slug: 'arunachaleswarar-temple',
    name: 'Arunachaleswarar Temple',
    category: 'Temples',
    area: 'Tiruvannamalai',
    description:
      'The great temple at the foot of the sacred hill, with towering gopurams, broad corridors and a thousand years of living tradition.',
    intro:
      'Sprawling across the heart of the town at the foot of Arunachala hill, this temple is one of the largest in South India and the spiritual anchor of the entire district.',
    sections: [
      {
        title: 'Overview',
        body: 'The temple is dedicated to the fire form of Shiva and is bound inseparably to the hill behind it — the two are worshipped as one. Towering gopurams, wide stone corridors, carved halls and a great tank make it as much an architectural landmark as a place of worship.',
      },
      {
        title: 'History & Significance',
        body: 'The temple has grown under centuries of royal patronage, and its legends are woven into Tamil devotional literature. It stands as one of the pancha bhoota sthalas, the five temples associated with the classical elements — here, fire.',
      },
      {
        title: 'Main Attractions',
        body: 'The towering eastern gopuram, the thousand-pillared hall, the temple tank, and the daily rituals that fill the corridors with chant and lamp-light from dawn to nightfall.',
      },
    ],
    highlights: [
      'One of the largest temple complexes in South India',
      'Associated with the fire element among the five elemental shrines',
      'Starting point of the full-moon girivalam around the hill',
      'Grand festival processions during the temple car celebrations',
    ],
    experiences: [
      'Attend an early-morning ritual before the crowds arrive',
      'Walk the outer corridors and watch the light shift across carved pillars',
      'Time your visit with Karthigai Deepam for the town at its most luminous',
    ],
    image:
      'https://images.pexels.com/photos/7915949/pexels-photo-7915949.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Arunachaleswarar Temple in Tiruvannamalai',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/26524953/pexels-photo-26524953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Aerial view of Tiruvannamalai with the temple at sunset',
      },
      ...galleryCorridor,
      {
        src: 'https://images.pexels.com/photos/774282/pexels-photo-774282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Colourful gopuram sculptures against a blue sky',
      },
    ],
    visitorInfo: {
      location: 'Town centre of Tiruvannamalai, at the southern foot of Arunachala hill.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: NOT_AVAILABLE,
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Dress modestly and follow the queue system around the sanctum. Photography inside the inner shrine is typically restricted; observe posted signage.',
    },
    mapUrl: null,
    travelTips: [
      'Mornings are the calmest time to experience the corridors.',
      'Leave footwear with your vehicle or a stall before entering the complex.',
      'Combine your visit with a walk on the girivalam path in the late afternoon.',
    ],
  },
  {
    id: 'd2',
    slug: 'arunachala-hill',
    name: 'Arunachala Hill',
    category: 'Hills & Mountains',
    area: 'Tiruvannamalai',
    description:
      'The sacred hill itself, circled by the 14 km girivalam path and dotted with caves and shrines along its slopes.',
    intro:
      'Rising alone from the plains beside the town, Arunachala is venerated as a manifestation of Shiva and gives the district its name and its rhythm of life.',
    sections: [
      {
        title: 'Overview',
        body: 'The hill is both a natural landmark and a living place of worship. Its bare rocky crown, forested lower slopes and network of paths draw pilgrims, trekkers and seekers alike, especially on full-moon nights when the girivalam path fills with circumambulating devotees.',
      },
      {
        title: 'History & Significance',
        body: 'Legends describe the hill as an endless column of fire that Shiva settled into the form of a mountain. Poets and saints have praised it for over a millennium, and Ramana Maharshi lived on its slopes for years, drawing followers from around the world.',
      },
      {
        title: 'Main Attractions',
        body: 'The girivalam path with its eight shrines, the meditation caves on the slopes, and the viewpoints that frame the temple town below.',
      },
    ],
    highlights: [
      'One of Tamil Nadu’s most venerated hills',
      'A complete 14 km circumambulation route around its base',
      'Hillside caves associated with Sri Ramana Maharshi',
      'Dramatic silhouettes at sunrise and sunset',
    ],
    experiences: [
      'Walk a section of the girivalam path at first light',
      'Climb partway up the slopes to the caves for views over the town',
      'Watch the full moon rise over the hill from the temple’s outer streets',
    ],
    image:
      'https://images.pexels.com/photos/26524953/pexels-photo-26524953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Arunachala hill rising above Tiruvannamalai at sunset',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/26524727/pexels-photo-26524727.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Aerial view of Tiruvannamalai surrounded by greenery',
      },
      ...galleryHills,
      {
        src: 'https://images.pexels.com/photos/1076081/pexels-photo-1076081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Walkers on a forest path',
      },
    ],
    visitorInfo: {
      location: 'Immediately west of Tiruvannamalai town centre.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: 'Open hillside — no entry fee.',
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Carry water, wear sturdy footwear, and stay on marked paths. Parts of the hill are forested — avoid venturing alone in the heat of the day.',
    },
    mapUrl: null,
    travelTips: [
      'Start a girivalam walk early in the morning or after sunset — midday heat is intense.',
      'The path is easiest to follow on full-moon nights when lamps and stalls line the route.',
      'Respect the hillside shrines and keep to the established trails.',
    ],
  },
  {
    id: 'd3',
    slug: 'ramana-ashram',
    name: 'Ramana Ashram',
    category: 'Temples',
    area: 'Tiruvannamalai',
    description:
      'The seat of Ramana Maharshi’s teachings — a quiet courtyard of chant, meditation halls and gardens at the hill’s southern foot.',
    intro:
      'Founded around the sage Sri Ramana Maharshi, this ashram remains one of India’s most visited places of spiritual learning, open to seekers of every background.',
    sections: [
      {
        title: 'Overview',
        body: 'Whitewashed halls, shaded gardens and a steady rhythm of Veda chanting give the ashram its unhurried atmosphere. Visitors come to sit in the meditation hall, visit the sage’s shrine, and browse the well-stocked bookshop of his teachings.',
      },
      {
        title: 'History & Significance',
        body: 'Sri Ramana Maharshi settled at the foot of Arunachala in the early twentieth century, and his teachings on self-enquiry spread from this small ashram to a worldwide following. His shrine and the rooms he lived in remain at the heart of the visit.',
      },
      {
        title: 'Main Attractions',
        body: 'The main meditation hall, the shrine of Sri Ramana Maharshi, the old dining hall tradition, and the bookshop carrying his works in many languages.',
      },
    ],
    highlights: [
      'The continuing home of Sri Ramana Maharshi’s teaching tradition',
      'Daily Veda recitations and quiet meditation hours',
      'A peaceful garden setting at the foot of the hill',
      'Open to visitors of all faiths, free of charge',
    ],
    experiences: [
      'Sit quietly in the meditation hall during a chanting session',
      'Browse the bookshop and take home a classic on self-enquiry',
      'Continue on foot up the slopes to the Skandashram cave above',
    ],
    image:
      'https://images.pexels.com/photos/15495236/pexels-photo-15495236.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Visitors meditating at an ashram hall',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/15495244/pexels-photo-15495244.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A traditional fire ceremony with participants in white',
      },
      {
        src: 'https://images.pexels.com/photos/20035462/pexels-photo-20035462.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A woman meditating in serene surroundings',
      },
      ...galleryCorridor.slice(0, 2),
    ],
    visitorInfo: {
      location: 'Near the southern foot of Arunachala hill, Tiruvannamalai.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: 'Free entry; donations accepted.',
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Silence is appreciated in the halls. Remove footwear before entering, dress modestly, and switch phones to silent.',
    },
    mapUrl: null,
    travelTips: [
      'Visit in the early morning for the quietest experience.',
      'Quiet footwear makes the halls more comfortable to walk.',
      'Combine with the hillside cave walk for a half-day itinerary.',
    ],
  },
  {
    id: 'd4',
    slug: 'jawadhu-hills',
    name: 'Jawadhu Hills',
    category: 'Hills & Mountains',
    area: 'Polur',
    description:
      'A forested hill range of viewpoints, orchards and tribal villages, cool and green above the plains of the district.',
    intro:
      'Forming part of the Eastern Ghats, the Jawadhus offer the district’s cooler, greener side — winding forest roads, fruit orchards and villages with their own traditions.',
    sections: [
      {
        title: 'Overview',
        body: 'The range spreads across the district’s north, with Jamunamarathur as its main settlement. Expect hairpin roads through jackfruit and mango country, viewpoints over the plains, and small forests where the air turns noticeably cooler.',
      },
      {
        title: 'History & Significance',
        body: 'The hills are home to Malaiyali tribal communities whose livelihoods and festivals follow the rhythm of the orchards. Glass beads once crafted here travelled along old trade routes, and the region remains culturally distinct from the plains below.',
      },
      {
        title: 'Main Attractions',
        body: 'Viewpoints around Jamunamarathur, forest streams that swell after the monsoon, and the drive itself — one of the most scenic roads in the district.',
      },
    ],
    highlights: [
      'The district’s coolest and greenest landscapes',
      'Living tribal cultures distinct from the plains',
      'Seasonal waterfalls and stream walks after the monsoon',
      'Quiet roads made for slow, scenic driving',
    ],
    experiences: [
      'Drive the winding ghat road up from the plains at sunrise',
      'Visit village markets for jackfruit, honey and hill produce',
      'Stop at viewpoints as the mist lifts off the valleys',
    ],
    image:
      'https://images.pexels.com/photos/35737175/pexels-photo-35737175.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Green hills and forest of the Jawadhu range',
    gallery: [
      ...galleryHills,
      {
        src: 'https://images.pexels.com/photos/14805562/pexels-photo-14805562.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Terraced fields and a village in the hills',
      },
      {
        src: 'https://images.pexels.com/photos/31715055/pexels-photo-31715055.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A village surrounded by lush farmland',
      },
    ],
    visitorInfo: {
      location: 'Northern Tiruvannamalai district, with Jamunamarathur as the main town.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: 'Open landscape — no entry fee.',
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Mobile coverage can be patchy in the interior. Carry cash, water and fuel before leaving the highway towns.',
    },
    mapUrl: null,
    travelTips: [
      'Plan a full day — the drives between viewpoints are unhurried but slow.',
      'After the northeast monsoon, the forests and streams are at their best.',
      'Ask before photographing people or village homes.',
    ],
  },
  {
    id: 'd5',
    slug: 'beemanmadavu-falls',
    name: 'Beemanmadavu Falls',
    category: 'Waterfalls',
    area: 'Other areas',
    description:
      'A seasonal cascade tucked into the Jawadhu hills, at its best in the months after the northeast monsoon.',
    intro:
      'Hidden in the forests of the Jawadhu range, this fall rewards the drive in with a quiet pool and the sound of water on stone.',
    sections: [
      {
        title: 'Overview',
        body: 'The falls drop through forested rock into a shallow pool, framed by dense green in the wet months. It is a favourite local picnic spot when the water runs, and pleasantly secluded outside festival weekends.',
      },
      {
        title: 'History & Significance',
        body: 'The falls carry a name from local legend and remain part of the hill communities’ landscape of shared stories and seasonal gatherings.',
      },
      {
        title: 'Main Attractions',
        body: 'The cascade itself, the shaded pool at its base, and the forest drive through the Jawadhus to reach it.',
      },
    ],
    highlights: [
      'One of the district’s most atmospheric seasonal falls',
      'A natural pool beneath a forest canopy',
      'Combine with a Jawadhu Hills day trip',
      'At its fullest in the months after the monsoon',
    ],
    experiences: [
      'Plan a picnic on the rocks beside the pool',
      'Visit in the post-monsoon months when the cascade is at full voice',
      'Pair the trip with viewpoints on the Jamunamarathur road',
    ],
    image:
      'https://images.pexels.com/photos/35463580/pexels-photo-35463580.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A waterfall cascading through dense green forest',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/33889675/pexels-photo-33889675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A waterfall amid dense greenery',
      },
      {
        src: 'https://images.pexels.com/photos/16768843/pexels-photo-16768843.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Water falling into a tranquil pool in the hills',
      },
      {
        src: 'https://images.pexels.com/photos/13828456/pexels-photo-13828456.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A visitor enjoying a forest waterfall',
      },
    ],
    visitorInfo: {
      location: 'Forests of the Jawadhu Hills, northern Tiruvannamalai district.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: NOT_AVAILABLE,
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Rocks can be slippery and water levels change with the season — bathe only where locals say it is safe, and carry back everything you bring.',
    },
    mapUrl: null,
    travelTips: [
      'The road in is forest-grade in places — a vehicle with good clearance helps.',
      'Go soon after the monsoon; in high summer the fall can shrink to a trickle.',
      'There are no shops at the falls — carry food, water and mats.',
    ],
  },
  {
    id: 'd6',
    slug: 'sathanur-dam',
    name: 'Sathanur Dam',
    category: 'Dams & Lakes',
    area: 'Chengam',
    description:
      'A broad reservoir across the Thenpennai, ringed by hills with a landscaped park that draws families at sunset.',
    intro:
      'Built across the Thenpennai river, Sathanur Dam is the district’s favourite evening outing — a long lake, a green park, and hills closing the horizon.',
    sections: [
      {
        title: 'Overview',
        body: 'The dam holds back a wide stretch of water used by farmers across the district. A landscaped park on its flanks, shade trees and the broad embankment walk make it a relaxed stop rather than a strenuous one.',
      },
      {
        title: 'History & Significance',
        body: 'Completed in the 1950s, the dam reshaped agriculture across the Chengam belt and remains central to the district’s farming calendar.',
      },
      {
        title: 'Main Attractions',
        body: 'The reservoir views from the embankment, the park with its play areas, and sunset over the water when the crowd thins and the hills turn gold.',
      },
    ],
    highlights: [
      'The district’s most accessible water landscape',
      'A landscaped park popular with families',
      'Sunset views across the reservoir to the hills',
      'Easy pairing with Chengam and girivalam-route visits',
    ],
    experiences: [
      'Walk the full length of the embankment at golden hour',
      'Let children loose in the park’s open lawns',
      'Watch fishermen and farm boats on the water below',
    ],
    image:
      'https://images.pexels.com/photos/27644579/pexels-photo-27644579.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Aerial view of a reservoir and dam surrounded by greenery',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/22397343/pexels-photo-22397343.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Aerial view of a dam with hills and a river',
      },
      {
        src: 'https://images.pexels.com/photos/12435661/pexels-photo-12435661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A panorama of a dam and lush hills',
      },
      {
        src: 'https://images.pexels.com/photos/10696105/pexels-photo-10696105.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Still water ringed by green mountains',
      },
    ],
    visitorInfo: {
      location: 'Near Chengam, west of Tiruvannamalai town.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: NOT_AVAILABLE,
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Follow the marked areas around the dam — swimming in the reservoir is unsafe. Keep the park clean and supervise children near the water.',
    },
    mapUrl: null,
    travelTips: [
      'Late afternoon is the best light and the most comfortable temperature.',
      'Weekends draw big local crowds — a weekday visit is far quieter.',
      'Carry hats and water; shade on the embankment is limited.',
    ],
  },
  {
    id: 'd7',
    slug: 'parvathamalai',
    name: 'Parvathamalai',
    category: 'Adventure',
    area: 'Other areas',
    description:
      'A revered hill summit reached by forest trails and stepped stone paths — a climb that blends trekking with pilgrimage.',
    intro:
      'Rising from the reserve forests beyond the Jawadhus, Parvathamalai’s summit shrine rewards a demanding but deeply atmospheric climb.',
    sections: [
      {
        title: 'Overview',
        body: 'The climb threads through forest tracks, stone steps and, near the top, steep iron-railed sections cut into the rock. Pilgrims and trekkers share the trail, and the summit views over the surrounding ranges are among the best in the district.',
      },
      {
        title: 'History & Significance',
        body: 'A shrine of Shiva and Parvathi crowns the hill, and the route is walked by devotees on auspicious days, especially during the Tamil month of Aadi.',
      },
      {
        title: 'Main Attractions',
        body: 'The summit shrine, the dramatic rock-and-rail final section of the trail, and sunrise or moonrise views across unbroken forest.',
      },
    ],
    highlights: [
      'The most rewarding summit trek in the district',
      'A working hill shrine at the top',
      'Forest trails shared with pilgrims',
      'Panoramic views over the Eastern Ghats',
    ],
    experiences: [
      'Begin the climb before dawn and reach the top as the sun rises',
      'Pause at the iron-rail section for the valley views below your feet',
      'Share the trail with full-moon pilgrims for an unforgettable night climb',
    ],
    image:
      'https://images.pexels.com/photos/6872544/pexels-photo-6872544.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Hikers on a rocky hill path under cloudy skies',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/40053007/pexels-photo-40053007.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Two hikers on a rocky mountain path',
      },
      ...galleryHills.slice(0, 2),
      {
        src: 'https://images.pexels.com/photos/38311993/pexels-photo-38311993.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Hikers on a green mountain trail',
      },
    ],
    visitorInfo: {
      location: 'Reserve forest area north of Tiruvannamalai, near the Jawadhu range.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: NOT_AVAILABLE,
      openingHours: NOT_AVAILABLE,
      guidelines:
        'The climb is steep and portions involve exposed rock with handrails. Good footwear, water and a torch for pre-dawn starts are essential. The trail is not suitable for young children.',
    },
    mapUrl: null,
    travelTips: [
      'Carry at least two litres of water per person — there are no supplies on the trail.',
      'Night climbs on full-moon days are a tradition, but only for confident walkers.',
      'Inform your stay in town about your plan; mobile coverage fades in the forest.',
    ],
  },
  {
    id: 'd8',
    slug: 'padavedu',
    name: 'Padavedu',
    category: 'Historical Places',
    area: 'Polur',
    description:
      'A countryside village belt scattered with old temples and rural charm, well suited to an unhurried day trip.',
    intro:
      'Padavedu is less a single sight than a slow countryside loop — old shrines, village tanks and green farmland between the Javadis and the plains.',
    sections: [
      {
        title: 'Overview',
        body: 'Scattered across a green belt of villages, Padavedu’s temples and rural scenery make it ideal for travellers who prefer quiet roads to queues. A day here is measured in stops — a shrine, a tank bund, a village tea stall.',
      },
      {
        title: 'History & Significance',
        body: 'The belt preserves temples and traces of medieval patronage, and its shrines remain active village institutions rather than museum pieces.',
      },
      {
        title: 'Main Attractions',
        body: 'The cluster of village temples, lotus tanks and the surrounding farmland drives that make the loop pleasant by two-wheeler or car.',
      },
    ],
    highlights: [
      'Quiet countryside without the crowds',
      'Active village temples with local character',
      'Scenic farm roads between stops',
      'An easy half- or full-day loop from the highway',
    ],
    experiences: [
      'Drive the village loop with unplanned stops at shrines and tanks',
      'Stop for tea and snacks in village markets',
      'Photograph temple gopurams against open farmland skies',
    ],
    image:
      'https://images.pexels.com/photos/10079693/pexels-photo-10079693.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A farmer ploughing a field in the Tamil Nadu countryside',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/8967790/pexels-photo-8967790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Aerial view of green fields and a rural road',
      },
      {
        src: 'https://images.pexels.com/photos/35775970/pexels-photo-35775970.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A couple in traditional attire standing in green fields',
      },
      {
        src: 'https://images.pexels.com/photos/6615320/pexels-photo-6615320.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Farmers resting beside sacks of harvested paddy',
      },
    ],
    visitorInfo: {
      location: 'Countryside belt in the eastern part of the district, towards the Polur–Arani road network.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: 'Open countryside — no entry fee.',
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Village temples observe their own routines — ask before entering inner shrines and dress as you would for any place of worship.',
    },
    mapUrl: null,
    travelTips: [
      'There is little in the way of tourist infrastructure — plan meals around village tea stalls.',
      'A two-wheeler or small car makes the loop easiest.',
      'Mornings bring the best light over the fields.',
    ],
  },
  {
    id: 'd9',
    slug: 'mamandur-cave-temples',
    name: 'Mamandur Cave Temples',
    category: 'Historical Places',
    area: 'Chetpet',
    description:
      'Rock-cut cave shrines carved into a hillside, offering a rare glimpse of early Pallava-era stone work.',
    intro:
      'Cut directly into a granite hillside beside the highway, these cave shrines carry the earliest architectural experiments of the Pallava sculptors.',
    sections: [
      {
        title: 'Overview',
        body: 'A short climb off the road brings you to cave faces hollowed into pillared halls and shrines. The carving is austere compared to later temples — and that early quality is precisely what makes the site remarkable.',
      },
      {
        title: 'History & Significance',
        body: 'The caves belong to the experimental age of rock-cut architecture in the Tamil country, when sculptors first learned to turn hills into temples — the same craft that would later flower at the great Pallava monuments.',
      },
      {
        title: 'Main Attractions',
        body: 'The pillared cave facades, early relief carvings, and the viewpoint over the surrounding plain from the hillside.',
      },
    ],
    highlights: [
      'Among the earliest rock-cut shrines in the region',
      'A quiet site, rarely crowded',
      'An easy stop on a road journey through the district',
      'A chance to see Pallava craft before it matured',
    ],
    experiences: [
      'Study the tool marks and unfinished reliefs up close',
      'Climb to the cave mouths for the view back over the plains',
      'Pair with nearby heritage stops for a history-themed day',
    ],
    image:
      'https://images.pexels.com/photos/39291148/pexels-photo-39291148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Ancient rock-cut cave architecture on a hillside',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/32442600/pexels-photo-32442600.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Detailed rock-cut sculptures in a historic cave',
      },
      {
        src: 'https://images.pexels.com/photos/29221226/pexels-photo-29221226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Rock-cut caves carved into a rocky hillside',
      },
      {
        src: 'https://images.pexels.com/photos/29547320/pexels-photo-29547320.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Intricate stone carvings in ancient rock-cut caves',
      },
    ],
    visitorInfo: {
      location: 'Beside the highway near Chetpet, east of Tiruvannamalai.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: NOT_AVAILABLE,
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Do not touch or trace the carvings. The hillside path is uneven — watch your footing, and avoid the midday heat.',
    },
    mapUrl: null,
    travelTips: [
      'Thirty minutes to an hour is enough for a rewarding stop.',
      'Mornings keep the granite face cool to the touch.',
      'The site is exposed — carry a hat and water.',
    ],
  },
  {
    id: 'd10',
    slug: 'thirumalai-jain-temple',
    name: 'Thirumalai Jain Temple',
    category: 'Historical Places',
    area: 'Polur',
    description:
      'A hillside Jain heritage site with carved shrines and steps winding up through quiet, rocky surroundings.',
    intro:
      'On a rocky rise near Polur, this Jain heritage complex rewards the climb with carved shrines, inscriptions and long views over the surrounding plain.',
    sections: [
      {
        title: 'Overview',
        body: 'Steps and paths wind up the hill to a series of shrines and carved images tended by a small community of caretakers. The setting — boulder, shrine and open sky — gives the site a contemplative feel.',
      },
      {
        title: 'History & Significance',
        body: 'Jain communities flourished in this part of the Tamil country for centuries, and the hill preserves carved images and inscriptions that speak to that long presence.',
      },
      {
        title: 'Main Attractions',
        body: 'The hilltop and hillside shrines, carved Jain images, and the sweeping views across the Polur countryside.',
      },
    ],
    highlights: [
      'One of the district’s important Jain heritage sites',
      'Carved images and inscriptions centuries old',
      'A gentle hill climb with big views',
      'Quiet, rarely crowded atmosphere',
    ],
    experiences: [
      'Climb the steps slowly and stop at the carved panels along the way',
      'Speak with the caretakers about the site’s living tradition',
      'Watch the plain turn gold from the upper shrine in late afternoon',
    ],
    image:
      'https://images.pexels.com/photos/29449926/pexels-photo-29449926.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Intricate carvings on a Jain temple under a cloudy sky',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/11947760/pexels-photo-11947760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Detailed Jain temple architecture under a blue sky',
      },
      {
        src: 'https://images.pexels.com/photos/29450289/pexels-photo-29450289.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A Jain temple with striking architectural design',
      },
      {
        src: 'https://images.pexels.com/photos/35394622/pexels-photo-35394622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A serene white marble temple with birds overhead',
      },
    ],
    visitorInfo: {
      location: 'Near Polur, on a rocky hill off the district’s eastern roads.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: NOT_AVAILABLE,
      openingHours: NOT_AVAILABLE,
      guidelines:
        'This is an active place of worship — remove footwear where indicated, keep noise low, and ask before photographing rituals.',
    },
    mapUrl: null,
    travelTips: [
      'Carry water for the steps; shade is limited on the climb.',
      'Early morning or late afternoon gives the best light and temperatures.',
      'Combine with a Padavedu countryside loop for a full day out.',
    ],
  },
  {
    id: 'd11',
    slug: 'thennangur-panduranga-temple',
    name: 'Thennangur Panduranga Temple',
    category: 'Temples',
    area: 'Vandavasi',
    description:
      'A striking temple blending traditional and distinctive architecture, known for its serene halls and daily rituals.',
    intro:
      'In the village of Thennangur, a temple of unusual design rises above the paddy fields — a blend of South Indian and distinctive architectural idioms centred on the worship of Panduranga.',
    sections: [
      {
        title: 'Overview',
        body: 'The temple’s mixed architectural style, bright halls and daily ritual schedule have made it a beloved stop between the temple town and the eastern parts of the district. The interior halls glow with lamps and music at festival times.',
      },
      {
        title: 'History & Significance',
        body: 'Established to continue the devotional tradition of Panduranga worship, the temple has grown into a centre of music and bhajan culture in the district.',
      },
      {
        title: 'Main Attractions',
        body: 'The main shrine of Panduranga, the distinctive architectural blend, and the daily singing and rituals that animate the halls.',
      },
    ],
    highlights: [
      'Unusual architecture unlike any other temple in the district',
      'A living tradition of daily music and devotion',
      'Serene, well-kept halls and courtyards',
      'A peaceful stop on the Vandavasi road',
    ],
    experiences: [
      'Sit for a few minutes during the daily bhajan singing',
      'Walk the village lanes around the temple before or after darshan',
      'Time a visit with one of the temple’s festival celebrations',
    ],
    image:
      'https://images.pexels.com/photos/34071592/pexels-photo-34071592.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Colourful temple gopuram with detailed carvings under a blue sky',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/34071591/pexels-photo-34071591.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A vibrant temple gopuram with intricate carvings',
      },
      {
        src: 'https://images.pexels.com/photos/34158949/pexels-photo-34158949.png?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A temple tower with vibrant sculptures against a bright sky',
      },
      {
        src: 'https://images.pexels.com/photos/39374780/pexels-photo-39374780.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Detailed colourful carvings on a temple facade',
      },
    ],
    visitorInfo: {
      location: 'Thennangur village, on the eastern side of the district towards Vandavasi.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: NOT_AVAILABLE,
      openingHours: NOT_AVAILABLE,
      guidelines:
        'Footwear stays outside the halls. Photography may be restricted inside the shrine — follow the caretakers’ direction.',
    },
    mapUrl: null,
    travelTips: [
      'Check locally for the day’s ritual and singing times — they vary.',
      'The village is small; pair the visit with other eastern-district stops.',
      'Festival days bring crowds and a wonderful atmosphere in equal measure.',
    ],
  },
  {
    id: 'd12',
    slug: 'kuppanatham-dam',
    name: 'Kuppanatham Dam',
    category: 'Dams & Lakes',
    area: 'Chengam',
    description:
      'A quiet reservoir in the district’s interior, favoured for calm waters, birdlife and open skies at dusk.',
    intro:
      'Less visited than Sathanur, Kuppanatham’s reservoir offers the district at its quietest — still water, grazing buffalo on the margins and birds on the wind.',
    sections: [
      {
        title: 'Overview',
        body: 'The dam’s broad, calm waters sit in open country, and the absence of crowds is its main attraction. Come for an hour of stillness, a long view and the sound of nothing much at all.',
      },
      {
        title: 'History & Significance',
        body: 'Built for the region’s irrigation, the reservoir supports farm communities across the interior belt and changes character dramatically between the wet and dry seasons.',
      },
      {
        title: 'Main Attractions',
        body: 'The still water expanse, the birdlife along the margins, and dusk skies that feel twice as wide out here.',
      },
    ],
    highlights: [
      'The district’s quietest large water body',
      'Rich birdlife along the shoreline margins',
      'Wide-open sunset skies',
      'A genuine off-the-beaten-path stop',
    ],
    experiences: [
      'Arrive an hour before sunset and stay for the sky show',
      'Watch wading birds along the shallow margins',
      'Take the quiet interior roads in from Chengam',
    ],
    image:
      'https://images.pexels.com/photos/10696105/pexels-photo-10696105.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A still lake ringed by green mountains under clear skies',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/41382690/pexels-photo-41382690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A dam overflowing in a vibrant green setting',
      },
      {
        src: 'https://images.pexels.com/photos/12435658/pexels-photo-12435658.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'A dam with a river and rocky surroundings',
      },
      {
        src: 'https://images.pexels.com/photos/22397343/pexels-photo-22397343.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        alt: 'Aerial view of a dam with scenic hills and a river',
      },
    ],
    visitorInfo: {
      location: 'Interior belt near Chengam, west of Tiruvannamalai town.',
      howToReach: NOT_AVAILABLE,
      bestTime: NOT_AVAILABLE,
      entryFee: NOT_AVAILABLE,
      openingHours: NOT_AVAILABLE,
      guidelines:
        'There are no facilities at the reservoir — carry everything you need. Keep to the embankment paths and stay clear of the water’s edge.',
    },
    mapUrl: null,
    travelTips: [
      'This is a stop for people who like quiet places — there is little else out here.',
      'A vehicle is essential; public transport to the reservoir is thin.',
      'The wet season fills the reservoir; the dry season reveals more shoreline and birds.',
    ],
  },
];
