import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { SIZE_GUIDES } from '@modules/products/size-guide/testing/sample-size-guides';
import { clickText, fill, render } from '@shared/testing/render';
import { SizeFinder } from './size-finder';

describe('SizeFinder', () => {
  it('finds a size and lets the shopper choose it', async () => {
    const product = SAMPLE_PRODUCTS.find(({ categorySlug }) => categorySlug === 'hoodies')!;
    const { fixture, element } = await render(SizeFinder, { product, guide: SIZE_GUIDES['tops'] });
    const sent: string[] = [];
    fixture.componentInstance.chosen.subscribe((size) => sent.push(size));
    fill(element, 'input', '96');
    clickText(element, 'Find');
    await fixture.whenStable();
    clickText(element, 'Choose M');
    expect(sent).toEqual(['M']);
  });
});
