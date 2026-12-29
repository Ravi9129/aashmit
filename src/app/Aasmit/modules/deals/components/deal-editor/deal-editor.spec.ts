import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, fill, render } from '@shared/testing/render';
import { DealEditor } from './deal-editor';

describe('DealEditor', () => {
  it('sends a complete deal only', async () => {
    const { fixture, element } = await render(DealEditor, { products: SAMPLE_PRODUCTS });
    const sent: unknown[] = [];
    fixture.componentInstance.started.subscribe((deal) => sent.push(deal));
    clickText(element, 'Start the deal');
    expect(sent).toEqual([]);
    fill(element, 'select', SAMPLE_PRODUCTS[0].id);
    fill(element, 'input[type="number"]', '999');
    fill(element, 'input[type="datetime-local"]', '2030-01-01T10:00');
    clickText(element, 'Start the deal');
    expect(sent).toEqual([{ product: SAMPLE_PRODUCTS[0], price: 999, endsOn: '2030-01-01T10:00' }]);
  });
});
