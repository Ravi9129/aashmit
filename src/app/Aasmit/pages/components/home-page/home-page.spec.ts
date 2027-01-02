import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS, sampleCard } from '@modules/products/catalog/testing/sample-catalog';
import { HomePage } from './home-page';

describe('HomePage', () => {
  it('shows its sections with one main heading', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/collections', [
      {
        slug: 'weekend-trip',
        name: 'Weekend trip',
        description: '',
        products: SAMPLE_PRODUCTS.slice(0, 3).map(sampleCard),
      },
    ]);
    const { element } = await render(HomePage);
    expect(element.querySelectorAll('h1').length).toBe(1);
    const ids = [...element.querySelectorAll('[aria-labelledby]')].map((section) =>
      section.getAttribute('aria-labelledby')!,
    );
    for (const id of ['timed-deals', 'deals', 'best-rated', 'collections', 'explore']) {
      expect(ids).toContain(id);
    }
    expect(ids.filter((id) => !element.querySelector(`#${id}`))).toEqual([]);
  });
});
