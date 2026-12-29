import { clickText, render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductShare } from './product-share';

describe('ProductShare', () => {
  it('adds the product to the compare list and copies the link', async () => {
    localStorage.clear();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const { fixture, element } = await render(ProductShare, { product: SAMPLE_PRODUCTS[0] });
    clickText(element, 'Compare');
    await fixture.whenStable();
    expect(element.textContent).toContain('Remove from compare');
    clickText(element, 'Share');
    await vi.waitFor(() => expect(writeText).toHaveBeenCalled());
    await fixture.whenStable();
    expect(element.textContent).toContain('Link copied.');
  });
});
