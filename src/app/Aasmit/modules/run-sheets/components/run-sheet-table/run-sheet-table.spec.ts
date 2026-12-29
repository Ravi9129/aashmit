import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { RunSheetTable } from './run-sheet-table';

describe('RunSheetTable', () => {
  it('shows what to collect at each stop', async () => {
    const order = sampleOrder({ status: 'shipped', deliveryNote: 'Ring twice' });
    const { element } = await render(RunSheetTable, {
      sheet: { courierName: 'C', stops: [{ order, toCollect: 1300 }], toCollect: 1300 },
    });
    expect(element.textContent).toContain('₹1,300');
    expect(element.textContent).toContain('Ring twice');
  });
});
