import { clickText, fill, render } from '@shared/testing/render';
import { sampleTeamProduct } from '@modules/products/catalog/testing/sample-team-product';
import { DealEditor } from './deal-editor';

describe('DealEditor', () => {
  it('sends a complete deal only', async () => {
    const { fixture, element } = await render(DealEditor, { products: [sampleTeamProduct()] });
    const sent: unknown[] = [];
    fixture.componentInstance.started.subscribe((deal) => sent.push(deal));
    clickText(element, 'Start the deal');
    expect(sent).toEqual([]);
    fill(element, 'select', '3');
    fill(element, 'input[type="number"]', '399');
    fill(element, 'input[type="datetime-local"]', '2030-01-01T10:00');
    clickText(element, 'Start the deal');
    const endsAt = new Date('2030-01-01T10:00').toISOString();
    expect(sent).toEqual([{ productId: 3, price: 399, endsAt }]);
  });
});
