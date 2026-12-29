import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { CheckoutItems } from './checkout-items';

describe('CheckoutItems', () => {
  it('shows the chosen option', async () => {
    const product = SAMPLE_PRODUCTS[0];
    const items = [{ product, variant: product.variants[1], quantity: 2 }];
    const { element } = await render(CheckoutItems, { items });
    expect(element.textContent).toContain('Midnight, M. Quantity 2');
    expect(element.textContent).toContain('₹2,998');
  });
});
