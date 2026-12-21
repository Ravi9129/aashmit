import { ClothingCategory } from '../models/clothing.model';

export const CLOTHING_CATEGORIES: ClothingCategory[] = [
  {
    slug: 'hoodies',
    label: 'Hoodies',
    department: 'clothing',
    artwork: { kind: 'hoodie', color: '#2f5fa8', trim: '#dfe8f5', backdrop: '#e4ebf4' },
  },
  {
    slug: 'sweatshirts',
    label: 'Sweatshirts',
    department: 'clothing',
    artwork: { kind: 'sweatshirt', color: '#1f6b57', trim: '#f0d9a4', backdrop: '#e1eee9' },
  },
  {
    slug: 'jackets',
    label: 'Jackets',
    department: 'clothing',
    artwork: { kind: 'jacket', color: '#8a6a4a', trim: '#e9dcc8', backdrop: '#f0e8dd' },
  },
  {
    slug: 'shirts',
    label: 'Shirts',
    department: 'clothing',
    artwork: { kind: 'shirt', color: '#a8483c', trim: '#f6e3dc', backdrop: '#f6e6e1' },
  },
  {
    slug: 't-shirts',
    label: 'T-shirts',
    department: 'clothing',
    artwork: { kind: 't-shirt', color: '#e3b23c', trim: '#5a4310', backdrop: '#faf0d6' },
  },
  {
    slug: 'joggers',
    label: 'Joggers',
    department: 'clothing',
    artwork: { kind: 'joggers', color: '#4c5f7a', trim: '#f2f4f7', backdrop: '#e6eaf0' },
  },
  {
    slug: 'chinos',
    label: 'Chinos',
    department: 'clothing',
    artwork: { kind: 'chinos', color: '#7c8258', trim: '#3f432a', backdrop: '#ebeddf' },
  },
  {
    slug: 'co-ords',
    label: 'Co-ords',
    department: 'clothing',
    artwork: { kind: 'co-ord', color: '#8c6fa6', trim: '#f0e8f6', backdrop: '#ece5f2' },
  },
];
