import { Collection } from '../models/collection.model';

/** First collections. The master team changes them in /master/collections. */
export const SAMPLE_COLLECTIONS: Collection[] = [
  {
    id: 'weekend-trip',
    name: 'Weekend trip',
    description: 'Warm layers and easy trousers for two days away.',
    productIds: ['zip-travel-hoodie', 'trail-zip-jacket', 'stretch-travel-chinos'],
    isActive: true,
  },
  {
    id: 'festive-evening',
    name: 'Festive evening',
    description: 'A clean shirt and jewellery that catches the light.',
    productIds: ['poplin-full-sleeve-shirt', 'temple-pendant-necklace', 'festive-bangle-pair'],
    isActive: true,
  },
];
