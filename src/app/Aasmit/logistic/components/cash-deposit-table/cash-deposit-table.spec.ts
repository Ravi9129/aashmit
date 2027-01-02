import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { CashDepositTable } from './cash-deposit-table';

describe('CashDepositTable', () => {
  it('lets only the master team decide', async () => {
    stubDialog();
    const deposit = {
      cashDepositId: 1,
      courierName: 'Test Courier',
      orderNumbers: ['10000001'],
      amount: 500,
      reference: 'S1',
      sentAt: '2026-12-23T10:00:00Z',
      status: 'sent',
      statusReason: '',
    };
    const { fixture, element } = await render(CashDepositTable, { deposits: [deposit] });
    expect(element.textContent).not.toContain('Money received');
    fixture.componentRef.setInput('mayDecide', true);
    await fixture.whenStable();
    expect(element.textContent).toContain('Money received');
  });
});
