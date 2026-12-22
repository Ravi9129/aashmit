import { Injectable, signal } from '@angular/core';
import { CLOTHING_CATEGORIES } from '../data/clothing-categories.data';
import { CLOTHING_PRODUCTS } from '../data/clothing-products.data';
import { ClothingCategory, ClothingProduct } from '../models/clothing.model';

/** Our own clothing and its categories. Shoppers see products through CatalogService. When the backend is ready, load these signals from the clothing API. */
@Injectable({ providedIn: 'root' })
export class ClothingService {
  readonly categories = signal<readonly ClothingCategory[]>(CLOTHING_CATEGORIES).asReadonly();
  readonly products = signal<readonly ClothingProduct[]>(CLOTHING_PRODUCTS).asReadonly();
}
