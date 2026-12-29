import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductPicture } from './product-picture';

describe('ProductPicture', () => {
  it('prefers the photo', async () => {
    const { artwork } = SAMPLE_PRODUCTS[0];
    const { fixture, element } = await render(ProductPicture, { artwork });
    expect(element.querySelector('app-product-artwork')).not.toBeNull();
    fixture.componentRef.setInput('imageUrl', '/photo.jpg');
    await fixture.whenStable();
    expect(element.querySelector('img')?.getAttribute('src')).toBe('/photo.jpg');
  });
});
