import { Category, Product } from '@shared/models/product.model';

export type ClothingCategorySlug =
  'hoodies' | 'sweatshirts' | 'jackets' | 'shirts' | 't-shirts' | 'joggers' | 'chinos' | 'co-ords';

export interface ClothingCategory extends Category {
  department: 'clothing';
  slug: ClothingCategorySlug;
}

export interface ClothingProduct extends Product {
  department: 'clothing';
  categorySlug: ClothingCategorySlug;
}
