import { render, clickText } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductGallery } from './product-gallery';

describe('ProductGallery', () => {
  it('shows the photos of the chosen colour', async () => {
    const [first, second] = SAMPLE_PRODUCTS[0].colors;
    const product = {
      ...SAMPLE_PRODUCTS[0],
      colors: [{ ...first, imageUrls: ['/a.jpg', '/b.jpg'] }, second],
    };
    const { fixture, element } = await render(ProductGallery, { product, color: first.name });
    const main = () => element.querySelector('.main img')?.getAttribute('src');
    clickText(element, '360');
    await fixture.whenStable();
    expect(element.querySelector('app-spin-viewer')).not.toBeNull();
    element.querySelector<HTMLElement>('[aria-label="Show picture 2"]')!.click();
    await fixture.whenStable();
    expect(main()).toBe('/b.jpg');
    fixture.componentRef.setInput('color', second.name);
    await fixture.whenStable();
    expect(main()).toBeUndefined();
    expect(element.querySelector('[aria-label="Show picture 2"]')).toBeNull();
  });
});
