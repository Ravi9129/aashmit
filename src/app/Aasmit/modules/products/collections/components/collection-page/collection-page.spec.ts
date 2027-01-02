import { render } from '@shared/testing/render';
import { CollectionPage } from './collection-page';

describe('CollectionPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows the products', async () => {
    const { element } = await render(CollectionPage, { collectionId: 'weekend-trip' });
    expect(element.querySelectorAll('app-product-card').length).toBe(3);
  });

  it('says when it does not exist', async () => {
    const { element } = await render(CollectionPage, { collectionId: 'nope' });
    expect(element.textContent).toContain('Collection not found');
  });
});
