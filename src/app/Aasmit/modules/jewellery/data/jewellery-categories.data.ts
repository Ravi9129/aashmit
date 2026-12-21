import { JewelleryCategory } from '../models/jewellery.model';

export const JEWELLERY_CATEGORIES: JewelleryCategory[] = [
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
