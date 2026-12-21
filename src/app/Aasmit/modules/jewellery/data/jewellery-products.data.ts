import { JewelleryProduct } from '../models/jewellery.model';

/** Sample products. Replace with API data in the service. */
export const JEWELLERY_PRODUCTS: JewelleryProduct[] = [
  {
    id: 'temple-pendant-necklace',
    name: 'Temple Pendant Necklace',
    department: 'jewellery',
    categorySlug: 'necklaces',
    price: 1599,
    compareAtPrice: 2299,
    badge: 'New',
    artwork: { kind: 'necklace', color: '#c8922a', trim: '#a32743', backdrop: '#f7ecd6' },
  },
  {
    id: 'peacock-drop-earrings',
    name: 'Peacock Drop Earrings',
    department: 'jewellery',
    categorySlug: 'earrings',
    price: 799,
    compareAtPrice: 1299,
    badge: 'Bestseller',
    artwork: { kind: 'earrings', color: '#c8922a', trim: '#0f6b6a', backdrop: '#e0efed' },
  },
  {
    id: 'blue-stone-ring',
    name: 'Blue Stone Ring',
    department: 'jewellery',
    categorySlug: 'rings',
    price: 699,
    compareAtPrice: 999,
    artwork: { kind: 'ring', color: '#9aa5ad', trim: '#3f7fc4', backdrop: '#e6edf3' },
  },
  {
    id: 'festive-bangle-pair',
    name: 'Festive Bangle Pair',
    department: 'jewellery',
    categorySlug: 'bangles',
    price: 899,
    compareAtPrice: 1399,
    artwork: { kind: 'bangles', color: '#c8922a', trim: '#b02f55', backdrop: '#f8e4ea' },
  },
];
