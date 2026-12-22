import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { EarningsTable } from './earnings-table';

describe('EarningsTable', () => {
  it('says why money is on hold', async () => {
    const earning = {
      order: sampleOrder({ status: 'delivered' }),
      sales: 1398,
      commission: 140,
      orderFee: 20,
      amount: 1238,
      state: 'on-hold',
      waitingFor: 'Cash is not deposited yet',
    };
    const { element } = await render(EarningsTable, { earnings: [earning] });
    expect(element.textContent).toContain('₹1,238');
    expect(element.textContent).toContain('Cash is not deposited yet');
  });
});
