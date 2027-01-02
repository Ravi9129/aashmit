import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { SAMPLE_COLLECTIONS } from '../../data/collections.data';
import { CollectionList } from './collection-list';

describe('CollectionList', () => {
  it('links to the collection with three pictures at most', async () => {
    const collections = [{ ...SAMPLE_COLLECTIONS[0], products: SAMPLE_PRODUCTS.slice(0, 4) }];
    const { element } = await render(CollectionList, { collections });
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/collections/weekend-trip');
    expect(element.querySelectorAll('app-product-picture').length).toBe(3);
  });
});
