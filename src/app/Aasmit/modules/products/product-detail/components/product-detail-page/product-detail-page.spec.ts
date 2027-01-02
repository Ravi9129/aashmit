import { render } from '@shared/testing/render';
import { ProductDetailPage } from './product-detail-page';

describe('ProductDetailPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows the product, and starts again for the next one', async () => {
    const { fixture, element } = await render(ProductDetailPage, {
      productId: 'zip-travel-hoodie',
    });
    expect(element.querySelector('h1')?.textContent).toBe('Zip Travel Hoodie');
    expect(document.title).toBe('Zip Travel Hoodie | Aasmit');
    element.querySelector<HTMLInputElement>('input[value="Maroon"]')!.click();
    await fixture.whenStable();
    expect(element.textContent).toContain('Colour: Maroon');

    fixture.componentRef.setInput('productId', 'brushed-fleece-hoodie');
    await fixture.whenStable();
    expect(element.textContent).toContain('Colour: Berry');
  });

  it('starts with the colour from the address', async () => {
    const { element } = await render(ProductDetailPage, {
      productId: 'zip-travel-hoodie',
      color: 'Maroon',
    });
    expect(element.textContent).toContain('Colour: Maroon');
  });

  it('hides products the master settings do not allow', async () => {
    const { element } = await render(ProductDetailPage, { productId: 'meera-emerald-drops' });
    expect(element.textContent).toContain('This product is not available');
  });
});
