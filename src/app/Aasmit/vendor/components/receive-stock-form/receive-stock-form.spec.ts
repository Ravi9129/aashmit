import { clickText, fill, render } from '@shared/testing/render';
import { SAMPLE_PURCHASE_ORDERS } from '../../data/vendors.data';
import { StockReceipt } from '../../models/purchase-order.model';
import { ReceiveStockForm } from './receive-stock-form';

describe('ReceiveStockForm', () => {
  it('does not take more pieces than ordered', async () => {
    const { fixture, element } = await render(ReceiveStockForm, {
      order: SAMPLE_PURCHASE_ORDERS[0],
    });
    const received: StockReceipt[] = [];
    fixture.componentInstance.received.subscribe((receipt) => received.push(receipt));
    fill(element, 'app-form-field:nth-child(2) input', '3');
    clickText(element, 'Add to stock');
    await fixture.whenStable();
    expect(element.textContent).toContain('more than what was ordered');
    fill(element, 'app-form-field:nth-child(1) input', '47');
    clickText(element, 'Add to stock');
    expect(received).toEqual([{ goodPieces: 47, damagedPieces: 3, note: '' }]);
  });
});
