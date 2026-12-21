import { CLOTHING_CATEGORIES } from '@modules/clothing/data/clothing-categories.data';
import { CLOTHING_PRODUCTS } from '@modules/clothing/data/clothing-products.data';
import { JEWELLERY_CATEGORIES } from '@modules/jewellery/data/jewellery-categories.data';
import { JEWELLERY_PRODUCTS } from '@modules/jewellery/data/jewellery-products.data';
import { Category, Product } from '@shared/models/product.model';

/** Test data, in the same order as CatalogService. */
export const SAMPLE_PRODUCTS: Product[] = [...CLOTHING_PRODUCTS, ...JEWELLERY_PRODUCTS];
export const CATEGORIES: Category[] = [...CLOTHING_CATEGORIES, ...JEWELLERY_CATEGORIES];
