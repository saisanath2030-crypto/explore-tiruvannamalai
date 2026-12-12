export interface Festival {
  id: string;
  name: string;
  month: string;
  description: string;
}

export const festivals: Festival[] = [
  {
    id: 'karthigai-deepam-festival',
    name: 'Karthigai Deepam',
    month: 'Nov – Dec',
    description:
      'Ten days of processions culminate in the Bharani Deepam, when a giant cauldron of ghee is lit on the Arunachala summit.',
  },
  {
    id: 'pournami-girivalam-festival',
    name: 'Pournami Girivalam',
    month: 'Every full moon',
    description:
      'Lakhs of devotees circumambulate the hill through the night, pausing at eight shrines around the 14 km path.',
  },
  {
    id: 'chitra-pournami',
    name: 'Chitra Pournami',
    month: 'Apr – May',
    description:
      'The Tamil new-year full moon brings a grand girivalam and special abhishekams at Arunachaleswarar Temple.',
  },
  {
    id: 'giri-valam-uthiram',
    name: 'Panguni Uthiram',
    month: 'Mar',
    description:
      'The wedding festival of Annamalaiyar and Unnamulai, marked by temple car processions through the town streets.',
  },
];
