import { Category, Department } from '@shared/models/product.model';

/** First departments. The master team adds more in /master/categories, so no code is needed for a new one. */
export const DEPARTMENTS: Department[] = [
  {
    slug: 'clothing',
    label: 'Clothing',
    description: 'Everyday layers, shirts, trousers and matching sets.',
  },
  {
    slug: 'jewellery',
    label: 'Jewellery',
    description: 'Artificial necklaces, earrings, rings and bangles.',
  },
];

export const CATEGORIES: Category[] = [
  {
    slug: 'hoodies',
    sizeGuide: 'tops',
    label: 'Hoodies',
    department: 'clothing',
    artwork: { kind: 'hoodie', color: '#2f5fa8', trim: '#dfe8f5', backdrop: '#e4ebf4' },
  },
  {
    slug: 'sweatshirts',
    sizeGuide: 'tops',
    label: 'Sweatshirts',
    department: 'clothing',
    artwork: { kind: 'sweatshirt', color: '#1f6b57', trim: '#f0d9a4', backdrop: '#e1eee9' },
  },
  {
    slug: 'jackets',
    sizeGuide: 'tops',
    label: 'Jackets',
    department: 'clothing',
    artwork: { kind: 'jacket', color: '#8a6a4a', trim: '#e9dcc8', backdrop: '#f0e8dd' },
  },
  {
    slug: 'shirts',
    sizeGuide: 'tops',
    label: 'Shirts',
    department: 'clothing',
    artwork: { kind: 'shirt', color: '#a8483c', trim: '#f6e3dc', backdrop: '#f6e6e1' },
  },
  {
    slug: 't-shirts',
    sizeGuide: 'tops',
    label: 'T-shirts',
    department: 'clothing',
    artwork: { kind: 't-shirt', color: '#e3b23c', trim: '#5a4310', backdrop: '#faf0d6' },
  },
  {
    slug: 'joggers',
    sizeGuide: 'trousers',
    label: 'Joggers',
    department: 'clothing',
    artwork: { kind: 'joggers', color: '#4c5f7a', trim: '#f2f4f7', backdrop: '#e6eaf0' },
  },
  {
    slug: 'chinos',
    sizeGuide: 'trousers',
    label: 'Chinos',
    department: 'clothing',
    artwork: { kind: 'chinos', color: '#7c8258', trim: '#3f432a', backdrop: '#ebeddf' },
  },
  {
    slug: 'co-ords',
    sizeGuide: 'tops',
    label: 'Co-ords',
    department: 'clothing',
    artwork: { kind: 'co-ord', color: '#8c6fa6', trim: '#f0e8f6', backdrop: '#ece5f2' },
  },
  {
    slug: 'necklaces',
    label: 'Necklaces',
    department: 'jewellery',
    artwork: { kind: 'necklace', color: '#c8922a', trim: '#a32743', backdrop: '#f7ecd6' },
  },
  {
    slug: 'earrings',
    label: 'Earrings',
    department: 'jewellery',
    artwork: { kind: 'earrings', color: '#c8922a', trim: '#0f6b6a', backdrop: '#e0efed' },
  },
  {
    slug: 'rings',
    label: 'Rings',
    department: 'jewellery',
    artwork: { kind: 'ring', color: '#9aa5ad', trim: '#3f7fc4', backdrop: '#e6edf3' },
  },
  {
    slug: 'bangles',
    label: 'Bangles',
    department: 'jewellery',
    artwork: { kind: 'bangles', color: '#c8922a', trim: '#b02f55', backdrop: '#f8e4ea' },
  },
];
