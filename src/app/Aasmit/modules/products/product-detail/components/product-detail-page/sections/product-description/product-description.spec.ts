import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductDescription } from './product-description';

describe('ProductDescription', () => {
  it('shows the text, highlights and details', async () => {
    const product = SAMPLE_PRODUCTS[0];
    const { element } = await render(ProductDescription, { product });
    expect(element.textContent).toContain(product.description);
    expect(element.querySelectorAll('li').length).toBe(product.highlights.length);
    expect(element.querySelectorAll('dt').length).toBe(product.details.length);
  });
});
