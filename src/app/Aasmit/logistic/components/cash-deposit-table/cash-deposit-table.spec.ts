import { render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { CashDepositTable } from './cash-deposit-table';

describe('CashDepositTable', () => {
  it('lets only the master team decide', async () => {
    localStorage.clear();
    stubDialog();
    const deposit = {
      id: 'COD-1',
      courierName: 'Test Courier',
      orderIds: ['A'],
      amount: 500,
      reference: 'S1',
      sentOn: '2026-12-23',
      status: 'sent',
    };
    const { fixture, element } = await render(CashDepositTable, { deposits: [deposit] });
    expect(element.textContent).not.toContain('Money received');
    fixture.componentRef.setInput('mayDecide', true);
    await fixture.whenStable();
    expect(element.textContent).toContain('Money received');
  });
});
