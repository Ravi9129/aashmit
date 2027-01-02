import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_PRODUCTS, sampleCard } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { CollectionPage } from './collection-page';

describe('CollectionPage', () => {
  beforeEach(() => {
    fakeApi().on('GET /store/collections', [
      {
        slug: 'weekend-trip',
        name: 'Weekend trip',
        description: '',
        products: SAMPLE_PRODUCTS.slice(0, 3).map(sampleCard),
      },
    ]);
  });

  it('shows the products', async () => {
    const { element } = await render(CollectionPage, { collectionId: 'weekend-trip' });
    expect(element.querySelectorAll('app-product-card').length).toBe(3);
  });

  it('says when it does not exist', async () => {
    const { element } = await render(CollectionPage, { collectionId: 'nope' });
    expect(element.textContent).toContain('Collection not found');
  });
});
