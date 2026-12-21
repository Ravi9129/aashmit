import { Injectable } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { ProductFilter, ProductSort } from '../models/product-filter.model';

const discount = (product: Product) =>
  product.compareAtPrice ? 1 - product.price / product.compareAtPrice : 0;

const COMPARATORS: Record<ProductSort, (a: Product, b: Product) => number> = {
  featured: () => 0,
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  discount: (a, b) => discount(b) - discount(a),
};

@Injectable({ providedIn: 'root' })
export class ProductFilterService {
  apply(products: readonly Product[], filter: ProductFilter): Product[] {
    const words = (filter.query ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    return products
      .filter((product) => {
        const text = `${product.name} ${product.categorySlug} ${product.department}`.toLowerCase();
        return (
          (!filter.categorySlug || product.categorySlug === filter.categorySlug) &&
          words.every((word) => text.includes(word))
        );
      })
      .sort(COMPARATORS[filter.sort ?? 'featured']);
  }
}
