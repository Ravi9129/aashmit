import { inject, Injectable } from '@angular/core';
import { BrandService } from '@modules/brands/services/brand.service';
import { ReviewService } from '@modules/reviews/services/review.service';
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
  private readonly brand = inject(BrandService);
  private readonly review = inject(ReviewService);

  apply(products: readonly Product[], filter: ProductFilter): Product[] {
    const words = (filter.query ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    return products
      .filter((product) => {
        const text = [
          product.name,
          product.categorySlug,
          product.department,
          this.brand.brandById(product.brandId)?.name,
          ...product.colors.map(({ name }) => name),
        ]
          .join(' ')
          .toLowerCase();
        return (
          (!filter.categorySlug || product.categorySlug === filter.categorySlug) &&
          (!filter.brandId || product.brandId === filter.brandId) &&
          (!filter.priceUpTo || product.price <= filter.priceUpTo) &&
          (!filter.minimumRating ||
            this.review.summary(product.id).average >= filter.minimumRating) &&
          this.hasVariant(product, filter) &&
          words.every((word) => text.includes(word))
        );
      })
      .sort(COMPARATORS[filter.sort ?? 'featured']);
  }

  /** Colour, size and stock must match in the same variant. */
  private hasVariant(product: Product, { color, size, inStockOnly }: ProductFilter): boolean {
    return product.variants.some(
      (variant) =>
        (!color || variant.color === color) &&
        (!size || variant.size === size) &&
        (!inStockOnly || variant.stock > 0),
    );
  }
}
