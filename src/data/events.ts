export interface EventItem {
  id: string;
  name: string;
  dateLabel: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const events: EventItem[] = [
  {
    id: 'karthigai-deepam',
    name: 'Karthigai Deepam',
    dateLabel: 'Nov – Dec (dates vary by lunar calendar)',
    description:
      'The great festival of the beacon, when a cauldron of ghee-fire is lit atop Arunachala and the town glows with lamps.',
    image:
      'https://images.pexels.com/photos/36608992/pexels-photo-36608992.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Night festival procession with crowds',
  },
  {
    id: 'pournami-girivalam',
    name: 'Pournami Girivalam',
    dateLabel: 'Every full moon',
    description:
      'Devotees circle the sacred hill through the night on the 14 km path, pausing at eight shrines along the way.',
    image:
      'https://images.pexels.com/photos/28914413/pexels-photo-28914413.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A boy at a vibrant night festival in Tamil Nadu',
  },
  {
    id: 'panguni-uthiram',
    name: 'Panguni Uthiram',
    dateLabel: 'Mar – Apr (dates vary by lunar calendar)',
    description:
      'Temple car processions and celebrations fill the streets around Arunachaleswarar Temple in the spring month of Panguni.',
    image:
      'https://images.pexels.com/photos/17730018/pexels-photo-17730018.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Crowds gathered around a decorated festival chariot',
  },
  {
    id: 'chitra-pournami',
    name: 'Chitra Pournami',
    dateLabel: 'Apr – May (dates vary by lunar calendar)',
    description:
      'The Tamil new-year full moon brings a grand girivalam and special observances at the temple.',
    image:
      'https://images.pexels.com/photos/31008400/pexels-photo-31008400.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Ornately decorated elephants at a festival gathering',
  },
];
