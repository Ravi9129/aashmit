import { createVariants } from '@shared/utils/product-variants';
import { ListedProduct } from '../models/listed-product.model';

/** Sample products of another seller. Shoppers see them only when the master team allows it. */
export const SELLER_PRODUCTS: ListedProduct[] = [
  {
    id: 'meera-emerald-drops',
    name: 'Emerald Look Drops',
    department: 'jewellery',
    categorySlug: 'earrings',
    brandId: 'meera',
    sellerId: 'meera-crafts',
    price: 649,
    compareAtPrice: 999,
    colors: [
      {
        name: 'Gold and green',
        artwork: { kind: 'earrings', color: '#c79a3b', trim: '#12693f', backdrop: '#e6efe6' },
      },
    ],
    variants: createVariants(['Gold and green'], [], 18),
    description: 'Sample product from another seller. Lightweight drops with green stones.',
    highlights: ['Artificial stones', 'Hook closure'],
    details: [
      { label: 'Material', value: 'Artificial jewellery' },
      { label: 'Care', value: 'Keep dry and away from perfume' },
      { label: 'Base metal', value: '[Confirm the metal before going live]' },
    ],
    artwork: { kind: 'earrings', color: '#c79a3b', trim: '#12693f', backdrop: '#e6efe6' },
    status: 'live',
  },
  {
    id: 'meera-pearl-strand',
    name: 'Pearl Look Strand',
    department: 'jewellery',
    categorySlug: 'necklaces',
    brandId: 'meera',
    sellerId: 'meera-crafts',
    price: 899,
    compareAtPrice: 1299,
    colors: [
      {
        name: 'Gold and pearl',
        artwork: { kind: 'necklace', color: '#b98f45', trim: '#d8cfc2', backdrop: '#f0ebe3' },
      },
    ],
    variants: createVariants(['Gold and pearl'], [], 9),
    description: 'Sample product from another seller. A single strand with a small pendant.',
    highlights: ['Artificial pearls', 'Adjustable length'],
    details: [
      { label: 'Material', value: 'Artificial jewellery' },
      { label: 'Care', value: 'Keep dry and away from perfume' },
      { label: 'Base metal', value: '[Confirm the metal before going live]' },
    ],
    artwork: { kind: 'necklace', color: '#b98f45', trim: '#d8cfc2', backdrop: '#f0ebe3' },
    status: 'in-review',
  },
];
