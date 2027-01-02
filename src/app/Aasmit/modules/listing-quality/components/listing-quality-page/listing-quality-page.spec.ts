import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { ListingQualityPage } from './listing-quality-page';

describe('ListingQualityPage', () => {
  it('shows the score and the advice for each product', async () => {
    fakeApi().on('GET /seller/listing-quality', {
      average: 70,
      products: [
        { productId: 1, name: 'Ring', score: 40, advice: ['Add a real photo.'] },
        { productId: 2, name: 'Hoodie', score: 100, advice: [] },
      ],
    });
    const { element } = await render(ListingQualityPage);
    const scores = [...element.querySelectorAll('meter')].map(({ value }) => value);
    expect(scores.slice(-2)).toEqual([40, 100]);
    expect(element.textContent).toContain('Add a real photo.');
  });
});
