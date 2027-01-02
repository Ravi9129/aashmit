import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { CATEGORIES, SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductListing } from './product-listing';

describe('ProductListing', () => {
  const open = async (inputs: object) => {
    const base = { heading: 'All', description: '', categories: CATEGORIES };
    return (await render(ProductListing, { ...base, ...inputs })).element;
  };

  it('falls back to the featured order for an unknown sort', async () => {
    const element = await open({ sort: 'nonsense' });
    expect(element.querySelector('h3')?.textContent).toBe(SAMPLE_PRODUCTS[0].name);
    const { query } = fakeApi().requests.find(({ call }) => call === 'GET /store/products')!;
    expect(query).toContain('sort=featured');
  });

  it('explains an empty result', async () => {
    const element = await open({ scope: { words: 'umbrella' } });
    expect(element.textContent).toContain('0 products');
    expect(element.textContent).toContain('No products found');
  });

  it('handles a category that does not exist', async () => {
    const element = await open({ scope: { category: 'hats' } });
    expect(element.querySelector('h1')?.textContent).toBe('All');
    expect(element.textContent).toContain('No products found');
  });
});
