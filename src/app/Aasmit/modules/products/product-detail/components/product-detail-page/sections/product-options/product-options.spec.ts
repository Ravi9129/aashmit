import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductOptions } from './product-options';

describe('ProductOptions', () => {
  it('blocks a size that is sold out in this colour only', async () => {
    const product = {
      ...SAMPLE_PRODUCTS[0],
      variants: SAMPLE_PRODUCTS[0].variants.map((variant) =>
        variant.id === 'maroon-m' ? { ...variant, stock: 0 } : variant,
      ),
    };
    const { fixture, element } = await render(ProductOptions, {
      product,
      color: 'Midnight',
      size: '',
    });
    const medium = () => element.querySelector<HTMLInputElement>('input[value="M"]')!;
    expect(medium().disabled).toBe(false);
    fixture.componentRef.setInput('color', 'Maroon');
    await fixture.whenStable();
    expect(medium().disabled).toBe(true);
  });
});
