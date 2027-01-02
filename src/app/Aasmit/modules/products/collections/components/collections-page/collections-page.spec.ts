import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_PRODUCTS, sampleCard } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { CollectionsPage } from './collections-page';

describe('CollectionsPage', () => {
  it('shows the open collections', async () => {
    fakeApi().on('GET /store/collections', [
      {
        slug: 'weekend-trip',
        name: 'Weekend trip',
        description: '',
        products: SAMPLE_PRODUCTS.slice(0, 3).map(sampleCard),
      },
    ]);
    const { element } = await render(CollectionsPage);
    expect(element.textContent).toContain('Weekend trip');
  });
});
