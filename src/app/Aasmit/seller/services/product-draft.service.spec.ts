import { TestBed } from '@angular/core/testing';
import { CATEGORIES, SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductDraftService } from './product-draft.service';

describe('ProductDraftService', () => {
  const product = SAMPLE_PRODUCTS[0];
  const category = CATEGORIES.find(({ slug }) => slug === product.categorySlug)!;
  const service = () => TestBed.inject(ProductDraftService);

  it('gives the same product back when nothing changed', () => {
    const draft = service().toDraft(product);
    const owner = { sellerId: product.sellerId, category, product };
    expect(service().toProduct(draft, owner)).toEqual({ ...product, imageUrl: undefined });
  });

  it('keeps the stock of old options and starts new ones', () => {
    const draft = service().toDraft(product);
    draft.sizes = 'M, 3XL';
    draft.colors = [
      draft.colors[0],
      { name: 'White', color: '#ffffff', photos: '/w.jpg\n', spinPhotos: '/1.jpg\n/2.jpg' },
    ];
    draft.startingStock = 7;
    const changed = service().toProduct(draft, { sellerId: 'x', category, product });
    const stock = Object.fromEntries(changed.variants.map(({ id, stock }) => [id, stock]));
    expect(stock).toEqual({
      'midnight-m': product.variants[1].stock,
      'midnight-3xl': 7,
      'white-m': 7,
      'white-3xl': 7,
    });
    expect(changed.colors[1].imageUrls).toEqual(['/w.jpg']);
    expect(changed.colors[1].spinImageUrls).toEqual(['/1.jpg', '/2.jpg']);
  });
});
