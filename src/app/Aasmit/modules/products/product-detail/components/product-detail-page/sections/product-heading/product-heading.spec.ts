import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductHeading } from './product-heading';

describe('ProductHeading', () => {
  it('links to the brand', async () => {
    localStorage.clear();
    const { element } = await render(ProductHeading, { product: SAMPLE_PRODUCTS[0] });
    expect(element.querySelector('.brand')?.getAttribute('href')).toBe('/brands/aasmit');
    expect(element.querySelector('h1')?.textContent).toBe('Zip Travel Hoodie');
  });
});
