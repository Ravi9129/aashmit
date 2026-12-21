import { Category, Product } from '@shared/models/product.model';

export type JewelleryCategorySlug = 'necklaces' | 'earrings' | 'rings' | 'bangles';

export interface JewelleryCategory extends Category {
  department: 'jewellery';
  slug: JewelleryCategorySlug;
}

export interface JewelleryProduct extends Product {
  department: 'jewellery';
  categorySlug: JewelleryCategorySlug;
}
