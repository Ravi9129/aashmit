import { Injectable, signal } from '@angular/core';
import { JEWELLERY_CATEGORIES } from '../data/jewellery-categories.data';
import { JEWELLERY_PRODUCTS } from '../data/jewellery-products.data';
import { JewelleryCategory, JewelleryProduct } from '../models/jewellery.model';

/** Jewellery data. When the backend is ready, load these signals from the jewellery API. */
@Injectable({ providedIn: 'root' })
export class JewelleryService {
  readonly categories = signal<readonly JewelleryCategory[]>(JEWELLERY_CATEGORIES).asReadonly();
  readonly products = signal<readonly JewelleryProduct[]>(JEWELLERY_PRODUCTS).asReadonly();
}
