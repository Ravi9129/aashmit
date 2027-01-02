import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { samplePurchaseOrder } from '../../testing/sample-purchase-order';
import { PurchaseOrderTable } from './purchase-order-table';

describe('PurchaseOrderTable', () => {
  it('lets the vendor accept an order', async () => {
    fakeApi().on('POST /vendor/purchase-orders/11/next-step', {});
    const { fixture, element } = await render(PurchaseOrderTable, {
      orders: [samplePurchaseOrder()],
      area: '/vendor',
    });
    let changes = 0;
    fixture.componentInstance.changed.subscribe(() => changes++);
    clickText(element, 'Accept');
    await fixture.whenStable();
    expect(changes).toBe(1);
  });

  it('counts the pieces when the master team receives the stock', async () => {
    fakeApi().on('POST /master/purchase-orders/11/receive', {});
    const { fixture, element } = await render(PurchaseOrderTable, {
      orders: [samplePurchaseOrder({ status: 'dispatched' })],
      area: '/master',
    });
    clickText(element, 'Mark as received');
    await fixture.whenStable();
    fill(element, 'app-receive-stock-form input', '8');
    fill(element, 'app-receive-stock-form app-form-field:nth-of-type(2) input', '2');
    clickText(element, 'Add to stock');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/purchase-orders/11/receive')).toEqual([
      { goodPieces: 8, damagedPieces: 2, note: '' },
    ]);
  });

  it('gives the master team no button while the vendor has to answer', async () => {
    const { element } = await render(PurchaseOrderTable, {
      orders: [samplePurchaseOrder()],
      area: '/master',
    });
    expect(element.querySelector('td button')).toBeNull();
  });
});
