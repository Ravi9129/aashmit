import { inject, Injectable } from '@angular/core';
import { BrandService } from '@modules/brands/services/brand.service';
import { ReviewService } from '@modules/reviews/services/review.service';
import { Product } from '@shared/models/product.model';
import { isSimilarWord } from '@shared/utils/similar-words';
import { ProductFilter, ProductSort } from '../models/product-filter.model';

const discount = (product: Product) =>
  product.compareAtPrice ? 1 - product.price / product.compareAtPrice : 0;

const COMPARATORS: Record<Exclude<ProductSort, 'rating'>, (a: Product, b: Product) => number> = {
  featured: () => 0,
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  discount: (a, b) => discount(b) - discount(a),
};

/** An empty list allows everything. */
const isIn = (list: readonly string[] | undefined, value: string | undefined) =>
  !list?.length || (value !== undefined && list.includes(value));

@Injectable({ providedIn: 'root' })
export class ProductFilterService {
  private readonly brand = inject(BrandService);
  private readonly review = inject(ReviewService);

  apply(products: readonly Product[], filter: ProductFilter): Product[] {
    const words = (filter.query ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    const sort = filter.sort ?? 'featured';
    const average = ({ id }: Product) => this.review.summary(id).average;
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
          isIn(filter.brandIds, product.brandId) &&
          (!filter.priceRanges?.length ||
            filter.priceRanges.some(
              ({ from, to }) => product.price >= from && product.price <= to,
            )) &&
          (!filter.minimumRating || average(product) >= filter.minimumRating) &&
          (!filter.minimumDiscount || discount(product) * 100 >= filter.minimumDiscount) &&
          this.hasVariant(product, filter) &&
          words.every((word) => this.hasWord(text, word))
        );
      })
      .sort(sort === 'rating' ? (a, b) => average(b) - average(a) : COMPARATORS[sort]);
  }

  /** Part of the text, or a word with one typing mistake. */
  private hasWord(text: string, word: string): boolean {
    return text.includes(word) || text.split(/[\s-]+/).some((other) => isSimilarWord(word, other));
  }

  /** Colour, size and stock must match in the same variant. */
  private hasVariant(product: Product, { colors, sizes, inStockOnly }: ProductFilter): boolean {
    return product.variants.some(
      (variant) =>
        isIn(colors, variant.color) &&
        isIn(sizes, variant.size) &&
        (!inStockOnly || variant.stock > 0),
    );
  }
}
