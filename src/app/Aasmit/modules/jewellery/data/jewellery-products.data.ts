import { createVariants } from '@shared/utils/product-variants';
import { OWN_BRAND_ID, OWN_SELLER_ID } from '@shared/data/own-store.data';
import { JewelleryProduct } from '../models/jewellery.model';

/** Sample products, stock and descriptions. Replace with API data in the service. */
export const JEWELLERY_PRODUCTS: JewelleryProduct[] = [
  {
    id: 'temple-pendant-necklace',
    name: 'Temple Pendant Necklace',
    department: 'jewellery',
    categorySlug: 'necklaces',
    brandId: OWN_BRAND_ID,
    sellerId: OWN_SELLER_ID,
    price: 1599,
    compareAtPrice: 2299,
    badge: 'New',
    colors: [
      {
        name: 'Gold and red',
        artwork: { kind: 'necklace', color: '#c8922a', trim: '#a32743', backdrop: '#f7ecd6' },
      },
    ],
    variants: createVariants(['Gold and red'], [], 15),
    description: 'An artificial necklace with a temple-style pendant for festive days.',
    highlights: ['Artificial jewellery', 'Adjustable length'],
    details: [
      { label: 'Material', value: 'Artificial jewellery' },
      { label: 'Care', value: 'Keep dry and away from perfume' },
      { label: 'Base metal', value: '[Confirm the metal before going live]' },
    ],
    artwork: { kind: 'necklace', color: '#c8922a', trim: '#a32743', backdrop: '#f7ecd6' },
  },
  {
    id: 'peacock-drop-earrings',
    name: 'Peacock Drop Earrings',
    department: 'jewellery',
    categorySlug: 'earrings',
    brandId: OWN_BRAND_ID,
    sellerId: OWN_SELLER_ID,
    price: 799,
    compareAtPrice: 1299,
    badge: 'Bestseller',
    colors: [
      {
        name: 'Peacock green',
        artwork: { kind: 'earrings', color: '#c8922a', trim: '#0f6b6a', backdrop: '#e0efed' },
      },
      {
        name: 'Ruby red',
        artwork: { kind: 'earrings', color: '#c8922a', trim: '#a01f3d', backdrop: '#f8e4ea' },
      },
    ],
    variants: createVariants(['Peacock green', 'Ruby red'], [], 17),
    description: 'Artificial drop earrings in peacock colours.',
    highlights: ['Artificial jewellery', 'Hook closure'],
    details: [
      { label: 'Material', value: 'Artificial jewellery' },
      { label: 'Care', value: 'Keep dry and away from perfume' },
      { label: 'Base metal', value: '[Confirm the metal before going live]' },
    ],
    artwork: { kind: 'earrings', color: '#c8922a', trim: '#0f6b6a', backdrop: '#e0efed' },
  },
  {
    id: 'blue-stone-ring',
    name: 'Blue Stone Ring',
    department: 'jewellery',
    categorySlug: 'rings',
    brandId: OWN_BRAND_ID,
    sellerId: OWN_SELLER_ID,
    price: 699,
    compareAtPrice: 999,
    colors: [
      {
        name: 'Silver and blue',
        artwork: { kind: 'ring', color: '#9aa5ad', trim: '#3f7fc4', backdrop: '#e6edf3' },
      },
    ],
    variants: createVariants(['Silver and blue'], [], 32),
    description: 'An artificial ring with one large blue stone.',
    highlights: ['Artificial jewellery', 'Adjustable band'],
    details: [
      { label: 'Material', value: 'Artificial jewellery' },
      { label: 'Care', value: 'Keep dry and away from perfume' },
      { label: 'Base metal', value: '[Confirm the metal before going live]' },
    ],
    artwork: { kind: 'ring', color: '#9aa5ad', trim: '#3f7fc4', backdrop: '#e6edf3' },
  },
  {
    id: 'festive-bangle-pair',
    name: 'Festive Bangle Pair',
    department: 'jewellery',
    categorySlug: 'bangles',
    brandId: OWN_BRAND_ID,
    sellerId: OWN_SELLER_ID,
    price: 899,
    compareAtPrice: 1399,
    colors: [
      {
        name: 'Gold and pink',
        artwork: { kind: 'bangles', color: '#c8922a', trim: '#b02f55', backdrop: '#f8e4ea' },
      },
    ],
    variants: createVariants(['Gold and pink'], ['2.4', '2.6', '2.8'], 9),
    description: 'A pair of artificial bangles with small stones.',
    highlights: ['Artificial jewellery', 'Set of two'],
    details: [
      { label: 'Material', value: 'Artificial jewellery' },
      { label: 'Care', value: 'Keep dry and away from perfume' },
      { label: 'Base metal', value: '[Confirm the metal before going live]' },
    ],
    artwork: { kind: 'bangles', color: '#c8922a', trim: '#b02f55', backdrop: '#f8e4ea' },
  },
];
