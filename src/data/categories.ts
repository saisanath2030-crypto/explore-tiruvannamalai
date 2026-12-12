export interface Category {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  path: string;
}

export const categories: Category[] = [
  {
    id: 'temples',
    name: 'Temples',
    image:
      'https://images.pexels.com/photos/774282/pexels-photo-774282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Colourful gopuram of a South Indian temple',
    path: '/destinations',
  },
  {
    id: 'hills-nature',
    name: 'Hills & Nature',
    image:
      'https://images.pexels.com/photos/35737175/pexels-photo-35737175.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Green hills and forest landscape',
    path: '/destinations',
  },
  {
    id: 'waterfalls',
    name: 'Waterfalls',
    image:
      'https://images.pexels.com/photos/35463580/pexels-photo-35463580.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A waterfall cascading through dense forest',
    path: '/destinations',
  },
  {
    id: 'dams-lakes',
    name: 'Dams & Lakes',
    image:
      'https://images.pexels.com/photos/22397343/pexels-photo-22397343.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Aerial view of a dam with hills and a river',
    path: '/destinations',
  },
  {
    id: 'historical',
    name: 'Historical Places',
    image:
      'https://images.pexels.com/photos/32442600/pexels-photo-32442600.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Ancient rock-cut carvings in a historic cave',
    path: '/destinations',
  },
  {
    id: 'wildlife',
    name: 'Wildlife',
    image:
      'https://images.pexels.com/photos/11004396/pexels-photo-11004396.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Spotted deer grazing under forest trees',
    path: '/destinations',
  },
  {
    id: 'adventure',
    name: 'Adventure',
    image:
      'https://images.pexels.com/photos/6872544/pexels-photo-6872544.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Hikers climbing a rocky hill trail',
    path: '/destinations',
  },
  {
    id: 'hidden-places',
    name: 'Hidden Places',
    image:
      'https://images.pexels.com/photos/8967790/pexels-photo-8967790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Aerial view of green fields and a quiet rural road',
    path: '/destinations',
  },
];
